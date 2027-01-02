// Zero-dependency Node.js static site generator for Spaces for Muse
// Builds all localized HTML pages, category SEO pages, Space detail pages,
// sitemap.xml (with hreflang), rss.xml, and copies assets/Cloudflare configs to dist/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, LOCALES, LOCALE_ORDER } from './data/locales.mjs';
import { SPACES, HUBS, CATEGORY_PAGES } from './data/spaces.mjs';
import { COLLECTIONS } from './data/collections.mjs';
import { SPACE_FAQS } from './data/faqs.mjs';
import { renderLayout, esc, localeUrl, absUrl } from './templates/layout.mjs';
import { renderPinCard, renderFilterBar } from './templates/components.mjs';
import { buildBuilderPage } from './templates/builder-page.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SPACES_IMG_DIR = path.join(PUBLIC_DIR, 'assets', 'spaces');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function writePage(subpath, html) {
  const clean = subpath.replace(/^\/+/, '');
  const outPath = clean
    ? (clean.endsWith('.html') ? path.join(DIST, clean) : path.join(DIST, clean, 'index.html'))
    : path.join(DIST, 'index.html');
  ensureDir(path.dirname(outPath));
  fs.writeFileSync(outPath, html, 'utf8');
}

function getAvailableImages() {
  if (!fs.existsSync(SPACES_IMG_DIR)) return new Set();
  return new Set(fs.readdirSync(SPACES_IMG_DIR).filter(f => /\.(webp|png|jpe?g|svg)$/i.test(f)));
}

function renderCollectionsStrip(localeCode) {
  const t = LOCALES[localeCode];
  const cards = COLLECTIONS.map(col => {
    const tr = col.i18n[localeCode] || col.i18n.en;
    return `<a class="hub-mini" href="${esc(localeUrl(localeCode, `/best/${col.slug}/`))}">
      <span class="hub-mini-top">
        <span>${esc(col.emoji)} ${esc(t.nav.guides)}</span>
        <span style="color:${esc(col.accent)}">${col.spaceSlugs.length} Spaces →</span>
      </span>
      <strong>${esc(tr.shortTitle)}</strong>
      <span class="hub-desc">${esc(tr.seoDesc)}</span>
    </a>`;
  }).join('\n      ');

  return `<section class="section-block" aria-labelledby="collections-heading">
    <div class="section-heading">
      <h2 id="collections-heading">${esc(t.collectionsHeading)}</h2>
      <a href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.nav.guides)} →</a>
    </div>
    <div class="hub-strip" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
      ${cards}
    </div>
  </section>`;
}

function renderTokenCalcWidget(localeCode) {
  const c = {
    en: {
      title: '🧮 Interactive 1B Token & Plan Estimator',
      sub: 'Slide or pick a preset to estimate how long 1 billion (1B) bonus tokens last and which Meta Muse plan fits your pace.',
      presets: [['light', '☕ Light Chat'], ['builder', '✨ Space Builder'], ['heavy', '🚀 Daily Creator'], ['power_agent', '⚡ Power Agent']],
      s1: 'Daily chat turns / quick tasks',
      s2: 'Weekly Space builds & major edits',
      s3: 'Weekly Computer Use / background / voice sessions',
      r1: 'Est. weekly burn',
      r2: '1B bonus pool lasts',
      r3: 'Recommended plan',
      disclaimer: 'Planning-range estimate calibrated to Meta’s official Power (500M/wk) & Maximum (3B/wk) quotas; actual burn varies by thread length, images, and VM run time.',
    },
    'zh-tw': {
      title: '🧮 互動式「10 億 Token 用量 & 方案」估算器',
      sub: '點選情境或拖動滑桿，即時估算 10 億永不過期額度大約能撐幾天，以及該停在免費版、Power 或 Maximum。',
      presets: [['light', '☕ 輕度日常'], ['builder', '✨ 空間玩家'], ['heavy', '🚀 高頻創作'], ['power_agent', '⚡ 重度代理']],
      s1: '每日對話與日常小任務次數',
      s2: '每週新建／大改 Muse 空間次數',
      s3: '每週桌面操控／背景長任務／語音次數',
      r1: '預估每週消耗',
      r2: '10 億額度約可用',
      r3: '建議方案',
      disclaimer: '此為依官方 Power（週 5 億）與 Maximum（週 30 億）基準推算的規劃參考區間；實際消耗會因對話長度、附圖與虛擬機執行時間而浮動。',
    },
    'zh-cn': {
      title: '🧮 交互式「10 亿 Token 续航 & 方案」估算器',
      sub: '点击场景预设或拖动滑块，实时估算 10 亿永不过期额度大约能撑几天，以及最划算的方案档位。',
      presets: [['light', '☕ 轻度日常'], ['builder', '✨ 空间玩家'], ['heavy', '🚀 高频创作'], ['power_agent', '⚡ 重度代理']],
      s1: '每日聊天与日常轻任务次数',
      s2: '每周新建／大改 Muse 空间次数',
      s3: '每周桌面操控／后台长任务／语音次数',
      r1: '预估每周消耗',
      r2: '10 亿额度约可用',
      r3: '推荐方案',
      disclaimer: '以上为对照官方 Power（周 5 亿）与 Maximum（周 30 亿）额度设计的参考区间；实际消耗取决于上下文长度、图片附件及虚拟机时长。',
    },
    ja: {
      title: '🧮 10億トークン消費＆おすすめプラン計算機',
      sub: 'プリセット選択またはスライダー調整で、10億トークンの持ち具合と最適プラン（Free／Power／Maximum）を即試算できます。',
      presets: [['light', '☕ ライト利用'], ['builder', '✨ スペース制作'], ['heavy', '🚀 ヘビー制作'], ['power_agent', '⚡ PC操作多用']],
      s1: '1日のチャット・軽い相談回数',
      s2: '週あたりのスペース新規作成・大幅改修',
      s3: '週あたりの PC 操作・バックグラウンド・音声実行',
      r1: '週あたりの消費目安',
      r2: '10億トークンの目安',
      r3: 'おすすめプラン',
      disclaimer: '公式の Power（週5億）・Maximum（週30億）を基準にした計画目安です。実際の消費量は会話の長さ・画像添付・VM 稼働時間によって変動します。',
    },
  }[localeCode] || {};

  return `<section class="build-box section-block" data-token-calc data-locale="${esc(localeCode)}" aria-label="${esc(c.title)}">
    <div class="build-box-head">
      <h2 style="margin:0;font-size:20px;">${esc(c.title)}</h2>
    </div>
    <p class="prompt-note" style="margin-bottom:14px;">${esc(c.sub)}</p>
    <div class="builder-chips" style="margin-bottom:18px;">
      ${c.presets.map(([k, lbl], idx) => `<button type="button" class="builder-chip${idx === 1 ? ' is-active' : ''}" data-tc-preset="${esc(k)}">${esc(lbl)}</button>`).join('')}
    </div>
    <div class="token-calc-sliders">
      <label class="tc-slider-row">
        <span>${esc(c.s1)}: <strong data-tc-chat-val>20</strong></span>
        <input type="range" min="0" max="80" step="5" value="20" data-tc-chat>
      </label>
      <label class="tc-slider-row">
        <span>${esc(c.s2)}: <strong data-tc-build-val>5</strong></span>
        <input type="range" min="0" max="20" step="1" value="5" data-tc-build>
      </label>
      <label class="tc-slider-row">
        <span>${esc(c.s3)}: <strong data-tc-agent-val>2</strong></span>
        <input type="range" min="0" max="25" step="1" value="2" data-tc-agent>
      </label>
    </div>
    <div class="token-calc-results">
      <div class="tc-stat"><span>${esc(c.r1)}</span><strong data-tc-weekly>—</strong></div>
      <div class="tc-stat"><span>${esc(c.r2)}</span><strong data-tc-duration>—</strong></div>
      <div class="tc-stat"><span>${esc(c.r3)}</span><strong data-tc-plan>—</strong></div>
    </div>
    <p class="note-callout" data-tc-note style="margin-top:14px;"></p>
    <p style="margin:10px 0 0;font-size:12px;color:var(--ink-muted);">${esc(c.disclaimer)}</p>
    <script src="/assets/token-calc.js" defer></script>
  </section>`;
}

