// Reusable card, category bar, and SVG placeholder artwork helpers
import { LOCALES } from '../data/locales.mjs';
import { CATEGORY_KEYS, SPACES } from '../data/spaces.mjs';
import { esc, localeUrl } from './layout.mjs';

export function buildCardSearchBlob(item, localeCode) {
  const tr = item.i18n[localeCode] || item.i18n.en;
  return [
    tr.title,
    tr.hook,
    tr.summary,
    item.creator,
    item.platform,
    item.type,
    ...(item.tags || []),
    ...(item.categories || []),
    item.i18n.en.title,
    item.i18n['zh-tw']?.title || '',
    item.i18n.ja?.title || '',
  ].join(' ').toLowerCase();
}

export function renderPinCard(item, localeCode, availableImages) {
  const t = LOCALES[localeCode];
  const tr = item.i18n[localeCode] || item.i18n.en;
  const href = localeUrl(localeCode, `/space/${item.slug}/`);
  const searchBlob = buildCardSearchBlob(item, localeCode);
  const typeLabel = t.typeLabels[item.type] || item.type;
  const hasRaster = item.image && availableImages.has(item.image.replace('/assets/spaces/', ''));
  const hasPrompt = Boolean(tr.prompt);

  const mediaHtml = hasRaster
    ? `<img src="${esc(item.image)}" alt="${esc(tr.title)}" width="${item.imgWidth || 720}" height="${item.imgHeight || 720}" loading="lazy" decoding="async">`
    : `<div class="pin-media-art" style="aspect-ratio: ${item.imgWidth || 4}/${item.imgHeight || 3}; background: linear-gradient(145deg, color-mix(in srgb, ${item.accent || '#E25437'} 18%, #FAF8F4), color-mix(in srgb, ${item.accent || '#E25437'} 6%, #FFFFFF));">
         <span style="display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:14px;background:${item.accent || '#E25437'};color:#FFF;font-size:22px;font-weight:700;margin-top:26px;">${esc((t.categories[item.categories[0]] || t.categories.all).emoji)}</span>
         <span style="font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:${item.accent || '#E25437'};">${esc(item.platform || 'Muse Space')}</span>
       </div>`;

  return `<article class="pin-card"
    data-slug="${esc(item.slug)}"
    data-cats="${esc((item.categories || []).join(','))}"
    data-type="${esc(item.type)}"
    data-difficulty="${esc(item.difficulty || 'easy')}"
    data-trending="${item.trending ? 'true' : 'false'}"
    data-new="${item.isNew ? 'true' : 'false'}"
    data-date="${esc(item.date || '')}"
    data-order="${item.order || 99}"
    data-signal="${item.signalScore || 0}"
    data-search="${esc(searchBlob)}">
    <div class="pin-media">
      <div class="pin-badge-row">
        <span class="artifact-badge" data-type="${esc(item.type)}">${esc(typeLabel)}</span>
        <button class="pin-save-btn" type="button" data-save-slug="${esc(item.slug)}" aria-label="${esc(t.card.save)}" aria-pressed="false">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </button>
      </div>
      <a href="${esc(href)}" tabindex="-1" aria-hidden="true">${mediaHtml}</a>
      ${(hasPrompt || item.demoUrl) ? `<div class="pin-hover-cta" style="display:flex;gap:6px;">${item.demoUrl ? `<a class="quick-copy-btn" style="background:var(--accent);" href="${esc(item.demoUrl)}" data-track-event="demo_click" data-track-slug="${esc(item.slug)}"${/^https?:/.test(item.demoUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}>▶ Demo</a>` : ''}${hasPrompt ? `<button class="quick-copy-btn" type="button" data-copy-text="${esc(tr.prompt)}" data-track-slug="${esc(item.slug)}">⧉ ${esc(t.card.copyPrompt)}</button>` : ''}</div>` : ''}
    </div>
    <div class="pin-body">
      <h2 class="pin-title"><a href="${esc(href)}">${esc(tr.title)}</a></h2>
      <p class="pin-hook">${esc(tr.hook)}</p>
      <div class="pin-meta">
        <span class="pin-creator">
          <span class="creator-dot" style="background:${esc(item.accent || '#E25437')}"></span>
          ${esc(item.creator)}
        </span>
        <span class="pin-signal">${esc(item.signalText || t.diffLabels[item.difficulty] || '')}</span>
      </div>
    </div>
  </article>`;
}

export function renderFilterBar(localeCode, activeCat = 'all', jsFilterMode = true) {
  const t = LOCALES[localeCode];
  const counts = { all: SPACES.length };
  CATEGORY_KEYS.forEach(key => {
    if (key === 'all') return;
    if (key === 'trending') counts[key] = SPACES.filter(s => s.trending).length;
    else if (key === 'new') counts[key] = SPACES.filter(s => s.isNew).length;
    else counts[key] = SPACES.filter(s => s.categories.includes(key)).length;
  });

  const catPills = CATEGORY_KEYS.map(key => {
    const info = t.categories[key];
    const isActive = key === activeCat ? ' is-active' : '';
    const targetHref = key === 'all' ? localeUrl(localeCode, '/') : localeUrl(localeCode, `/${key}/`);
    if (jsFilterMode) {
      return `<button type="button" class="cat-pill${isActive}" data-filter-cat="${esc(key)}">${esc(info.emoji)} ${esc(info.name)} <span class="count">${counts[key] || 0}</span></button>`;
    }
    return `<a class="cat-pill${isActive}" href="${esc(targetHref)}">${esc(info.emoji)} ${esc(info.name)} <span class="count">${counts[key] || 0}</span></a>`;
  }).join('\n        ');

  const typeChips = ['all', 'space', 'skill', 'prompt', 'template'].map(typeKey => {
    const isActive = typeKey === 'all' ? ' is-active' : '';
    return `<button type="button" class="type-chip${isActive}" data-filter-type="${esc(typeKey)}">${esc(t.typeLabels[typeKey])}</button>`;
  }).join('\n          ');

  const sortOpts = Object.entries(t.sortOptions).map(([val, label]) => {
    return `<option value="${esc(val)}">${esc(label)}</option>`;
  }).join('');

  return `<div class="filter-bar">
    <div class="container filter-bar-inner">
      <div class="cat-scroll" role="tablist" aria-label="Categories">
        ${catPills}
      </div>
      <div class="filter-controls">
        <div class="type-chips" aria-label="Artifact type">
          ${typeChips}
        </div>
        <div class="sort-group">
          <span data-result-count>${esc(t.client.showing)} ${SPACES.length} ${esc(t.client.items)}</span>
          <label class="sr-only" for="sort-select">${esc(t.sortLabel)}</label>
          <select id="sort-select" class="sort-select" data-sort-select>
            ${sortOpts}
          </select>
        </div>
      </div>
    </div>
  </div>`;
}
