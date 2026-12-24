// Community Submission Handler: POST /api/submit
// Shared by both Cloudflare Workers (src/worker.mjs) and Cloudflare Pages Functions.
// Storage priority: D1 (env.DB) -> KV (env.SUBMISSIONS) -> optional WEBHOOK_URL fan-out.

const ALLOWED_ORIGINS = new Set([
  'https://spacesformuse.com',
  'https://www.spacesformuse.com',
]);

function corsHeaders(request) {
  const origin = request?.headers?.get?.('Origin') || '';
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://spacesformuse.com';
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

export async function onRequestOptions({ request } = {}) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function onRequestPost({ request, env }) {
  const headers = corsHeaders(request);
  let payload;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, message: 'Invalid JSON body.' }), {
      status: 400,
      headers,
    });
  }

  const title = String(payload?.title || '').trim().slice(0, 120);
  const sourceUrl = String(payload?.sourceUrl || '').trim().slice(0, 500);
  const summary = String(payload?.summary || '').trim().slice(0, 800);
  const creator = String(payload?.creator || '').trim().slice(0, 80);

  if (!title || !sourceUrl || !summary) {
    return new Response(
      JSON.stringify({ ok: false, message: 'Title, URL, and summary are required.' }),
      { status: 400, headers }
    );
  }

  try {
    const parsed = new URL(sourceUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('protocol');
  } catch {
    return new Response(
      JSON.stringify({ ok: false, message: 'Please provide a valid http(s) URL.' }),
      { status: 400, headers }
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

  let stored = false;

  // Option 1: Persist to Cloudflare D1 (env.DB)
  if (env?.DB) {
    await env.DB.prepare(
      `INSERT INTO submissions (
        id, received_at, title, source_url, creator, type, categories,
        difficulty, language, summary, starter_prompt, permissions, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
    ).bind(
      record.id,
      record.receivedAt,
      record.title,
      record.sourceUrl,
      record.creator,
      record.type,
      JSON.stringify(record.categories),
      record.difficulty,
      record.language,
      record.summary,
      record.starterPrompt,
      JSON.stringify(record.permissions)
    ).run();
    stored = true;
  }

  // Option 2: Persist to KV if bound as SUBMISSIONS (and D1 not used)
  if (!stored && env?.SUBMISSIONS) {
    await env.SUBMISSIONS.put(`sub:${record.receivedAt}:${record.id}`, JSON.stringify(record));
    stored = true;
  }

  // Optional webhook notification (Slack / Discord / Feishu / Make / Zapier)
  if (env?.WEBHOOK_URL) {
    try {
      const wh = await fetch(env.WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `New Spaces for Muse submission: **${record.title}** (${record.sourceUrl})`,
          record,
        }),
      });
      if (!stored && wh.ok) stored = true;
    } catch {
      // Keep D1/KV success even if optional webhook fails
    }
  }

  if (stored) {
    return new Response(JSON.stringify({ ok: true, id: record.id }), {
      status: 201,
      headers,
    });
  }

  return new Response(
    JSON.stringify({
      ok: false,
      message: 'Direct API is not configured yet — use the pre-filled GitHub Issue or Copy JSON buttons.',
    }),
    { status: 503, headers }
  );
}