function buildCollectionPage(localeCode, col, availableImages) {
  const t = LOCALES[localeCode];
  const tr = col.i18n[localeCode] || col.i18n.en;
  const subpath = `/best/${col.slug}/`;
  const spaceMap = new Map(SPACES.map(s => [s.slug, s]));
  const items = col.spaceSlugs.map(slug => spaceMap.get(slug)).filter(Boolean);
  const cardsHtml = items.map(s => renderPinCard(s, localeCode, availableImages)).join('\n');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.detail.home, item: absUrl(localeCode, '/') },
        { '@type': 'ListItem', position: 2, name: tr.shortTitle, item: absUrl(localeCode, subpath) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: tr.seoTitle,
      description: tr.seoDesc,
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: (item.i18n[localeCode] || item.i18n.en).title,
        url: absUrl(localeCode, `/space/${item.slug}/`),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tr.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  const bodyHtml = `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a>
          <span aria-hidden="true">/</span>
          <a href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.nav.guides)}</a>
          <span aria-hidden="true">/</span>
          <span>${esc(tr.shortTitle)}</span>
        </nav>
        <h1>${esc(col.emoji)} ${esc(tr.title)}</h1>
        <p>${esc(tr.intro)}</p>
      </div>
    </section>

    <div class="container" style="padding:28px 20px 72px;">
      <section class="info-card">
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr>${tr.tableCols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
            <tbody>
              ${tr.tableRows.map(row => `<tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
      ${col.slug === 'muse-pricing-1b-tokens' ? renderTokenCalcWidget(localeCode) : ''}
      ${tr.starterPrompt ? `<section class="build-box section-block" aria-labelledby="guide-prompt-heading">
        <div class="build-box-head">
          <h2 id="guide-prompt-heading">✨ ${esc({ en: '1-Click Copy Universal Starter Prompt', 'zh-tw': '一鍵複製萬能起始指令', 'zh-cn': '一键复制万能起始指令', ja: 'コピペOK・万能スタータープロンプト' }[localeCode])}</h2>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <a class="btn btn-secondary btn-sm" href="${esc(localeUrl(localeCode, `/builder/?goal=${col.builderGoal || 'room'}`))}" data-track-event="builder_from_space" data-track-slug="${esc(col.slug)}">🪄 ${esc({ en: 'Customize in Builder', 'zh-tw': '用指令產生器改寫', 'zh-cn': '用指令生成器改写', ja: 'ジェネレーターで調整' }[localeCode])}</a>
            <button type="button" class="btn btn-primary btn-sm" data-copy-target="#guide-starter-prompt" data-track-slug="${esc(col.slug)}">${esc(t.detail.copyPrompt)}</button>
          </div>
        </div>
        <pre class="prompt-block" id="guide-starter-prompt">${esc(tr.starterPrompt)}</pre>
        ${tr.howToSteps && tr.howToSteps.length ? `<div style="margin-top:16px">
          <div class="spec-label">${esc({ en: '3-Step Quick Blueprint', 'zh-tw': '3 步驟快速做法', 'zh-cn': '3 步快速做法', ja: '3ステップ作り方ガイド' }[localeCode])}</div>
          <ol class="steps-list">
            ${tr.howToSteps.map(st => `<li>${esc(st)}</li>`).join('')}
          </ol>
        </div>` : ''}
      </section>` : ''}

      <section class="section-block">
        <div class="masonry" data-masonry-grid data-initial-cat="all">
          ${cardsHtml}
        </div>
      </section>

      <section class="info-card section-block">
        <h2>${esc(tr.remixHeading)}</h2>
        <div class="remix-grid">
          ${tr.remixes.map(r => `<div class="remix-card"><strong>✦ ${esc(r)}</strong></div>`).join('')}
        </div>
      </section>

      ${col.relatedGuides && col.relatedGuides.length ? `<section class="section-block">
        <div class="section-heading">
          <h2>${esc(t.collectionsHeading)}</h2>
          <a href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.nav.guides)} →</a>
        </div>
        <div class="hub-strip" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));">
          ${col.relatedGuides.map(slug => COLLECTIONS.find(c => c.slug === slug)).filter(Boolean).map(rc => {
            const rtr = rc.i18n[localeCode] || rc.i18n.en;
            return `<a class="hub-mini" href="${esc(localeUrl(localeCode, `/best/${rc.slug}/`))}">
              <span class="hub-mini-top"><span>${esc(rc.emoji)} ${esc(t.nav.guides)}</span><span style="color:${esc(rc.accent)}">Read →</span></span>
              <strong>${esc(rtr.shortTitle)}</strong>
              <span class="hub-desc">${esc(rtr.seoDesc)}</span>
            </a>`;
          }).join('\n          ')}
        </div>
      </section>` : ''}

      <section class="section-block" style="max-width:900px;">
        <h2 style="font-family:var(--font-display);font-size:26px;margin:0 0 12px">${esc(t.guides.faqTitle)}</h2>
        <div class="faq-list">
          ${tr.faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </section>
    </div>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: `${tr.seoTitle} — ${SITE.name}`,
    description: tr.seoDesc,
    activeNav: 'guides',
    jsonLd,
    bodyHtml,
  });
}

function renderHubsStrip(localeCode) {
  const t = LOCALES[localeCode];
  const cards = HUBS.map(hub => {
    const tr = hub.i18n[localeCode] || hub.i18n.en;
    return `<a class="hub-mini" href="${esc(hub.sourceUrl)}" target="_blank" rel="noopener noreferrer">
      <span class="hub-mini-top">
        <span>${esc(hub.platform)}</span>
        <span style="color:${esc(hub.accent)}">${esc(hub.signalText)}</span>
      </span>
      <strong>${esc(tr.title)}</strong>
      <span class="hub-desc">${esc(tr.hook)}</span>
    </a>`;
  }).join('\n      ');

  return `<section class="section-block" aria-labelledby="hubs-heading">
    <div class="section-heading">
      <div>
        <h2 id="hubs-heading">${esc(t.hubsHeading)}</h2>
      </div>
      <a href="${esc(localeUrl(localeCode, '/skills/'))}">${esc(t.nav.skills)} →</a>
    </div>
    <div class="hub-strip">
      ${cards}
    </div>
  </section>`;
}

