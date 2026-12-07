// Host-based routing. bbuidl.xyz serves the static site unchanged;
// app.bbuidl.xyz / app-uat.bbuidl.xyz serve ACBS universal-link files + VNeID fallback.
const APP_HOSTS = { "app.bbuidl.xyz": "app", "app-uat.bbuidl.xyz": "app-uat", "app-pilot.bbuidl.xyz": "app-pilot" };
const WELL_KNOWN = new Set(["/.well-known/apple-app-site-association", "/.well-known/assetlinks.json"]);

async function asset(env, request, path, contentType) {
  const url = new URL(request.url);
  url.pathname = path;
  url.search = "";
  const res = await env.ASSETS.fetch(new Request(url, { method: request.method === "HEAD" ? "HEAD" : "GET" }));
  if (res.status !== 200) return new Response("Not found", { status: 404 });
  const headers = new Headers(res.headers);
  headers.set("Content-Type", contentType);
  headers.set("Cache-Control", "public, max-age=300");
  return new Response(res.body, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    const p = url.pathname;
    const site = APP_HOSTS[host];

    if (p.startsWith("/_hosts/") || p === "/_hosts") return new Response("Not found", { status: 404 });

    if (site) {
      if (WELL_KNOWN.has(p)) return asset(env, request, `/_hosts/${site}${p}`, "application/json");
      if (/^\/vneid\/(sso|share-info|face-matching|biomatric-share-info|verify|create-account|sso-org|share-info-org|ekyc)\//.test(p)) return asset(env, request, "/_hosts/vneid.html", "text/html; charset=utf-8");
      return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }

    if (WELL_KNOWN.has(p)) return asset(env, request, p, "application/json");
    return env.ASSETS.fetch(request);
  },
};
