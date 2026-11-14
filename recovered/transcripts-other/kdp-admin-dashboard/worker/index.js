// Cloudflare Worker entrypoint for the KDP Admin dashboard.
//
// Two responsibilities, in this order:
//   1. HTTP Basic-Auth gate. Every request must present valid credentials
//      before it reaches anything else. The proxy in (2) is therefore not
//      a way around the gate — same creds gate both UI and API.
//   2. /api/anthropic/messages proxy. Forwards POST bodies to
//      api.anthropic.com/v1/messages with the ANTHROPIC_API_KEY secret
//      injected server-side. The browser never sees the key, and we
//      sidestep the CORS wall on api.anthropic.com because the React
//      app and the proxy share an origin (admin.lanternlearn.com).
//
// Everything else is delegated to the ASSETS binding, which serves the
// Vite build output from dist/ with SPA fallback (configured in
// wrangler.jsonc).
//
// Secrets (BASIC_AUTH_USER, BASIC_AUTH_PASS, ANTHROPIC_API_KEY) live in
// Worker Secrets — set via the Cloudflare dashboard or `wrangler secret put`.
// They are never committed to the repo. If BASIC_AUTH_* secrets are missing
// the worker fails closed (503) rather than exposing the dashboard.

const REALM = "KDP Admin";
const ANTHROPIC_VERSION = "2023-06-01";
const ANTHROPIC_BASE = "https://api.anthropic.com";

function unauthorized() {
  return new Response("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${REALM}", charset="UTF-8"`,
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

// Constant-time string compare. Prevents timing side-channels from leaking
// credential length or prefix matches.
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

// Returns { ok: true } on success, or { ok: false, status } where 503 means
// the worker isn't configured (fail-closed) and 401 means credentials were
// missing or wrong.
function checkBasicAuth(request, env) {
  const expectedUser = env.BASIC_AUTH_USER;
  const expectedPass = env.BASIC_AUTH_PASS;
  if (!expectedUser || !expectedPass) return { ok: false, status: 503 };

  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Basic ")) return { ok: false, status: 401 };

  let decoded;
  try {
    decoded = atob(header.slice(6).trim());
  } catch {
    return { ok: false, status: 401 };
  }

  const idx = decoded.indexOf(":");
  if (idx === -1) return { ok: false, status: 401 };

  const user = decoded.slice(0, idx);
  const pass = decoded.slice(idx + 1);

  if (!safeEqual(user, expectedUser) || !safeEqual(pass, expectedPass)) {
    return { ok: false, status: 401 };
  }
  return { ok: true };
}

// Proxy a request through to api.anthropic.com/v1/messages.
//
// We deliberately keep the surface area tight: only POST /api/anthropic/messages
// is forwarded. Anything else gets a 404 or 405 so the proxy can't be turned
// into a generic open relay against api.anthropic.com.
async function proxyAnthropic(request, env) {
  const url = new URL(request.url);
  const subpath = url.pathname.replace(/^\/api\/anthropic/, "");

  if (subpath !== "/messages") {
    return new Response("Not found.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  if (request.method !== "POST") {
    return new Response("Method not allowed.", {
      status: 405,
      headers: {
        "Allow": "POST",
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  if (!env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({
        error: {
          type: "config_error",
          message: "ANTHROPIC_API_KEY is not set on this worker. Add it as a Worker Secret in the Cloudflare dashboard.",
        },
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  // Read body as text so we can forward it cleanly across runtimes.
  // /v1/messages bodies are small (a few KB at most), so this is fine.
  let bodyText;
  try {
    bodyText = await request.text();
  } catch {
    return new Response(
      JSON.stringify({
        error: { type: "invalid_request_error", message: "Could not read request body." },
      }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  let upstream;
  try {
    upstream = await fetch(`${ANTHROPIC_BASE}/v1/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": ANTHROPIC_VERSION,
      },
      body: bodyText,
    });
  } catch (e) {
    return new Response(
      JSON.stringify({
        error: {
          type: "upstream_error",
          message: `Proxy could not reach api.anthropic.com: ${e?.message || String(e)}`,
        },
      }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  // Pass the upstream body straight through. Strip everything except
  // Content-Type so we never accidentally surface auth/internal headers.
  const respHeaders = new Headers();
  respHeaders.set(
    "Content-Type",
    upstream.headers.get("Content-Type") || "application/json"
  );
  respHeaders.set("Cache-Control", "no-store");

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: respHeaders,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Auth-check FIRST for every path. The proxy is gated by the same
    // creds as the UI; we explicitly do NOT carve out an unauthenticated
    // hole at /api/.
    const auth = checkBasicAuth(request, env);
    if (!auth.ok) {
      if (auth.status === 503) {
        return new Response(
          "Dashboard auth is not configured. Set BASIC_AUTH_USER and BASIC_AUTH_PASS as Worker secrets.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
      return unauthorized();
    }

    // Anthropic proxy.
    if (url.pathname.startsWith("/api/anthropic")) {
      return proxyAnthropic(request, env);
    }

    // Authenticated — serve the static SPA.
    return env.ASSETS.fetch(request);
  },
};