function buildHomePage(localeCode, availableImages) {
  const t = LOCALES[localeCode];
  const cardsHtml = SPACES.map(item => renderPinCard(item, localeCode, availableImages)).join('\n');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: absUrl(localeCode, '/'),
      description: t.siteDesc,
      inLanguage: t.htmlLang,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${absUrl(localeCode, '/')}?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.siteTitle,
      url: absUrl(localeCode, '/'),
      description: t.siteDesc,
      numberOfItems: SPACES.length + HUBS.length,
    },
  ];

  const bodyHtml = `
    <section class="hero">
      <div class="container hero-top">
        <span class="disclaimer-pill"><span class="disclaimer-dot" aria-hidden="true"></span>${esc(t.heroBadge)}</span>
        <h1>${t.heroTitle}</h1>
        <p class="hero-sub">${esc(t.heroSub)}</p>
        <div class="hero-row">
          <div class="hero-ctas">
            <a class="btn btn-primary" href="#gallery">${esc(t.heroCtaPrimary)}</a>
            <a class="btn btn-secondary" href="${esc(localeUrl(localeCode, '/builder/'))}">🪄 ${esc(t.nav.builder || 'Builder')}</a>
            <a class="btn btn-secondary" href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.heroCtaSecondary)}</a>
            <a class="btn btn-ghost" href="${esc(localeUrl(localeCode, '/submit/'))}">${esc(t.heroCtaSubmit)} →</a>
          </div>
          <div class="hero-stats" aria-label="Collection stats">
            <span><strong>${SPACES.length + HUBS.length}</strong> ${esc(t.statSpaces)}</span>
            <span><strong>4</strong> ${esc(t.statLangs)}</span>
            <span><strong>100%</strong> ${esc(t.statFree)}</span>
          </div>
        </div>
        <div class="hero-quick-links" aria-label="Quick shortcuts">
          <a class="pill pill-accent" href="/demos/bunny-vocab/" data-track-event="demo_click" data-track-slug="hero-quick-demo">▶ ${esc({ en: 'Try Live Demo (No Login)', 'zh-tw': '免登入即時試玩 Demo', 'zh-cn': '免登录在线试玩 Demo', ja: 'ログイン不要ライブデモ' }[localeCode])}</a>
          <a class="pill pill-iris" href="${esc(localeUrl(localeCode, '/best/muse-pricing-1b-tokens/'))}">💰 ${esc(t.collectionsNav?.pricing || '1B Token Calculator')}</a>
          <a class="pill pill-sage" href="${esc(localeUrl(localeCode, '/best/muse-windows-mac-chrome-guide/'))}">💻 ${esc(t.collectionsNav?.desktop || 'Windows / Mac / Chrome')}</a>
          <a class="pill" href="${esc(localeUrl(localeCode, '/best/muse-room-spaces/'))}">🛋️ ${esc(t.collectionsNav?.rooms || 'Muse Rooms')}</a>
        </div>
      </div>
    </section>

    ${renderFilterBar(localeCode, 'all', true)}

    <section id="gallery" class="gallery-section">
      <div class="container">
        <div class="masonry" data-masonry-grid data-initial-cat="all">
          ${cardsHtml}
        </div>
        <div class="empty-state" data-empty-state hidden>
          <div style="font-size:34px">🔎</div>
          <h3>${esc(t.card.noResultsTitle)}</h3>
          <p>${esc(t.card.noResultsDesc)}</p>
          <button type="button" class="btn btn-secondary" data-reset-filters>${esc(t.card.resetFilters)}</button>
        </div>
        ${renderCollectionsStrip(localeCode)}
        ${renderHubsStrip(localeCode)}
      </div>
    </section>
  `;

  return renderLayout({
    localeCode,
    subpath: '/',
    title: t.siteTitle,
    description: t.siteDesc,
    activeNav: 'home',
    jsonLd,
    bodyHtml,
  });
}

function buildCategoryPage(localeCode, catKey, availableImages) {
  const t = LOCALES[localeCode];
  const catInfo = t.categories[catKey];
  const subpath = `/${catKey}/`;
  const matching = SPACES.filter(s => s.categories.includes(catKey));
  const cardsHtml = matching.map(item => renderPinCard(item, localeCode, availableImages)).join('\n');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.detail.home, item: absUrl(localeCode, '/') },
        { '@type': 'ListItem', position: 2, name: catInfo.name, item: absUrl(localeCode, subpath) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${catInfo.seoTitle} | ${SITE.name}`,
      description: catInfo.seoDesc,
      url: absUrl(localeCode, subpath),
      numberOfItems: matching.length,
    },
  ];

  const activeNav = ['templates', 'prompts', 'skills'].includes(catKey) ? catKey : 'home';

  const bodyHtml = `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a>
          <span aria-hidden="true">/</span>
          <span>${esc(catInfo.name)}</span>
        </nav>
        <h1>${esc(catInfo.emoji)} ${esc(catInfo.seoTitle)}</h1>
        <p>${esc(catInfo.seoDesc)}</p>
      </div>
    </section>

    <section class="gallery-section">
      <div class="container">
        <div class="masonry" data-masonry-grid data-initial-cat="all">
          ${cardsHtml}
        </div>
        ${(() => {
          const catGuidesMap = {
            games: ['muse-hakoniwa-spaces', 'muse-room-spaces', 'muse-game-spaces', 'muse-safety-permissions-copyright'],
            companions: ['ai-companion-voice-spaces', 'muse-safety-permissions-copyright', 'muse-room-spaces', 'muse-pricing-1b-tokens'],
            fandom: ['muse-safety-permissions-copyright', 'korean-learning-spaces', 'muse-room-spaces'],
            pets: ['virtual-pet-habit-spaces', 'muse-hakoniwa-spaces', 'muse-room-spaces'],
            learning: ['muse-study-apps', 'korean-learning-spaces', 'muse-pricing-1b-tokens'],
            productivity: ['muse-productivity-spaces', 'muse-windows-mac-chrome-guide', 'muse-pricing-1b-tokens'],
            lifestyle: ['muse-room-spaces', 'muse-widget-home-screen', 'muse-space-examples'],
            prompts: ['muse-space-examples', 'muse-hakoniwa-spaces', 'muse-room-spaces', 'muse-widget-home-screen'],
            templates: ['muse-space-examples', 'muse-pricing-1b-tokens', 'muse-windows-mac-chrome-guide'],
            skills: ['ai-companion-voice-spaces', 'muse-windows-mac-chrome-guide', 'meta-muse-vs-personal-agents'],
          };
          const slugs = catGuidesMap[catKey] || [];
          const guides = slugs.map(s => COLLECTIONS.find(c => c.slug === s)).filter(Boolean);
          if (!guides.length) return '';
          return `<section class="section-block">
            <div class="section-heading">
              <h2>${esc(t.collectionsHeading)}</h2>
              <a href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.nav.guides)} →</a>
            </div>
            <div class="hub-strip" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));">
              ${guides.map(rc => {
                const rtr = rc.i18n[localeCode] || rc.i18n.en;
                return `<a class="hub-mini" href="${esc(localeUrl(localeCode, `/best/${rc.slug}/`))}">
                  <span class="hub-mini-top"><span>${esc(rc.emoji)} ${esc(t.nav.guides)}</span><span style="color:${esc(rc.accent)}">Read →</span></span>
                  <strong>${esc(rtr.shortTitle)}</strong>
                  <span class="hub-desc">${esc(rtr.seoDesc)}</span>
                </a>`;
              }).join('\n              ')}
            </div>
          </section>`;
        })()}
        ${catKey === 'skills' || catKey === 'prompts' || catKey === 'templates' ? renderHubsStrip(localeCode) : ''}
      </div>
    </section>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: `${catInfo.seoTitle} — ${SITE.name}`,
    description: catInfo.seoDesc,
    activeNav,
    jsonLd,
    bodyHtml,
  });
}

