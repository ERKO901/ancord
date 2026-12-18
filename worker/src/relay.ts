import type { Config } from "./config";
import { hostnameOf, workerSigner } from "./crypto";
import type { Env } from "./env";
import { HttpError } from "./errors";
import { nodeOrigin } from "./registry/registration";
import { issueTicket, verifyTicket } from "./ticket";

/**
 * Relay klientského WebSocketu na node (ARCHITECTURE.md §4, PROTOCOL §8.2).
 *
 * Bez relay by operátor nodu dostal IP klienta v `cf-connecting-ip` a `x-forwarded-for` (měřeno v C3).
 * Worker proto sestaví požadavek na node úplně nový: z požadavku klienta nepřenese jedinou hlavičku,
 * jen `upgrade` a `x-real-ip` s maskovací adresou, ze které Cloudflare u subrequestu do stejné zóny
 * odvodí `cf-connecting-ip`. Obsah spojení Worker nevidí: kanál §14.1 je šifrovaný mezi klientem a nodem.
 *
 * Relay nic neloguje a nic neukládá. Cíl odvozuje jen z ticketu podepsaného Workerem, takže nejde
 * zneužít jako otevřená proxy ani k připojení na cizí hostname. `/connect` bere cíl z vlastního výběru nodů.
 */

const NODE_ID = /^[a-z2-7]{52}$/;

/** Hlavičky požadavku na node. Nic z požadavku klienta (IP, jazyk, user-agent, cookies) se nepřenáší. */
export function upstreamHeaders(maskIp: string): Headers {
  return new Headers({ upgrade: "websocket", "x-real-ip": maskIp, "user-agent": "ancord-relay/1" });
}

/** Společné kontroly `/relay` i `/connect`: zapnutý relay a WebSocket upgrade. `null` = pokračovat. */
export function precheck(request: Request, cfg: Config): Response | null {
  if (!cfg.relay.enabled) throw new HttpError("not_found", "relay is disabled");
  if (request.headers.get("upgrade")?.toLowerCase() !== "websocket") {
    return new Response("expected websocket upgrade", { status: 426, headers: { "cache-control": "no-store" } });
  }
  return null;
}

/**
 * Otevře WebSocket na `/client` nodu novým požadavkem bez čehokoli od klienta.
 * `null`, když node nejde spojit, odmítne upgrade nebo neodpoví do `relay.connectTimeoutMs`.
 */
async function openUpstream(env: Env, cfg: Config, nodeId: string, fetchImpl: typeof fetch): Promise<WebSocket | null> {
  const url = `${nodeOrigin(env, hostnameOf(nodeId, env.ZONE_DOMAIN))}/client`;
  let upstream: Response;
  try {
    upstream = await fetchImpl(url, {
      method: "GET",
      headers: upstreamHeaders(cfg.relay.maskIp),
      redirect: "manual",
      signal: AbortSignal.timeout(cfg.relay.connectTimeoutMs),
    });
  } catch {
    return null;
  }
  const ws = upstream.webSocket;
  if (upstream.status !== 101 || !ws) {
    await upstream.body?.cancel().catch(() => undefined);
    return null;
  }
  return ws;
}

/** `GET /relay/<node_id>?t=<ticket>` s WebSocket upgrade. */
export async function handleRelay(
  request: Request,
  env: Env,
  cfg: Config,
  nodeId: string,
  nowS: number,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  const early = precheck(request, cfg);
  if (early) return early;
  if (!NODE_ID.test(nodeId)) throw new HttpError("bad_request", "invalid node id");
  const ticket = new URL(request.url).searchParams.get("t");
  if (!ticket || ticket.length > cfg.relay.maxTicketChars) throw new HttpError("unauthorized", "ticket required");

  // Jednorázovost ticketu hlídá node; Worker ověří jen, že ticket vydal on, pro tento node a platí.
  const signer = await workerSigner(env.WORKER_SIGNING_KEY);
  const check = await verifyTicket(signer.publicKey, ticket, nodeId, nowS);
  if (!check.ok) throw new HttpError("unauthorized", "invalid ticket");

  const ws = await openUpstream(env, cfg, nodeId, fetchImpl);
  if (!ws) throw new HttpError("upstream", "node refused the connection");
  // Nové `Response` bez hlaviček nodu: klient dostane jen socket.
  return new Response(null, { status: 101, webSocket: ws });
}

/** Hlavičky odpovědi `/connect` (PROTOCOL §8.3). */
export const CONNECT_NODE_HEADER = "x-ancord-node-id";
export const CONNECT_TICKET_HEADER = "x-ancord-ticket";

/**
 * `GET /connect?ek=…` (PROTOCOL §8.3): výběr nodu, failover a relay jedním požadavkem.
 * `nodeIds` je výběr jako u `/route`, v pořadí preference. Worker je zkouší postupně a na prvním,
 * který přijme upgrade, vystaví ticket pro `ek` a vrátí socket s `node_id` a ticketem v hlavičkách.
 */
export async function handleConnect(
  env: Env,
  cfg: Config,
  ek: string,
  nodeIds: readonly string[],
  nowS: number,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  for (const nodeId of nodeIds) {
    if (!NODE_ID.test(nodeId)) continue;
    const ws = await openUpstream(env, cfg, nodeId, fetchImpl);
    if (!ws) continue;
    const signer = await workerSigner(env.WORKER_SIGNING_KEY);
    const ticket = await issueTicket(signer, nodeId, ek, nowS + cfg.ticketTtlS);
    return new Response(null, {
      status: 101,
      webSocket: ws,
      headers: { [CONNECT_NODE_HEADER]: nodeId, [CONNECT_TICKET_HEADER]: ticket, "cache-control": "no-store" },
    });
  }
  throw new HttpError("upstream", "no node accepted the connection");
}
