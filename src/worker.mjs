// Cloudflare Worker entrypoint for Workers Static Assets + SEO edge rules + /api/submit
// - 301 redirects www.spacesformuse.com -> https://spacesformuse.com
// - Adds X-Robots-Tag: noindex, nofollow on *.workers.dev so only spacesformuse.com is indexed
// - Handles POST/OPTIONS /api/submit backed by Cloudflare D1 (env.DB)

import { onRequestOptions, onRequestPost } from '../functions/api/submit.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    // Consolidate www and http -> canonical https://spacesformuse.com
    const proto = (request.headers.get('x-forwarded-proto') || url.protocol.replace(':', '')).toLowerCase();
    if (host === 'www.spacesformuse.com' || (host === 'spacesformuse.com' && proto === 'http')) {
      return Response.redirect(`https://spacesformuse.com${url.pathname}${url.search}`, 301);
    }

    // Community submission API
    if (url.pathname === '/api/submit') {
      if (request.method === 'OPTIONS') {
        return onRequestOptions({ request });
      }
      if (request.method === 'POST') {
        return onRequestPost({ request, env, ctx });
      }
      return new Response(JSON.stringify({ ok: false, message: 'Method not allowed.' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const res = await env.ASSETS.fetch(request);

    // Prevent Google/Bing from indexing the preview *.workers.dev subdomain
    if (host.endsWith('.workers.dev')) {
      const next = new Response(res.body, res);
      next.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return next;
    }

    return res;
  },
};
