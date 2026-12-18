import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { loadConfig, withOverrides } from "../src/config";
import { hostnameOf, workerSigner } from "../src/crypto";
import { b64uEncode, randomBytes } from "../src/encoding";
import { CONNECT_NODE_HEADER, CONNECT_TICKET_HEADER, handleConnect, handleRelay, upstreamHeaders } from "../src/relay";
import { issueTicket, verifyTicket } from "../src/ticket";
import { BASE } from "./support/node";

const NODE = "a".repeat(52);
const OTHER = "b".repeat(52);
const NOW = 1_760_000_000;
const EK = b64uEncode(randomBytes(32));

async function ticketFor(nodeId: string, exp = NOW + 60): Promise<string> {
  return issueTicket(await workerSigner(env.WORKER_SIGNING_KEY), nodeId, EK, exp);
}

/** Požadavek klienta se vším, co nesmí dojít na node. */
function clientRequest(ticket: string | null, nodeId = NODE): Request {
  const url = new URL(`${BASE}/relay/${nodeId}`);
  if (ticket !== null) url.searchParams.set("t", ticket);
  return new Request(url, {
    headers: {
      upgrade: "websocket",
      "cf-connecting-ip": "203.0.113.7",
      "x-forwarded-for": "203.0.113.7",
      "x-real-ip": "203.0.113.7",
      "true-client-ip": "203.0.113.7",
      forwarded: "for=203.0.113.7",
      "user-agent": "Mozilla/5.0 (fingerprint)",
      "accept-language": "cs-CZ",
      cookie: "a=b",
      "sec-websocket-protocol": "x",
    },
  });
}

interface Captured {
  url: string;
  headers: Record<string, string>;
}

function fakeNode(captured: Captured[], status = 101): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const req = new Request(input as RequestInfo, init);
    captured.push({ url: req.url, headers: Object.fromEntries(req.headers.entries()) });
    if (status !== 101) return new Response("nope", { status });
    const pair = new WebSocketPair();
    return new Response(null, { status: 101, webSocket: pair[1], headers: { "x-node-secret": "leak" } });
  }) as typeof fetch;
}

const cfg = loadConfig(env);

describe("relay klienta (PROTOCOL §8.2)", () => {
  it("předá na node jen upgrade a maskovací IP, nic z požadavku klienta", async () => {
    const captured: Captured[] = [];
    const res = await handleRelay(clientRequest(await ticketFor(NODE)), env, cfg, NODE, NOW, fakeNode(captured));
    expect(res.status).toBe(101);
    expect(res.webSocket).toBeTruthy();
    expect(res.headers.get("x-node-secret")).toBeNull();
    expect(captured).toHaveLength(1);
    const sent = captured[0]!;
    expect(new URL(sent.url).hostname).toBe(hostnameOf(NODE, env.ZONE_DOMAIN));
    expect(new URL(sent.url).pathname).toBe("/client");
    // ticket do URL nodu nepatří (node ho dostane až šifrovaně v kanálu)
    expect(new URL(sent.url).search).toBe("");
    expect(sent.headers).toEqual({ upgrade: "websocket", "x-real-ip": cfg.relay.maskIp, "user-agent": "ancord-relay/1" });
    expect(JSON.stringify(sent)).not.toContain("203.0.113.7");
  });

  it("hlavičky pro node neobsahují nic jiného než pevné hodnoty", () => {
    expect(Object.fromEntries(upstreamHeaders("192.0.2.1").entries())).toEqual({
      upgrade: "websocket",
      "x-real-ip": "192.0.2.1",
      "user-agent": "ancord-relay/1",
    });
  });

  it("bez ticketu, s cizím, prošlým nebo podvrženým ticketem node vůbec nekontaktuje", async () => {
    const captured: Captured[] = [];
    const bad = [
      null,
      await ticketFor(OTHER),
      await ticketFor(NODE, NOW - 1),
      (await ticketFor(NODE)).replace(/.$/, (c) => (c === "A" ? "B" : "A")),
      "x".repeat(cfg.relay.maxTicketChars + 1),
    ];
    for (const t of bad) {
      await expect(handleRelay(clientRequest(t), env, cfg, NODE, NOW, fakeNode(captured))).rejects.toMatchObject({ status: 401 });
    }
    expect(captured).toHaveLength(0);
  });

  it("neplatné node_id (pokus o jiný hostname) odmítne", async () => {
    const captured: Captured[] = [];
    for (const id of ["evil.example.com", "A".repeat(52), "a".repeat(51), "a".repeat(52) + "/x"]) {
      await expect(handleRelay(clientRequest(await ticketFor(NODE), id), env, cfg, id, NOW, fakeNode(captured))).rejects.toMatchObject({
        status: 400,
      });
    }
    expect(captured).toHaveLength(0);
  });

  it("odmítnutí nodem vrací 502, ne jeho odpověď", async () => {
    await expect(handleRelay(clientRequest(await ticketFor(NODE)), env, cfg, NODE, NOW, fakeNode([], 403))).rejects.toMatchObject({
      status: 502,
    });
  });

  it("bez upgrade vrací 426 a vypnutý relay 404", async () => {
    const plain = new Request(`${BASE}/relay/${NODE}?t=x`);
    expect((await exports.default.fetch(plain)).status).toBe(426);
    const off = withOverrides(cfg, { relay: { enabled: false } });
    await expect(handleRelay(clientRequest(await ticketFor(NODE)), env, off, NODE, NOW, fakeNode([]))).rejects.toMatchObject({ status: 404 });
  });
});

