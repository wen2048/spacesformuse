/* ==========================================================================
   Spaces for Muse — Client Interactivity (Vanilla ES6, zero dependencies)
   Search, filter, sort, Pinterest localStorage bookmarks, one-click copy,
   theme toggle, language switch, live submission preview & GitHub Issue flow.
   ========================================================================== */

(() => {
  const FAV_KEY = 'sfm_favorites_v1';
  const THEME_KEY = 'sfm_theme_v1';

  const I18N = window.__SFM_I18N__ || {
    copied: 'Copied to clipboard!',
    saved: 'Saved to your collection',
    unsaved: 'Removed from collection',
    copyFail: 'Copy failed — please select manually',
    showing: 'Showing',
    items: 'spaces',
    submitSuccess: 'Submitted! Thank you for sharing.',
    submitFallback: 'Direct API is not configured yet — use GitHub Issue or Copy JSON below.',
  };

  /* ---------- Analytics Helper (GA4 / GTM safe wrapper) ---------- */
  function track(eventName, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params || {});
      }
    } catch {}
  }

  /* ---------- Toast ---------- */
  let toastRoot = document.querySelector('.toast-container');
  if (!toastRoot) {
    toastRoot = document.createElement('div');
    toastRoot.className = 'toast-container';
    toastRoot.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastRoot);
  }

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastRoot.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));
    setTimeout(() => {
      el.classList.remove('is-visible');
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  /* ---------- Theme Toggle ---------- */
  const html = document.documentElement;
  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }
  applyTheme(getPreferredTheme());
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch {}
    });
  });

  /* ---------- Language Switcher ---------- */
  document.querySelectorAll('[data-lang-switch]').forEach(select => {
    select.addEventListener('change', (e) => {
      const target = e.target.value;
      if (target) window.location.href = target;
    });
  });

  /* ---------- Clipboard Copy ---------- */
  async function copyText(text, customMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(customMsg || I18N.copied);
    } catch {
      showToast(I18N.copyFail);
    }
  }

  document.addEventListener('click', (e) => {
    const trackEl = e.target.closest('[data-track-event]');
    if (trackEl) {
      track(trackEl.getAttribute('data-track-event'), {
        space_slug: trackEl.getAttribute('data-track-slug') || '',
        link_url: trackEl.getAttribute('href') || '',
      });
    }

    const copyBtn = e.target.closest('[data-copy-target]');
    if (copyBtn) {
      e.preventDefault();
      const sel = copyBtn.getAttribute('data-copy-target');
      const targetEl = document.querySelector(sel);
      if (targetEl) {
        copyText(targetEl.textContent.trim());
        track('copy_prompt', { space_slug: copyBtn.getAttribute('data-track-slug') || location.pathname });
      }
      return;
    }

    const copyTextBtn = e.target.closest('[data-copy-text]');
    if (copyTextBtn) {
      e.preventDefault();
      e.stopPropagation();
      const txt = copyTextBtn.getAttribute('data-copy-text');
      if (txt) {
        copyText(txt);
        track('copy_prompt', { space_slug: copyTextBtn.getAttribute('data-track-slug') || location.pathname });
      }
      return;
    }

    const shareBtn = e.target.closest('[data-share-url]');
    if (shareBtn) {
      e.preventDefault();
      const url = shareBtn.getAttribute('data-share-url') || window.location.href;
      track('share_space', { space_slug: location.pathname });
      if (navigator.share) {
        navigator.share({ title: document.title, url }).catch(() => copyText(url));
      } else {
        copyText(url);
      }
    }
  });

  /* ---------- Bookmarks / Favorites ---------- */
  function loadFavs() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveFavs(list) {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...new Set(list)]));
    } catch {}
  }

  function syncFavUI() {
    const favs = new Set(loadFavs());
    document.querySelectorAll('[data-fav-count]').forEach(el => {
      el.textContent = String(favs.size);
    });
    document.querySelectorAll('[data-save-slug]').forEach(btn => {
      const slug = btn.getAttribute('data-save-slug');
      const saved = favs.has(slug);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
      const label = btn.querySelector('[data-save-label]');
      if (label) {
        label.textContent = saved
          ? (btn.getAttribute('data-label-saved') || 'Saved')
          : (btn.getAttribute('data-label-save') || 'Save');
      }
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-save-slug]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const slug = btn.getAttribute('data-save-slug');
    if (!slug) return;
    const favs = loadFavs();
    const idx = favs.indexOf(slug);
    if (idx === -1) {
      favs.push(slug);
      showToast(I18N.saved);
      track('save_space', { space_slug: slug });
    } else {
      favs.splice(idx, 1);
      showToast(I18N.unsaved);
    }
    saveFavs(favs);
    syncFavUI();
    renderFavoritesPage();
  });

  syncFavUI();

  /* ---------- Search Shortcut `/` ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) {
      const visibleInput = Array.from(document.querySelectorAll('[data-search-input]'))
        .find(el => el.offsetParent !== null);
      if (visibleInput) {
        e.preventDefault();
        visibleInput.focus();
      }
    }
  });

  /* ---------- Masonry Filter / Search / Sort ---------- */
  const grid = document.querySelector('[data-masonry-grid]');
  if (grid && !grid.hasAttribute('data-favorites-grid')) {
    const cards = Array.from(grid.querySelectorAll('.pin-card'));
    const searchInputs = Array.from(document.querySelectorAll('[data-search-input]'));
    const catButtons = Array.from(document.querySelectorAll('[data-filter-cat]'));
    const typeButtons = Array.from(document.querySelectorAll('[data-filter-type]'));
    const sortSelect = document.querySelector('[data-sort-select]');
    const countEl = document.querySelector('[data-result-count]');
    const emptyEl = document.querySelector('[data-empty-state]');
    const resetBtn = document.querySelector('[data-reset-filters]');

    const state = {
      q: '',
      cat: grid.getAttribute('data-initial-cat') || 'all',
      type: 'all',
      sort: 'featured',
    };

    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) {
      state.q = params.get('q').trim();
      searchInputs.forEach(i => { i.value = state.q; });
    }
    if (params.get('cat')) state.cat = params.get('cat');
    if (params.get('type')) state.type = params.get('type');

    function applyFilters() {
      const needle = state.q.trim().toLowerCase();
      let visible = [];

      cards.forEach(card => {
        const cats = (card.getAttribute('data-cats') || '').split(',').map(s => s.trim());
        const type = card.getAttribute('data-type') || '';
        const text = (card.getAttribute('data-search') || '').toLowerCase();
        const isTrending = card.getAttribute('data-trending') === 'true';
        const isNew = card.getAttribute('data-new') === 'true';

        let matchCat = state.cat === 'all'
          || (state.cat === 'trending' && isTrending)
          || (state.cat === 'new' && isNew)
          || cats.includes(state.cat);
        let matchType = state.type === 'all' || type === state.type;
        let matchQ = !needle || text.includes(needle);

        const show = matchCat && matchType && matchQ;
        card.classList.toggle('is-hidden', !show);
        if (show) visible.push(card);
      });

      const sorter = (a, b) => {
        if (state.sort === 'popular') {
          return Number(b.getAttribute('data-signal') || 0) - Number(a.getAttribute('data-signal') || 0);
        }
        if (state.sort === 'newest') {
          return (b.getAttribute('data-date') || '').localeCompare(a.getAttribute('data-date') || '');
        }
        if (state.sort === 'easy') {
          const rank = { easy: 0, medium: 1, advanced: 2 };
          return (rank[a.getAttribute('data-difficulty')] ?? 9) - (rank[b.getAttribute('data-difficulty')] ?? 9);
        }
        return Number(a.getAttribute('data-order') || 0) - Number(b.getAttribute('data-order') || 0);
      };

      const sorted = [...cards].sort(sorter);
      const frag = document.createDocumentFragment();
      sorted.forEach(c => frag.appendChild(c));
      grid.appendChild(frag);

      catButtons.forEach(b => {
        b.classList.toggle('is-active', b.getAttribute('data-filter-cat') === state.cat);
      });
      typeButtons.forEach(b => {
        b.classList.toggle('is-active', b.getAttribute('data-filter-type') === state.type);
      });
      if (countEl) {
        countEl.textContent = `${I18N.showing} ${visible.length} ${I18N.items}`;
      }
      if (emptyEl) {
        emptyEl.hidden = visible.length > 0;
      }
    }

    searchInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        state.q = e.target.value;
        searchInputs.forEach(other => {
          if (other !== input) other.value = state.q;
        });
        applyFilters();
      });
    });

    catButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (btn.tagName === 'A' && !btn.hasAttribute('data-js-filter')) return;
        e.preventDefault();
        state.cat = btn.getAttribute('data-filter-cat') || 'all';
        applyFilters();
      });
    });

    typeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        state.type = btn.getAttribute('data-filter-type') || 'all';
        applyFilters();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.q = '';
        state.cat = 'all';
        state.type = 'all';
        state.sort = 'featured';
        searchInputs.forEach(i => { i.value = ''; });
        if (sortSelect) sortSelect.value = 'featured';
        applyFilters();
      });
    }

    applyFilters();
  } else {
    // Allow header search box on inner pages to redirect to locale homepage search
    document.querySelectorAll('[data-search-input]').forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && input.value.trim()) {
          const home = input.getAttribute('data-home-url') || '/';
          window.location.href = `${home}?q=${encodeURIComponent(input.value.trim())}`;
        }
      });
    });
  }

  /* ---------- Favorites Page ---------- */
  function renderFavoritesPage() {
    const favGrid = document.querySelector('[data-favorites-grid]');
    if (!favGrid) return;
    const favs = new Set(loadFavs());
    const cards = Array.from(favGrid.querySelectorAll('.pin-card'));
    let visibleCount = 0;
    cards.forEach(card => {
      const slug = card.getAttribute('data-slug');
      const show = favs.has(slug);
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount++;
    });
    const empty = document.querySelector('[data-fav-empty]');
    if (empty) empty.hidden = visibleCount > 0;
    const countEl = document.querySelector('[data-fav-page-count]');
    if (countEl) countEl.textContent = String(visibleCount);
  }
  renderFavoritesPage();

  const exportFavBtn = document.querySelector('[data-export-favs]');
  if (exportFavBtn) {
    exportFavBtn.addEventListener('click', () => {
      const data = JSON.stringify({ exportedAt: new Date().toISOString(), favorites: loadFavs() }, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'spacesformuse-favorites.json';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const clearFavBtn = document.querySelector('[data-clear-favs]');
  if (clearFavBtn) {
    clearFavBtn.addEventListener('click', () => {
      saveFavs([]);
      syncFavUI();
      renderFavoritesPage();
      showToast(I18N.unsaved);
    });
  }

  /* ---------- Submission Form ---------- */
  const submitForm = document.querySelector('[data-submit-form]');
  if (submitForm) {
    const jsonOut = document.querySelector('[data-json-output]');
    const ghLink = document.querySelector('[data-gh-issue-link]');
    const previewTitle = document.querySelector('[data-preview-title]');
    const previewHook = document.querySelector('[data-preview-hook]');
    const previewType = document.querySelector('[data-preview-type]');
    const previewCreator = document.querySelector('[data-preview-creator]');
    const statusBox = document.querySelector('[data-submit-status]');
    const repoSlug = submitForm.getAttribute('data-repo') || 'wen2048/spacesformuse';

    function buildPayload() {
      const fd = new FormData(submitForm);
      const title = String(fd.get('title') || '').trim();
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .slice(0, 48) || 'my-muse-space';
      return {
        slug,
        title: title || 'Untitled Muse Space',
        type: String(fd.get('type') || 'space'),
        categories: [String(fd.get('category') || 'lifestyle')],
        difficulty: String(fd.get('difficulty') || 'easy'),
        creator: String(fd.get('creator') || '@community').trim(),
        sourceUrl: String(fd.get('url') || '').trim(),
        language: String(fd.get('language') || 'en'),
        summary: String(fd.get('summary') || '').trim(),
        starterPrompt: String(fd.get('prompt') || '').trim(),
        permissions: String(fd.get('permissions') || '').split(',').map(s => s.trim()).filter(Boolean),
        submittedAt: new Date().toISOString().slice(0, 10),
      };
    }

    function updatePreview() {
      const data = buildPayload();
      if (jsonOut) jsonOut.textContent = JSON.stringify(data, null, 2);
      if (previewTitle) previewTitle.textContent = data.title;
      if (previewHook) previewHook.textContent = data.summary || 'Your Space description will appear here.';
      if (previewType) previewType.textContent = data.type.toUpperCase();
      if (previewCreator) previewCreator.textContent = data.creator || '@community';
      if (ghLink) {
        const issueTitle = `[Space] ${data.title}`;
        const issueBody = `### New Muse Space Submission\n\n\`\`\`json\n${JSON.stringify(data, null, 2)}\n\`\`\`\n\n- Original post/demo URL: ${data.sourceUrl || 'N/A'}\n- Creator: ${data.creator}`;
        ghLink.href = `https://github.com/${repoSlug}/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;
      }
    }

    submitForm.addEventListener('input', updatePreview);
    submitForm.addEventListener('change', updatePreview);
    updatePreview();

    submitForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = buildPayload();
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.textContent = 'Sending...';
      }
      try {
        const res = await fetch('/api/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const out = await res.json().catch(() => ({}));
        if (res.ok && out.ok) {
          if (statusBox) statusBox.textContent = I18N.submitSuccess;
          showToast(I18N.submitSuccess);
          track('submit_space', { space_slug: payload.slug, method: 'api' });
        } else {
          if (statusBox) statusBox.textContent = out.message || I18N.submitFallback;
          showToast(I18N.submitFallback);
        }
      } catch {
        if (statusBox) statusBox.textContent = I18N.submitFallback;
        showToast(I18N.submitFallback);
      }
    });
  }
})();
