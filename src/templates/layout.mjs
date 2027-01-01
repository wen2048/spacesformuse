// Shared HTML shell, header, footer, SEO meta tags, hreflang & JSON-LD
import { SITE, LOCALES, LOCALE_ORDER } from '../data/locales.mjs';

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function localeUrl(code, subpath = '/') {
  const prefix = LOCALES[code].prefix;
  const clean = subpath.startsWith('/') ? subpath : `/${subpath}`;
  if (clean === '/') return prefix ? `${prefix}/` : '/';
  return `${prefix}${clean}`;
}

export function absUrl(code, subpath = '/') {
  return `${SITE.domain}${localeUrl(code, subpath)}`;
}

export function renderLayout({
  localeCode,
  subpath = '/',
  title,
  description,
  ogImage = '/assets/og-cover.png',
  ogType = 'website',
  activeNav = 'home',
  jsonLd = [],
  noindex = false,
  bodyHtml,
}) {
  const t = LOCALES[localeCode];
  const canonical = absUrl(localeCode, subpath);
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE.domain}${ogImage}`;
  const homeUrl = localeUrl(localeCode, '/');

  const hreflangs = LOCALE_ORDER.map(code => {
    return `<link rel="alternate" hreflang="${LOCALES[code].hreflang}" href="${esc(absUrl(code, subpath))}">`;
  }).join('\n  ');
  const xDefault = `<link rel="alternate" hreflang="x-default" href="${esc(absUrl('en', subpath))}">`;

  const langOptions = LOCALE_ORDER.map(code => {
    const selected = code === localeCode ? ' selected' : '';
    return `<option value="${esc(localeUrl(code, subpath))}"${selected}>${esc(LOCALES[code].label)}</option>`;
  }).join('');

  const schemaScripts = jsonLd.map(obj => {
    const safeJson = JSON.stringify(obj).replace(/</g, '\\u003c');
    return `<script type="application/ld+json">${safeJson}</script>`;
  }).join('\n  ');

  const clientI18n = JSON.stringify(t.client).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${esc(t.htmlLang)}">
<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MF6S6LXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  <link rel="canonical" href="${esc(canonical)}">
  ${hreflangs}
  ${xDefault}

  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:locale" content="${esc(t.ogLocale)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(fullOgImage)}">
  ${ogImage === '/assets/og-cover.png' ? '<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">' : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(fullOgImage)}">

  <meta name="theme-color" content="#E25437">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="alternate" type="application/rss+xml" title="${esc(SITE.name)} RSS" href="/rss.xml">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="/assets/main.css">
  ${schemaScripts}
  <script>
    (function(){
      try {
        var s = localStorage.getItem('sfm_theme_v1');
        var d = (s === 'dark' || s === 'light') ? s : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', d);
      } catch (e) {}
    })();
    window.__SFM_I18N__ = ${clientI18n};
  </script>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${esc(homeUrl)}" aria-label="${esc(SITE.name)}">
        <img class="brand-mark" src="/favicon.svg" alt="" width="34" height="34">
        <span class="brand-name">Spaces <span>for Muse</span></span>
      </a>

      <div class="header-search" role="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line></svg>
        <input type="search" data-search-input data-home-url="${esc(homeUrl)}" placeholder="${esc(t.searchPlaceholder)}" aria-label="${esc(t.searchPlaceholder)}">
        <span class="search-kbd" aria-hidden="true">/</span>
      </div>

      <nav class="header-nav" aria-label="Primary">
        <a class="nav-link${activeNav === 'home' ? ' is-active' : ''}" href="${esc(homeUrl)}">${esc(t.nav.home)}</a>
        <a class="nav-link${activeNav === 'templates' ? ' is-active' : ''}" href="${esc(localeUrl(localeCode, '/templates/'))}">${esc(t.nav.templates)}</a>
        <a class="nav-link${activeNav === 'prompts' ? ' is-active' : ''}" href="${esc(localeUrl(localeCode, '/prompts/'))}">${esc(t.nav.prompts)}</a>
        <a class="nav-link${activeNav === 'skills' ? ' is-active' : ''}" href="${esc(localeUrl(localeCode, '/skills/'))}">${esc(t.nav.skills)}</a>
        <a class="nav-link${activeNav === 'builder' ? ' is-active' : ''}" href="${esc(localeUrl(localeCode, '/builder/'))}">🪄 ${esc(t.nav.builder || 'Builder')}</a>
        <a class="nav-link${activeNav === 'guides' ? ' is-active' : ''}" href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.nav.guides)}</a>
      </nav>

      <div class="header-actions">
        <a class="icon-btn" href="${esc(localeUrl(localeCode, '/favorites/'))}" aria-label="${esc(t.nav.favorites)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg>
          <span class="fav-count" data-fav-count>0</span>
        </a>
        <select class="lang-select" data-lang-switch aria-label="${esc(t.footer.langCol)}">
          ${langOptions}
        </select>
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle color theme" aria-pressed="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"></path></svg>
        </button>
        <a class="btn btn-primary btn-sm header-submit" href="${esc(localeUrl(localeCode, '/submit/'))}">+ ${esc(t.nav.submit)}</a>
      </div>
    </div>
  </header>

  <div class="mobile-search-bar">
    <div class="header-search" role="search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line></svg>
      <input type="search" data-search-input data-home-url="${esc(homeUrl)}" placeholder="${esc(t.searchPlaceholder)}" aria-label="${esc(t.searchPlaceholder)}">
    </div>
  </div>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="${esc(homeUrl)}">
            <img class="brand-mark" src="/favicon.svg" alt="" width="30" height="30">
            <span class="brand-name">Spaces <span>for Muse</span></span>
          </a>
          <p>${esc(t.footer.tagline)}</p>
        </div>
        <div class="footer-col">
          <h4>${esc(t.footer.exploreCol)}</h4>
          <ul>
            <li><a href="${esc(localeUrl(localeCode, '/companions/'))}">${esc(t.categories.companions.emoji)} ${esc(t.categories.companions.name)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/fandom/'))}">${esc(t.categories.fandom.emoji)} ${esc(t.categories.fandom.name)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/pets/'))}">${esc(t.categories.pets.emoji)} ${esc(t.categories.pets.name)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/learning/'))}">${esc(t.categories.learning.emoji)} ${esc(t.categories.learning.name)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/games/'))}">${esc(t.categories.games.emoji)} ${esc(t.categories.games.name)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/lifestyle/'))}">${esc(t.categories.lifestyle.emoji)} ${esc(t.categories.lifestyle.name)}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${esc(t.footer.resourceCol)}</h4>
          <ul>
            <li><a href="${esc(localeUrl(localeCode, '/templates/'))}">${esc(t.nav.templates)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/prompts/'))}">${esc(t.nav.prompts)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/skills/'))}">${esc(t.nav.skills)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/builder/'))}">🪄 ${esc(t.nav.builder || 'Builder')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/guides/'))}">${esc(t.nav.guides)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-pricing-1b-tokens/'))}">${esc(t.collectionsNav?.pricing || 'Pricing & 1B Tokens')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-windows-mac-chrome-guide/'))}">${esc(t.collectionsNav?.desktop || 'Windows / Mac / Chrome')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/meta-muse-vs-personal-agents/'))}">${esc(t.collectionsNav?.vsAgents || 'Muse vs Personal Agents')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/meta-muse-vs-pickle/'))}">${esc(t.collectionsNav?.vsPickle || 'Meta Muse vs Pickle')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/meta-muse-vs-instinct/'))}">${esc(t.collectionsNav?.vsInstinct || 'Meta Muse vs Instinct')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-safety-permissions-copyright/'))}">${esc(t.collectionsNav?.safety || 'Safety & Copyright')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-line-workflows/'))}">${esc(t.collectionsNav?.line || 'LINE Workflows')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-widget-home-screen/'))}">${esc(t.collectionsNav?.widget || 'Widgets & Home Screen')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-space-examples/'))}">${esc(t.collectionsNav?.examples || '12 Space Examples')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-side-chat-guide/'))}">${esc(t.collectionsNav?.sidechat || 'Side Chat & Avatar')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/shared-spaces-muse-network/'))}">${esc(t.collectionsNav?.shared || 'Shared Spaces & Muse Network')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-game-spaces/'))}">${esc(t.collectionsNav?.games || 'Muse Games')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-productivity-spaces/'))}">${esc(t.collectionsNav?.productivity || 'Productivity')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-study-apps/'))}">${esc(t.collectionsNav?.study || 'Study Apps')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/korean-learning-spaces/'))}">${esc(t.collectionsNav?.korean || 'Korean Study')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/ai-companion-voice-spaces/'))}">${esc(t.collectionsNav?.companions || 'Voice Companions')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/virtual-pet-habit-spaces/'))}">${esc(t.collectionsNav?.pets || 'Virtual Pets')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-hakoniwa-spaces/'))}">${esc(t.collectionsNav?.hakoniwa || 'Hakoniwa Sandbox')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/best/muse-room-spaces/'))}">${esc(t.collectionsNav?.rooms || 'Character Rooms')}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/submit/'))}">${esc(t.nav.submit)}</a></li>
            <li><a href="${esc(localeUrl(localeCode, '/about/'))}">${esc(t.nav.about)}</a></li>
            <li><a href="/sitemap.xml">Sitemap</a> · <a href="/rss.xml">RSS</a> · <a href="/llms.txt">llms.txt</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${esc(t.footer.langCol)}</h4>
          <ul>
            ${LOCALE_ORDER.map(c => `<li><a href="${esc(localeUrl(c, subpath))}" hreflang="${esc(LOCALES[c].hreflang)}">${esc(LOCALES[c].label)}</a></li>`).join('\n            ')}
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>${esc(t.footer.disclaimer)}</span>
        <span>${esc(t.footer.privacy)}</span>
      </div>
    </div>
  </footer>

  <script src="/assets/app.js" defer></script>
</body>
</html>`;
}
