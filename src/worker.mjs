// Cloudflare Worker entrypoint for Workers Static Assets + /api/submit
// Reuses the exact same handler as functions/api/submit.js so both
// Cloudflare Workers and Cloudflare Pages share one implementation.

import { onRequestOptions, onRequestPost } from '../functions/api/submit.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/submit') {
      if (request.method === 'OPTIONS') {
        return onRequestOptions();
      }
      if (request.method === 'POST') {
        return onRequestPost({ request, env, ctx });
      }
      return new Response(JSON.stringify({ ok: false, message: 'Method not allowed.' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
