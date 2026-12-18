import type { Config } from "./config";
import { hostnameOf, workerSigner } from "./crypto";
import type { Env } from "./env";
import { HttpError } from "./errors";
import { nodeOrigin } from "./registry/registration";
import { verifyTicket } from "./ticket";

/**
 * Relay klientského WebSocketu na node (ARCHITECTURE.md §4, PROTOCOL §8.2).
 *
 * Bez relay by operátor nodu dostal IP klienta v `cf-connecting-ip` a `x-forwarded-for` (měřeno v C3).
 * Worker proto sestaví požadavek na node úplně nový: z požadavku klienta nepřenese jedinou hlavičku,
 * jen `upgrade` a `x-real-ip` s maskovací adresou, ze které Cloudflare u subrequestu do stejné zóny
 * odvodí `cf-connecting-ip`. Obsah spojení Worker nevidí: kanál §14.1 je šifrovaný mezi klientem a nodem.
 *
 * Relay nic neloguje a nic neukládá. Cíl odvozuje jen z ticketu podepsaného Workerem, takže nejde
 * zneužít jako otevřená proxy ani k připojení na cizí hostname.
 */

const NODE_ID = /^[a-z2-7]{52}$/;

/** Hlavičky požadavku na node. Nic z požadavku klienta (IP, jazyk, user-agent, cookies) se nepřenáší. */
export function upstreamHeaders(maskIp: string): Headers {
  return new Headers({ upgrade: "websocket", "x-real-ip": maskIp, "user-agent": "ancord-relay/1" });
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
  if (!cfg.relay.enabled) throw new HttpError("not_found", "relay is disabled");
  if (request.headers.get("upgrade")?.toLowerCase() !== "websocket") {
    return new Response("expected websocket upgrade", { status: 426, headers: { "cache-control": "no-store" } });
  }
  if (!NODE_ID.test(nodeId)) throw new HttpError("bad_request", "invalid node id");
  const ticket = new URL(request.url).searchParams.get("t");
  if (!ticket || ticket.length > cfg.relay.maxTicketChars) throw new HttpError("unauthorized", "ticket required");

  // Jednorázovost ticketu hlídá node; Worker ověří jen, že ticket vydal on, pro tento node a platí.
  const signer = await workerSigner(env.WORKER_SIGNING_KEY);
  const check = await verifyTicket(signer.publicKey, ticket, nodeId, nowS);
  if (!check.ok) throw new HttpError("unauthorized", "invalid ticket");

  const url = `${nodeOrigin(env, hostnameOf(nodeId, env.ZONE_DOMAIN))}/client`;
  let upstream: Response;
  try {
    upstream = await fetchImpl(url, { method: "GET", headers: upstreamHeaders(cfg.relay.maskIp), redirect: "manual" });
  } catch {
    throw new HttpError("upstream", "node is unreachable");
  }
  const ws = upstream.webSocket;
  if (upstream.status !== 101 || !ws) {
    await upstream.body?.cancel();
    throw new HttpError("upstream", "node refused the connection");
  }
  // Nové `Response` bez hlaviček nodu: klient dostane jen socket.
  return new Response(null, { status: 101, webSocket: ws });
}
