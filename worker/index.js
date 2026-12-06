// Cloudflare Worker entry: /api/relay goes to the online relay, everything else
// is served from the static game files.
import { onRequest as relay } from '../functions/api/relay.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/relay') return relay({ request, env, ctx });
    return env.ASSETS.fetch(request);
  }
};