function renderThreadsEmbed(sourceUrl, localeCode) {
  if (!sourceUrl || !/^https:\/\/www\.threads\.com\/@[^/]+\/post\/[A-Za-z0-9_-]+/.test(sourceUrl)) {
    return '';
  }
  const cleanUrl = sourceUrl.split('?')[0];
  const postId = cleanUrl.split('/post/')[1].split('/')[0];
  const heading = {
    en: 'Original Threads Post (Live Embed)',
    'zh-tw': 'Threads 原貼文（官方內嵌）',
    'zh-cn': 'Threads 原帖（官方嵌入）',
    ja: 'Threads 元投稿（公式埋め込み）',
  }[localeCode] || 'Original Threads Post';
  const viewLabel = {
    en: 'View on Threads',
    'zh-tw': '在 Threads 查看',
    'zh-cn': '在 Threads 查看',
    ja: 'Threads で見る',
  }[localeCode] || 'View on Threads';

  return `<div class="info-card">
    <h2>${esc(heading)}</h2>
    <div style="background:#FFF;border-radius:18px;padding:6px;overflow:hidden;">
      <blockquote class="text-post-media" data-text-post-permalink="${esc(cleanUrl)}" data-text-post-version="0" id="ig-tp-${esc(postId)}" style="background:#FFF;border-width:1px;border-style:solid;border-color:#00000026;border-radius:16px;max-width:650px;margin:0 auto;min-width:260px;padding:0;width:100%;">
        <a href="${esc(cleanUrl)}" target="_blank" rel="noopener noreferrer" style="background:#FFFFFF;display:block;padding:28px 20px;text-align:center;text-decoration:none;color:#000;font-weight:600;font-size:15px;">${esc(viewLabel)} ↗</a>
      </blockquote>
      <script async src="https://www.threads.com/embed.js"></script>
    </div>
  </div>`;
}

function inferBuilderGoal(item) {
  const tags = new Set(item.tags || []);
  const cats = new Set(item.categories || []);
  if (tags.has('trpg') || tags.has('roleplay')) return 'trpg';
  if (tags.has('travel') || item.slug.includes('travel')) return 'travel';
  if (tags.has('3d-room') || tags.has('room') || item.slug.includes('room')) return 'room';
  if (tags.has('hakoniwa') || tags.has('sandbox') || item.slug.includes('island')) return 'hakoniwa';
  if (cats.has('learning')) return 'study';
  if (cats.has('pets')) return 'pet';
  if (cats.has('companions') || cats.has('fandom')) return 'companion';
  if (cats.has('productivity')) return 'dashboard';
  if (cats.has('games')) return 'hakoniwa';
  return 'room';
}