/** Node podle hostname: `ok` přijme upgrade, `down` spadne, `refuse` vrátí 403, `hang` neodpoví. */
function fakeNetwork(behavior: Record<string, "ok" | "down" | "refuse" | "hang">, captured: Captured[]): typeof fetch {
  const byHost = new Map(Object.entries(behavior).map(([id, b]) => [hostnameOf(id, env.ZONE_DOMAIN), b]));
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const req = new Request(input as RequestInfo, init);
    captured.push({ url: req.url, headers: Object.fromEntries(req.headers.entries()) });
    const b = byHost.get(new URL(req.url).hostname) ?? "down";
    if (b === "down") throw new Error("connection refused");
    if (b === "refuse") return new Response("nope", { status: 403 });
    if (b === "hang") {
      return new Promise<Response>((_, reject) => init?.signal?.addEventListener("abort", () => reject(new Error("timeout"))));
    }
    const pair = new WebSocketPair();
    return new Response(null, { status: 101, webSocket: pair[1], headers: { "x-node-secret": "leak" } });
  }) as typeof fetch;
}

const THIRD = "c".repeat(52);

describe("/connect: výběr, failover a relay jedním požadavkem (PROTOCOL §8.3)", () => {
  it("připojí první dostupný node a vrátí jeho node_id a platný ticket pro ek", async () => {
    const captured: Captured[] = [];
    const res = await handleConnect(env, cfg, EK, [NODE, OTHER], NOW, fakeNetwork({ [NODE]: "ok", [OTHER]: "ok" }, captured));
    expect(res.status).toBe(101);
    expect(res.webSocket).toBeTruthy();
    expect(res.headers.get(CONNECT_NODE_HEADER)).toBe(NODE);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-node-secret")).toBeNull();
    const signer = await workerSigner(env.WORKER_SIGNING_KEY);
    const check = await verifyTicket(signer.publicKey, res.headers.get(CONNECT_TICKET_HEADER) ?? "", NODE, NOW);
    expect(check.ok && check.body.ek).toBe(EK);
    expect(check.ok && check.body.exp).toBe(NOW + cfg.ticketTtlS);
    // další nody už nezkouší, na node jde jen pevný požadavek bez ticketu
    expect(captured).toHaveLength(1);
    expect(captured[0]!.headers).toEqual({ upgrade: "websocket", "x-real-ip": cfg.relay.maskIp, "user-agent": "ancord-relay/1" });
    expect(new URL(captured[0]!.url).search).toBe("");
  });

  it("failover: přeskočí spadlý, odmítající i neodpovídající node", async () => {
    const quick = withOverrides(cfg, { relay: { connectTimeoutMs: 20 } });
    const captured: Captured[] = [];
    const net = fakeNetwork({ [NODE]: "down", [OTHER]: "hang", [THIRD]: "ok" }, captured);
    let res = await handleConnect(env, quick, EK, [NODE, OTHER, THIRD], NOW, net);
    expect(res.headers.get(CONNECT_NODE_HEADER)).toBe(THIRD);
    expect(captured.map((c) => new URL(c.url).hostname)).toEqual([NODE, OTHER, THIRD].map((id) => hostnameOf(id, env.ZONE_DOMAIN)));

    res = await handleConnect(env, quick, EK, [NODE, OTHER], NOW, fakeNetwork({ [NODE]: "refuse", [OTHER]: "ok" }, []));
    expect(res.headers.get(CONNECT_NODE_HEADER)).toBe(OTHER);
    const signer = await workerSigner(env.WORKER_SIGNING_KEY);
    // ticket patří jen připojenému nodu
    expect((await verifyTicket(signer.publicKey, res.headers.get(CONNECT_TICKET_HEADER) ?? "", NODE, NOW)).ok).toBe(false);
  });

  it("když neuspěje žádný node, vrátí 502", async () => {
    const quick = withOverrides(cfg, { relay: { connectTimeoutMs: 20 } });
    const net = fakeNetwork({ [NODE]: "down", [OTHER]: "refuse", [THIRD]: "hang" }, []);
    await expect(handleConnect(env, quick, EK, [NODE, OTHER, THIRD], NOW, net)).rejects.toMatchObject({ status: 502 });
    await expect(handleConnect(env, cfg, EK, [], NOW, net)).rejects.toMatchObject({ status: 502 });
  });

  it("neplatné node_id ve výběru nikam nepřipojí", async () => {
    const captured: Captured[] = [];
    await expect(handleConnect(env, cfg, EK, ["evil.example.com"], NOW, fakeNetwork({}, captured))).rejects.toMatchObject({ status: 502 });
    expect(captured).toHaveLength(0);
  });

  it("bez upgrade 426, neplatný ek nebo exclude 400", async () => {
    const ws = { upgrade: "websocket" };
    expect((await exports.default.fetch(new Request(`${BASE}/connect?ek=${EK}`))).status).toBe(426);
    expect((await exports.default.fetch(new Request(`${BASE}/connect?ek=short`, { headers: ws }))).status).toBe(400);
    expect((await exports.default.fetch(new Request(`${BASE}/connect`, { headers: ws }))).status).toBe(400);
    expect((await exports.default.fetch(new Request(`${BASE}/connect?ek=${EK}&exclude=evil.example.com`, { headers: ws }))).status).toBe(400);
  });
});
