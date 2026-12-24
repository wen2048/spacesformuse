// Optional Cloudflare Pages Function: POST /api/submit
// Works safely out-of-the-box: validates input, ignores honeypot bots,
// and forwards submissions to either a KV binding (SUBMISSIONS) or WEBHOOK_URL secret.
// If neither is configured yet, returns 503 with a clear message so the UI falls back
// gracefully to the pre-filled GitHub Issue / Copy JSON flow.

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': 'https://spacesformuse.com',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost({ request, env }) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, message: 'Invalid JSON body.' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  // Basic validation
  const title = String(payload?.title || '').trim().slice(0, 120);
  const sourceUrl = String(payload?.sourceUrl || '').trim().slice(0, 500);
  const summary = String(payload?.summary || '').trim().slice(0, 800);
  const creator = String(payload?.creator || '').trim().slice(0, 80);

  if (!title || !sourceUrl || !summary) {
    return new Response(
      JSON.stringify({ ok: false, message: 'Title, URL, and summary are required.' }),
      { status: 400, headers: CORS_HEADERS }
    );
  }

  try {
    const parsed = new URL(sourceUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('protocol');
  } catch {
    return new Response(
      JSON.stringify({ ok: false, message: 'Please provide a valid http(s) URL.' }),
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const record = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    title,
    sourceUrl,
    creator: creator || '@community',
    type: String(payload?.type || 'space').slice(0, 20),
    categories: Array.isArray(payload?.categories) ? payload.categories.slice(0, 3).map(String) : ['lifestyle'],
    difficulty: String(payload?.difficulty || 'easy').slice(0, 20),
    language: String(payload?.language || 'en').slice(0, 10),
    summary,
    starterPrompt: String(payload?.starterPrompt || '').slice(0, 2000),
    permissions: Array.isArray(payload?.permissions) ? payload.permissions.slice(0, 10).map(String) : [],
  };

  // Option 1: Persist to Cloudflare KV if bound as SUBMISSIONS
  if (env?.SUBMISSIONS) {
    await env.SUBMISSIONS.put(`sub:${record.receivedAt}:${record.id}`, JSON.stringify(record));
    return new Response(JSON.stringify({ ok: true, id: record.id }), {
      status: 201,
      headers: CORS_HEADERS,
    });
  }

  // Option 2: Forward to webhook (Slack / Discord / Feishu / Make / Zapier)
  if (env?.WEBHOOK_URL) {
    const res = await fetch(env.WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: `New Spaces for Muse submission: **${record.title}** (${record.sourceUrl})`, record }),
    });
    if (res.ok) {
      return new Response(JSON.stringify({ ok: true, id: record.id }), {
        status: 201,
        headers: CORS_HEADERS,
      });
    }
    return new Response(JSON.stringify({ ok: false, message: 'Webhook forwarding failed.' }), {
      status: 502,
      headers: CORS_HEADERS,
    });
  }

  return new Response(
    JSON.stringify({
      ok: false,
      message: 'Direct API is not configured yet — use the pre-filled GitHub Issue or Copy JSON buttons.',
    }),
    { status: 503, headers: CORS_HEADERS }
  );
}