function buildDetailPage(localeCode, item, availableImages) {
  const t = LOCALES[localeCode];
  const tr = item.i18n[localeCode] || item.i18n.en;
  const subpath = `/space/${item.slug}/`;
  const primaryCat = item.categories[0] || 'lifestyle';
  const catInfo = t.categories[primaryCat] || t.categories.all;
  const hasRaster = item.image && availableImages.has(item.image.replace('/assets/spaces/', ''));

  const statusText = item.verification === 'oss'
    ? t.detail.statusOss
    : item.verification === 'official'
      ? t.detail.statusOfficial
      : item.verification === 'original'
        ? (t.detail.statusOriginal || 'Spaces for Muse Original')
        : item.verification === 'thread'
          ? t.detail.statusThread
          : t.detail.statusPublic;

  const related = SPACES
    .filter(s => s.slug !== item.slug)
    .map(s => ({ s, score: s.categories.filter(c => item.categories.includes(c)).length + (s.trending ? 0.5 : 0) }))
    .sort((a, b) => b.score - a.score || a.s.order - b.s.order)
    .slice(0, 4)
    .map(x => renderPinCard(x.s, localeCode, availableImages))
    .join('\n');

  const coverHtml = hasRaster
    ? `<img src="${esc(item.image)}" alt="${esc(tr.title)}" width="${item.imgWidth || 720}" height="${item.imgHeight || 720}">`
    : `<div class="pin-media-art" style="aspect-ratio:4/3;background:linear-gradient(145deg,color-mix(in srgb,${item.accent || '#E25437'} 20%,#FAF8F4),#FFF);padding:48px;">
         <span style="font-size:64px">${esc(catInfo.emoji)}</span>
         <span style="font-size:14px;font-weight:700;color:${esc(item.accent || '#E25437')}">${esc(item.platform)}</span>
       </div>`;

  const techHeaders = {
    en: ['Module', 'Tech', 'Runs On'],
    'zh-tw': ['模組', '技術', '執行位置'],
    'zh-cn': ['模块', '技术', '运行位置'],
    ja: ['モジュール', '技術', '実行場所'],
  }[localeCode] || ['Module', 'Tech', 'Runs On'];

  const techHtml = tr.techTable ? `
    <div class="info-card">
      <h2>${esc(t.detail.techHeading)}</h2>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>${esc(techHeaders[0])}</th><th>${esc(techHeaders[1])}</th><th>${esc(techHeaders[2])}</th></tr></thead>
          <tbody>
            ${tr.techTable.map(row => `<tr><td><strong>${esc(row[0])}</strong></td><td><code>${esc(row[1])}</code></td><td>${esc(row[2])}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>` : '';

  const remixHtml = tr.remixes && tr.remixes.length ? `
    <div class="info-card">
      <h2>${esc(t.detail.remixHeading)}</h2>
      <div class="remix-grid">
        ${tr.remixes.map(r => `<div class="remix-card"><strong>✦ ${esc(r)}</strong></div>`).join('')}
      </div>
    </div>` : '';

  const permsHtml = item.permissions && item.permissions.length ? `
    <div>
      <div class="spec-label">${esc(t.detail.permissions)}</div>
      <div class="checklist-row">
        ${item.permissions.map(p => `<span class="pill pill-sage">${esc(p)}</span>`).join('')}
      </div>
    </div>` : '';

  const spaceFaqs = SPACE_FAQS[item.slug]?.[localeCode] || null;
  const badgeMd = `[![Featured on Spaces for Muse](${SITE.domain}/badge.svg)](${absUrl(localeCode, subpath)})`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.detail.home, item: absUrl(localeCode, '/') },
        { '@type': 'ListItem', position: 2, name: catInfo.name, item: absUrl(localeCode, `/${primaryCat}/`) },
        { '@type': 'ListItem', position: 3, name: tr.title, item: absUrl(localeCode, subpath) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: tr.title,
      description: tr.summary,
      url: absUrl(localeCode, subpath),
      image: hasRaster && !item.image.endsWith('.svg') ? `${SITE.domain}${item.image}` : `${SITE.domain}/assets/og-cover.png`,
      author: { '@type': 'Person', name: item.creator },
      inLanguage: t.htmlLang,
      datePublished: item.date,
      keywords: (item.tags || []).join(', '),
      sameAs: item.sourceUrl,
    },
    ...(spaceFaqs ? [{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: spaceFaqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }] : []),
  ];

  const bodyHtml = `
    <div class="container detail-wrap">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a>
        <span aria-hidden="true">/</span>
        <a href="${esc(localeUrl(localeCode, `/${primaryCat}/`))}">${esc(catInfo.name)}</a>
        <span aria-hidden="true">/</span>
        <span>${esc(tr.title)}</span>
      </nav>

      <div class="detail-grid">
        <div class="detail-media-col">
          <div class="detail-cover">${coverHtml}</div>
          ${renderThreadsEmbed(item.sourceUrl, localeCode)}

          <div class="info-card">
            <div class="spec-grid">
              <div>
                <div class="spec-label">${esc(t.detail.creator)}</div>
                <div class="spec-value">${esc(item.creator)}</div>
              </div>
              <div>
                <div class="spec-label">${esc(t.detail.platform)}</div>
                <div class="spec-value"><a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.platform)} ↗</a></div>
              </div>
              <div>
                <div class="spec-label">${esc(t.detail.difficulty)}</div>
                <div class="spec-value">${esc(t.diffLabels[item.difficulty] || item.difficulty)}</div>
              </div>
              <div>
                <div class="spec-label">${esc(t.detail.artifactType)}</div>
                <div class="spec-value">${esc(t.typeLabels[item.type] || item.type)}</div>
              </div>
            </div>
            <div style="margin-top:14px">
              <div class="spec-label">${esc(t.detail.status)}</div>
              <div class="spec-value" style="font-weight:500;color:var(--ink-secondary)">${esc(statusText)}</div>
            </div>
            <div class="tag-list">
              ${(item.tags || []).map(tag => `<span class="tag-pill">#${esc(tag)}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="detail-content-col">
          <div class="detail-badges">
            <span class="pill pill-accent">${esc(t.typeLabels[item.type] || item.type)}</span>
            <span class="pill pill-iris">${esc(catInfo.emoji)} ${esc(catInfo.name)}</span>
            ${item.signalText ? `<span class="pill">${esc(item.signalText)}</span>` : ''}
          </div>

          <h1 class="detail-title">${esc(tr.title)}</h1>
          <p class="detail-summary">${esc(tr.summary)}</p>

          <div class="detail-actions">
            ${item.demoUrl ? `<a class="btn btn-primary" href="${esc(item.demoUrl)}" data-track-event="demo_click" data-track-slug="${esc(item.slug)}"${/^https?:/.test(item.demoUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}>▶ ${esc(t.detail.tryDemo || 'Try Live Demo')}</a>` : ''}
            <button type="button" class="btn ${item.demoUrl ? 'btn-secondary' : 'btn-primary'}" data-save-slug="${esc(item.slug)}" data-label-save="${esc(t.card.save)}" data-label-saved="${esc(t.card.saved)}">
              ♥ <span data-save-label>${esc(t.card.save)}</span>
            </button>
            <a class="btn btn-secondary" href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" data-track-event="source_click" data-track-slug="${esc(item.slug)}">${esc(t.detail.openSource)} ↗</a>
            ${item.repoUrl ? `<a class="btn btn-secondary" href="${esc(item.repoUrl)}" target="_blank" rel="noopener noreferrer" data-track-event="source_click" data-track-slug="${esc(item.slug)}">${esc(t.detail.openRepo)} ↗</a>` : ''}
            <button type="button" class="btn btn-ghost" data-share-url="${esc(absUrl(localeCode, subpath))}">${esc(t.detail.share)}</button>
          </div>

          <section class="build-box" aria-labelledby="build-heading">
            <div class="build-box-head">
              <h2 id="build-heading">✨ ${esc(t.detail.buildTitle)}</h2>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <a class="btn btn-secondary btn-sm" href="${esc(localeUrl(localeCode, `/builder/?goal=${inferBuilderGoal(item)}`))}" data-track-event="builder_from_space" data-track-slug="${esc(item.slug)}">🪄 ${esc({ en: 'Customize in Builder', 'zh-tw': '用指令產生器改寫', 'zh-cn': '用指令生成器改写', ja: 'ジェネレーターで調整' }[localeCode] || 'Customize in Builder')}</a>
                <button type="button" class="btn btn-primary btn-sm" data-copy-target="#starter-prompt">${esc(t.detail.copyPrompt)}</button>
              </div>
            </div>
            <p class="prompt-note">${esc(item.promptMode === 'source' ? t.detail.promptNoteSource : t.detail.promptNoteInspired)}</p>
            <pre class="prompt-block" id="starter-prompt">${esc(tr.prompt)}</pre>
            ${permsHtml}
            <div style="margin-top:16px">
              <div class="spec-label">${esc(t.detail.stepsHeading)}</div>
              <ol class="steps-list">
                ${t.detail.steps.map(st => `<li>${esc(st)}</li>`).join('')}
              </ol>
            </div>
          </section>

          ${tr.limits ? `<div class="note-callout"><strong>${esc(t.detail.limitsHeading)}:</strong> ${esc(tr.limits)}</div>` : ''}
          ${techHtml}
          ${remixHtml}
          ${(() => {
            const matchedCols = COLLECTIONS.filter(c => c.spaceSlugs.includes(item.slug));
            if (!matchedCols.length) return '';
            return `<div class="info-card">
              <h2>${esc(t.includedInHeading || 'Featured in these Guides')}</h2>
              <div class="checklist-row" style="margin-top:8px">
                ${matchedCols.map(c => `<a class="pill pill-iris" href="${esc(localeUrl(localeCode, `/best/${c.slug}/`))}">${esc(c.emoji)} ${esc((c.i18n[localeCode] || c.i18n.en).shortTitle)} →</a>`).join('')}
              </div>
            </div>`;
          })()}
          ${spaceFaqs ? `<div class="info-card">
            <h2>${esc(t.guides.faqTitle)}</h2>
            <div class="faq-list" style="margin-top:8px">
              ${spaceFaqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
            </div>
          </div>` : ''}
          <div class="info-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
              <h2 style="margin:0">${esc(t.badgeHeading)}</h2>
              <button type="button" class="btn btn-secondary btn-sm" data-copy-text="${esc(badgeMd)}">${esc(t.copyBadge)}</button>
            </div>
            <p style="margin:0 0 12px;font-size:13px;color:var(--ink-secondary)">${esc(t.badgeDesc)}</p>
            <img src="/badge.svg" alt="Featured on Spaces for Muse" width="236" height="36">
          </div>
        </div>
      </div>

      <section class="section-block">
        <div class="section-heading">
          <h2>${esc(t.detail.relatedHeading)}</h2>
          <a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.nav.home)} →</a>
        </div>
        <div class="masonry" style="column-count:auto;">
          <div class="prose-grid four-col">${related}</div>
        </div>
      </section>
    </div>
  `;

  const ogImg = hasRaster && !item.image.endsWith('.svg') ? item.image : '/assets/og-cover.png';
  return renderLayout({
    localeCode,
    subpath,
    title: `${tr.title} — ${SITE.name}`,
    description: tr.hook,
    ogImage: ogImg,
    ogType: 'article',
    activeNav: item.type === 'skill' ? 'skills' : item.type === 'template' ? 'templates' : item.type === 'prompt' ? 'prompts' : 'home',
    jsonLd,
    bodyHtml,
  });
}

function buildGuidesPage(localeCode) {
  const t = LOCALES[localeCode];
  const g = t.guides;
  const subpath = '/guides/';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  const guideTable = {
    en: {
      cols: ['Concept', 'What you get', 'Best for'],
      rows: [
        ['Prompt', 'A text instruction to create a Space', 'Fastest way to customize tone, layout, and goals'],
        ['Skill', 'Reusable capability & build instructions', 'Complex builds like muse-talk voice-call companions'],
        ['Template', 'Reusable layout / HTML blueprint', 'Predictable UI structure you can adapt quickly'],
        ['Space', 'The final interactive mini-app', 'What you actually open, tap, play with, and share'],
      ],
    },
    'zh-tw': {
      cols: ['概念', '使用者獲得什麼', '最適合場景'],
      rows: [
        ['Prompt', '一段建立應用的自然語言指令', '最快速客製語氣、視覺與學習目標'],
        ['Skill', '一套可複用的能力與操作說明', '像 muse-talk 語音伴侶等進階互動'],
        ['Template', '可套用的應用版型／單檔 HTML', '快速獲得穩定結構再微調內容'],
        ['Space', '最終實際可互動的小應用', '真正打開、點擊、體驗與分享的作品'],
      ],
    },
    'zh-cn': {
      cols: ['概念', '用户获得什么', '最适合场景'],
      rows: [
        ['Prompt', '一段创建应用的自然语言指令', '最快定制语气、视觉与学习目标'],
        ['Skill', '一套可复用的能力与操作说明', '如 muse-talk 语音伴侣等进阶互动'],
        ['Template', '可复用的应用版型／单文件 HTML', '快速获得稳定结构再微调内容'],
        ['Space', '最终实际可交互的小应用', '真正打开、点击、体验与分享的作品'],
      ],
    },
    ja: {
      cols: ['概念', '得られるもの', '向いている用途'],
      rows: [
        ['Prompt', 'スペースを作る指示文', 'トーンやデザインを手早く調整したいとき'],
        ['Skill', '再利用可能な手順と能力セット', 'muse-talk のような高度な音声アプリ'],
        ['Template', '再利用できる構成・HTML 雛形', '安定した UI をベースに編集したいとき'],
        ['Space', '実際に触って遊べる最終アプリ', '体験・共有する完成形そのもの'],
      ],
    },
  }[localeCode];

  const bodyHtml = `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumbs"><a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a><span>/</span><span>${esc(t.nav.guides)}</span></nav>
        <h1>${esc(g.title)}</h1>
        <p>${esc(g.sub)}</p>
      </div>
    </section>

    <div class="container" style="padding:32px 20px 72px;max-width:980px;">
      <section class="info-card">
        <h2>${esc(g.compareTitle)}</h2>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(guideTable.cols[0])}</th><th>${esc(guideTable.cols[1])}</th><th>${esc(guideTable.cols[2])}</th></tr></thead>
            <tbody>
              ${guideTable.rows.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section-block">
        <h2 style="font-family:var(--font-display);font-size:26px;margin:0 0 10px">${esc(g.sharingTitle)}</h2>
        <p style="color:var(--ink-secondary);margin:0 0 18px">${esc(g.sharingNote)} <a href="${esc(SITE.officialSpacesHelpUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:underline">Meta Help Center ↗</a></p>
        <div class="prose-grid two-col">
          <div class="concept-card">
            <span class="pill pill-iris">01</span>
            <h3>${esc(g.collabTitle)}</h3>
            <p>${esc(g.collabDesc)}</p>
          </div>
          <div class="concept-card">
            <span class="pill pill-sage">02</span>
            <h3>${esc(g.webTitle)}</h3>
            <p>${esc(g.webDesc)}</p>
          </div>
        </div>
      </section>

      <section class="section-block">
        <h2 style="font-family:var(--font-display);font-size:26px;margin:0 0 12px">${esc(g.faqTitle)}</h2>
        <div class="faq-list">
          ${g.faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </section>

      ${renderCollectionsStrip(localeCode)}
    </div>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: g.seoTitle,
    description: g.seoDesc,
    activeNav: 'guides',
    jsonLd,
    bodyHtml,
  });
}

function buildSubmitPage(localeCode) {
  const t = LOCALES[localeCode];
  const s = t.submit;
  const subpath = '/submit/';

  const catOptions = CATEGORY_PAGES.map(k => `<option value="${esc(k)}">${esc(t.categories[k].emoji)} ${esc(t.categories[k].name)}</option>`).join('');

  const bodyHtml = `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumbs"><a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a><span>/</span><span>${esc(t.nav.submit)}</span></nav>
        <h1>${esc(s.title)}</h1>
        <p>${esc(s.sub)}</p>
      </div>
    </section>

    <div class="container submit-layout">
      <form class="form-card form-grid" data-submit-form data-repo="${esc(SITE.githubRepo)}">
        <div class="field">
          <label for="f-title">${esc(s.fields.title)} *</label>
          <input id="f-title" name="title" type="text" required placeholder="e.g. Cozy Cat Pomodoro Desk">
        </div>
        <div class="form-grid two">
          <div class="field">
            <label for="f-url">${esc(s.fields.url)} *</label>
            <input id="f-url" name="url" type="url" required placeholder="https://www.threads.com/...">
          </div>
          <div class="field">
            <label for="f-creator">${esc(s.fields.creator)} *</label>
            <input id="f-creator" name="creator" type="text" required placeholder="@handle">
          </div>
        </div>
        <div class="form-grid two">
          <div class="field">
            <label for="f-cat">${esc(s.fields.category)}</label>
            <select id="f-cat" name="category">${catOptions}</select>
          </div>
          <div class="field">
            <label for="f-type">${esc(s.fields.type)}</label>
            <select id="f-type" name="type">
              <option value="space">${esc(t.typeLabels.space)}</option>
              <option value="prompt">${esc(t.typeLabels.prompt)}</option>
              <option value="skill">${esc(t.typeLabels.skill)}</option>
              <option value="template">${esc(t.typeLabels.template)}</option>
            </select>
          </div>
        </div>
        <div class="form-grid two">
          <div class="field">
            <label for="f-diff">${esc(s.fields.difficulty)}</label>
            <select id="f-diff" name="difficulty">
              <option value="easy">${esc(t.diffLabels.easy)}</option>
              <option value="medium">${esc(t.diffLabels.medium)}</option>
              <option value="advanced">${esc(t.diffLabels.advanced)}</option>
            </select>
          </div>
          <div class="field">
            <label for="f-lang">${esc(s.fields.language)}</label>
            <select id="f-lang" name="language">
              <option value="en">English</option>
              <option value="zh-tw">繁體中文</option>
              <option value="zh-cn">简体中文</option>
              <option value="ja">日本語</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="f-summary">${esc(s.fields.summary)} *</label>
          <textarea id="f-summary" name="summary" required placeholder="What does this Space do and why is it fun or useful?"></textarea>
        </div>
        <div class="field">
          <label for="f-prompt">${esc(s.fields.prompt)}</label>
          <textarea id="f-prompt" name="prompt" placeholder="Optional starter prompt for recreating it…"></textarea>
        </div>
        <div class="field">
          <label for="f-perms">${esc(s.fields.permissions)}</label>
          <input id="f-perms" name="permissions" type="text" placeholder="Photos, Microphone, Health data">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">${esc(s.sendApi)}</button>
          <a class="btn btn-secondary" data-gh-issue-link href="https://github.com/${esc(SITE.githubRepo)}/issues/new" target="_blank" rel="noopener noreferrer">${esc(s.openGithub)} ↗</a>
          <button type="button" class="btn btn-ghost" data-copy-target="[data-json-output]">${esc(s.copyJson)}</button>
        </div>
        <p class="field-hint">${esc(s.apiHint)}</p>
        <p class="note-callout" data-submit-status hidden></p>
      </form>

      <aside class="detail-media-col">
        <div class="info-card">
          <h3>${esc(s.livePreview)}</h3>
          <article class="pin-card" style="margin:0">
            <div class="pin-media" style="aspect-ratio:4/3;background:linear-gradient(135deg,#FCECE8,#EDEBF9);display:flex;align-items:center;justify-content:center;font-size:44px">
              <div class="pin-badge-row">
                <span class="artifact-badge" data-preview-type>SPACE</span>
              </div>
              ✦
            </div>
            <div class="pin-body">
              <h4 class="pin-title" data-preview-title>Untitled Muse Space</h4>
              <p class="pin-hook" data-preview-hook>Your Space description will appear here.</p>
              <div class="pin-meta">
                <span class="pin-creator"><span class="creator-dot" style="background:var(--accent)"></span><span data-preview-creator>@community</span></span>
                <span class="pin-signal">Preview</span>
              </div>
            </div>
          </article>
        </div>

        <div class="info-card">
          <h3>JSON Entry</h3>
          <pre class="json-preview" data-json-output></pre>
        </div>
      </aside>
    </div>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: s.seoTitle,
    description: s.seoDesc,
    activeNav: 'submit',
    bodyHtml,
  });
}

function buildFavoritesPage(localeCode, availableImages) {
  const t = LOCALES[localeCode];
  const f = t.favorites;
  const subpath = '/favorites/';
  const cardsHtml = SPACES.map(item => renderPinCard(item, localeCode, availableImages)).join('\n');

  const bodyHtml = `
    <section class="page-banner">
      <div class="container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px">
        <div>
          <nav class="breadcrumbs"><a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a><span>/</span><span>${esc(t.nav.favorites)}</span></nav>
          <h1>${esc(f.title)} (<span data-fav-page-count>0</span>)</h1>
          <p>${esc(f.sub)}</p>
        </div>
        <div class="hero-ctas">
          <button type="button" class="btn btn-secondary btn-sm" data-export-favs>${esc(f.exportBtn)}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-clear-favs>${esc(f.clearBtn)}</button>
        </div>
      </div>
    </section>

    <section class="gallery-section">
      <div class="container">
        <div class="masonry" data-masonry-grid data-favorites-grid>
          ${cardsHtml}
        </div>
        <div class="empty-state" data-fav-empty hidden>
          <div style="font-size:36px">🤍</div>
          <h3>${esc(f.emptyTitle)}</h3>
          <p>${esc(f.emptyDesc)}</p>
          <a class="btn btn-primary" href="${esc(localeUrl(localeCode, '/'))}">${esc(f.emptyCta)}</a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: f.seoTitle,
    description: f.seoDesc,
    noindex: true,
    bodyHtml,
  });
}

function buildAboutPage(localeCode) {
  const t = LOCALES[localeCode];
  const a = t.about;
  const subpath = '/about/';
  const headings = {
    en: {
      disc: 'Unofficial Disclaimer',
      attr: 'Attribution & Takedowns',
      attrBody: 'Every curated card links directly to the original public post or repository. Prompts marked as “community-inspired starter prompts” are newly written starting points to help users recreate a similar aesthetic — not verbatim copies of private instructions. If you are a creator and want a card updated or removed, please open an issue via',
      priv: 'Privacy',
    },
    'zh-tw': {
      disc: '非官方免責聲明',
      attr: '來源標註與下架說明',
      attrBody: '每張精選卡片皆直接連回原始公開貼文或專案倉庫。標註為「社群靈感起始指令」的內容，皆為方便使用者復刻類似風格而重新撰寫的起點，並非複製原作者私人指令。若你是創作者並希望修改或移除內容，請透過以下頁面提出：',
      priv: '隱私保護',
    },
    'zh-cn': {
      disc: '非官方免责声明',
      attr: '来源标注与下架说明',
      attrBody: '每张精选卡片都直接链回原始公开帖子或项目仓库。标注为“社区灵感起始指令”的内容，是为方便用户复刻类似风格而新撰写的起点，并非复制原作者私人指令。如果你是创作者并希望修改或移除内容，请通过以下页面联系：',
      priv: '隐私保护',
    },
    ja: {
      disc: '非公式免責事項',
      attr: 'クレジット表記・削除依頼',
      attrBody: 'すべてのカードは元の公開投稿またはリポジトリへ直接リンクしています。「スタータープロンプト」と記載された文面は再現のための参考案であり、非公開の原文の転載ではありません。作者の方で修正・削除をご希望の場合は以下よりご連絡ください：',
      priv: 'プライバシー',
    },
  }[localeCode];

  const bodyHtml = `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumbs"><a href="${esc(localeUrl(localeCode, '/'))}">${esc(t.detail.home)}</a><span>/</span><span>${esc(t.nav.about)}</span></nav>
        <h1>${esc(a.title)}</h1>
        <p>${esc(a.sub)}</p>
      </div>
    </section>
    <div class="container" style="padding:32px 20px 72px;max-width:860px;display:flex;flex-direction:column;gap:20px;">
      <div class="info-card">
        <h2>${esc(headings.disc)}</h2>
        <p style="margin:0;color:var(--ink-secondary)">${esc(t.footer.disclaimer)}</p>
      </div>
      <div class="info-card">
        <h2>${esc(headings.attr)}</h2>
        <p style="margin:0;color:var(--ink-secondary)">${esc(headings.attrBody)} <a href="${esc(localeUrl(localeCode, '/submit/'))}" style="color:var(--accent);text-decoration:underline">${esc(t.nav.submit)}</a></p>
      </div>
      <div class="info-card">
        <h2>${esc(headings.priv)}</h2>
        <p style="margin:0;color:var(--ink-secondary)">${esc(t.footer.privacy)}</p>
      </div>
    </div>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: a.seoTitle,
    description: a.seoDesc,
    bodyHtml,
  });
}

function buildNotFoundPage() {
  const t = LOCALES.en;
  return renderLayout({
    localeCode: 'en',
    subpath: '/',
    title: `404 — ${SITE.name}`,
    description: t.notFound.desc,
    noindex: true,
    bodyHtml: `
      <div class="container" style="padding:72px 20px;">
        <div class="empty-state">
          <div style="font-size:42px;font-family:var(--font-display)">404</div>
          <h3>${esc(t.notFound.title)}</h3>
          <p>${esc(t.notFound.desc)}</p>
          <a class="btn btn-primary" href="/">${esc(t.notFound.cta)}</a>
        </div>
      </div>
    `,
  });
}

function buildSitemap() {
  const subpaths = [
    '/',
    ...CATEGORY_PAGES.map(k => `/${k}/`),
    ...COLLECTIONS.map(c => `/best/${c.slug}/`),
    '/builder/',
    '/guides/',
    '/submit/',
    '/about/',
    ...SPACES.map(s => `/space/${s.slug}/`),
  ];

  const entries = [];
  for (const sub of subpaths) {
    const priority = sub === '/' ? '1.0' : sub === '/builder/' ? '0.9' : sub.startsWith('/space/') ? '0.8' : '0.7';
    for (const code of LOCALE_ORDER) {
      const loc = absUrl(code, sub);
      const alternates = LOCALE_ORDER.map(alt =>
        `    <xhtml:link rel="alternate" hreflang="${LOCALES[alt].hreflang}" href="${esc(absUrl(alt, sub))}"/>`
      ).join('\n');
      entries.push(`  <url>
    <loc>${esc(loc)}</loc>
    <lastmod>${SITE.updatedAt}</lastmod>
    <priority>${priority}</priority>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(absUrl('en', sub))}"/>
  </url>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

function buildRss() {
  const items = [...SPACES].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 20).map(s => {
    const url = absUrl('en', `/space/${s.slug}/`);
    return `    <item>
      <title>${esc(s.i18n.en.title)}</title>
      <link>${esc(url)}</link>
      <guid>${esc(url)}</guid>
      <pubDate>${new Date(`${s.date || SITE.updatedAt}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(s.i18n.en.hook)}</description>
    </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.name)}</title>
    <link>${esc(SITE.domain)}/</link>
    <description>${esc(LOCALES.en.siteDesc)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
}

function buildLlmsTxt() {
  const guideLines = COLLECTIONS.map(c => `- [${c.i18n.en.shortTitle}](${absUrl('en', `/best/${c.slug}/`)}): ${c.i18n.en.seoDesc}`).join('\n');
  const demoLines = SPACES.filter(s => s.demoUrl).map(s => `- [${s.i18n.en.title}](${absUrl('en', `/space/${s.slug}/`)}) — Demo: ${s.demoUrl.startsWith('http') ? s.demoUrl : `${SITE.domain}${s.demoUrl}`}`).join('\n');
  const hubLines = HUBS.map(h => `- [${h.i18n.en.title}](${h.sourceUrl}) (${h.platform}${h.signalText ? `, ${h.signalText}` : ''}): ${h.i18n.en.hook}`).join('\n');
  const allSpaceLines = SPACES.map(s => `- [${s.i18n.en.title}](${absUrl('en', `/space/${s.slug}/`)}) (${s.type}, by ${s.creator}): ${s.i18n.en.hook}`).join('\n');

  return `# ${SITE.name}

> Unofficial multilingual community gallery and replicable prompt/template/Skill directory for Meta Muse Spaces. Not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc.

- Website: ${SITE.domain}/
- Extended Multilingual Index: ${SITE.domain}/llms-full.txt
- Editions: English (\`/\`), Traditional Chinese (\`/zh-tw/\`), Simplified Chinese (\`/zh-cn/\`), Japanese (\`/ja/\`)
- Catalog size: ${SPACES.length} curated Spaces/Skills/Templates + ${HUBS.length} community hubs + ${COLLECTIONS.length} editorial comparison guides + 4-locale interactive Prompt Builder
- Updated: ${SITE.updatedAt}
- Sitemap: ${SITE.domain}/sitemap.xml
- RSS: ${SITE.domain}/rss.xml

## Core Sections
- [Explore All Spaces](${SITE.domain}/)
- [Interactive Muse Space Prompt Builder](${SITE.domain}/builder/) ([ZH-TW](${SITE.domain}/zh-tw/builder/) · [ZH-CN](${SITE.domain}/zh-cn/builder/) · [JA](${SITE.domain}/ja/builder/))
- [Muse Spaces Starter Guide (Prompt vs Skill vs Template vs Space)](${SITE.domain}/guides/)
- [Templates](${SITE.domain}/templates/)
- [Prompts](${SITE.domain}/prompts/)
- [Skills](${SITE.domain}/skills/)
- [Games](${SITE.domain}/games/)
- [Companions](${SITE.domain}/companions/)
- [Learning](${SITE.domain}/learning/)
- [Pets](${SITE.domain}/pets/)
- [Lifestyle](${SITE.domain}/lifestyle/)
- [Productivity](${SITE.domain}/productivity/)

## Curated Guides & Comparisons (${COLLECTIONS.length} Guides, all in EN / ZH-TW / ZH-CN / JA)
${guideLines}

## Live Playable Demos
${demoLines}

## Community Hubs & Mega-Threads (${HUBS.length})
${hubLines}

## Complete Curated Spaces Directory (${SPACES.length})
${allSpaceLines}

## Attribution & Usage
Every entry links back to its original public Threads, GitHub, note.com, Qiita, or Reddit source. Community-inspired starter prompts are labeled transparently to distinguish them from verbatim open-source prompts.
`;
}

function buildLlmsFullTxt() {
  const guidesDetail = COLLECTIONS.map(c => {
    const en = c.i18n.en;
    const tw = c.i18n['zh-tw'];
    const cn = c.i18n['zh-cn'];
    const ja = c.i18n.ja;
    const faqPreview = (en.faqs || []).slice(0, 2).map(f => `  - Q: ${f.q}\n    A: ${f.a}`).join('\n');
    return `### ${en.title}
- EN: ${absUrl('en', `/best/${c.slug}/`)}
- ZH-TW (${tw.shortTitle}): ${absUrl('zh-tw', `/best/${c.slug}/`)}
- ZH-CN (${cn.shortTitle}): ${absUrl('zh-cn', `/best/${c.slug}/`)}
- JA (${ja.shortTitle}): ${absUrl('ja', `/best/${c.slug}/`)}
- Summary: ${en.seoDesc}
- Included Spaces (${c.spaceSlugs.length}): ${c.spaceSlugs.join(', ')}
${faqPreview ? `- Key Q&A:\n${faqPreview}` : ''}`;
  }).join('\n\n');

  const spacesDetail = SPACES.map(s => {
    const en = s.i18n.en;
    const tw = s.i18n['zh-tw'] || en;
    const cn = s.i18n['zh-cn'] || en;
    const ja = s.i18n.ja || en;
    return `- **${en.title}** | ZH-TW: ${tw.title} | ZH-CN: ${cn.title} | JA: ${ja.title}
  - URLs: ${absUrl('en', `/space/${s.slug}/`)} | ${absUrl('zh-tw', `/space/${s.slug}/`)} | ${absUrl('zh-cn', `/space/${s.slug}/`)} | ${absUrl('ja', `/space/${s.slug}/`)}
  - Meta: type=${s.type}, difficulty=${s.difficulty}, creator=${s.creator}, source=${s.sourceUrl}${s.demoUrl ? `, demo=${s.demoUrl.startsWith('http') ? s.demoUrl : `${SITE.domain}${s.demoUrl}`}` : ''}
  - Tags: ${(s.tags || []).join(', ')}
  - Hook: ${en.hook}`;
  }).join('\n');

  return `# ${SITE.name} — Extended Multilingual GEO Reference

> Unofficial multilingual community directory for Meta Muse Spaces, Prompts, Skills, Templates, and 2026 Personal AI Agent comparisons (Meta Muse vs Pickle, Instinct, OpenClaw, OpenAI Skydive, Manus). Not affiliated with Meta Platforms, Inc.

- Canonical Site: ${SITE.domain}/
- Compact Index: ${SITE.domain}/llms.txt
- Interactive Prompt Builder: ${SITE.domain}/builder/ (EN), ${SITE.domain}/zh-tw/builder/ (繁體中文), ${SITE.domain}/zh-cn/builder/ (简体中文), ${SITE.domain}/ja/builder/ (日本語)
- Last Updated: ${SITE.updatedAt}

## Editorial Guides & 2026 Agent Comparisons (${COLLECTIONS.length})

${guidesDetail}

## Full Multilingual Catalog of ${SPACES.length} Curated Muse Spaces

${spacesDetail}
`;
}

// ---------- Run Build ----------
const started = Date.now();
fs.rmSync(DIST, { recursive: true, force: true });
ensureDir(DIST);

copyDir(PUBLIC_DIR, DIST);
ensureDir(path.join(DIST, 'assets'));
fs.copyFileSync(path.join(ROOT, 'src', 'styles', 'main.css'), path.join(DIST, 'assets', 'main.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'scripts', 'app.js'), path.join(DIST, 'assets', 'app.js'));

const availableImages = getAvailableImages();
let pageCount = 0;

for (const code of LOCALE_ORDER) {
  const p = LOCALES[code].prefix;
  writePage(`${p}/`, buildHomePage(code, availableImages));
  pageCount++;

  for (const catKey of CATEGORY_PAGES) {
    writePage(`${p}/${catKey}/`, buildCategoryPage(code, catKey, availableImages));
    pageCount++;
  }

  for (const col of COLLECTIONS) {
    writePage(`${p}/best/${col.slug}/`, buildCollectionPage(code, col, availableImages));
    pageCount++;
  }

  for (const item of SPACES) {
    writePage(`${p}/space/${item.slug}/`, buildDetailPage(code, item, availableImages));
    pageCount++;
  }

  writePage(`${p}/builder/`, buildBuilderPage(code));
  writePage(`${p}/guides/`, buildGuidesPage(code));
  writePage(`${p}/submit/`, buildSubmitPage(code));
  writePage(`${p}/favorites/`, buildFavoritesPage(code, availableImages));
  writePage(`${p}/about/`, buildAboutPage(code));
  pageCount += 5;
}

writePage('404.html', buildNotFoundPage());
pageCount++;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), buildSitemap(), 'utf8');
fs.writeFileSync(path.join(DIST, 'rss.xml'), buildRss(), 'utf8');
fs.writeFileSync(path.join(DIST, 'llms.txt'), buildLlmsTxt(), 'utf8');
fs.writeFileSync(path.join(DIST, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');

console.log(`Built ${pageCount} HTML pages, ${availableImages.size} Space images, sitemap.xml, rss.xml, llms.txt, and llms-full.txt into dist/ in ${Date.now() - started}ms.`);
