/* Interactive Meta Muse 1B Token & Plan Estimator (zero dependencies, 4 locales) */
(() => {
  const root = document.querySelector('[data-token-calc]');
  if (!root) return;

  const locale = root.getAttribute('data-locale') || 'en';
  const chatInput = root.querySelector('[data-tc-chat]');
  const buildInput = root.querySelector('[data-tc-build]');
  const agentInput = root.querySelector('[data-tc-agent]');

  const chatVal = root.querySelector('[data-tc-chat-val]');
  const buildVal = root.querySelector('[data-tc-build-val]');
  const agentVal = root.querySelector('[data-tc-agent-val]');

  const weeklyEl = root.querySelector('[data-tc-weekly]');
  const durationEl = root.querySelector('[data-tc-duration]');
  const planEl = root.querySelector('[data-tc-plan]');
  const noteEl = root.querySelector('[data-tc-note]');

  const COPY = {
    en: {
      unitM: 'M tokens / week',
      unitB: 'B tokens / week',
      days: (d, w) => `~${d} days (~${w} weeks)`,
      months: (m, d) => `~${m} months (~${d} days)`,
      free: 'Free ($0/mo) + 1B bonus buffer',
      power: 'Power ($20/mo · 500M/wk)',
      max: 'Maximum ($100/mo · 3B/wk)',
      over: 'Maximum ($100/mo · 3B/wk) + token-saving habits',
      noteFree: 'Light usage fits comfortably inside weekly Free limits; a 1B bonus pool lasts months as a safety cushion.',
      notePower: 'Power (500M tokens/week) covers this pace steadily; 1B bonus tokens equal ~2 full weeks of Power capacity.',
      noteMax: 'Heavy Space iteration + Computer Use/background runs benefit from Maximum (3B/wk, 6× Power).',
    },
    'zh-tw': {
      unitM: '萬 tokens／週',
      unitB: '億 tokens／週',
      days: (d, w) => `約 ${d} 天（約 ${w} 週）`,
      months: (m, d) => `約 ${m} 個月（約 ${d} 天）`,
      free: 'Free 免費版（$0）＋10 億備用池',
      power: 'Power 方案（$20/月 · 每週 5 億）',
      max: 'Maximum 方案（$100/月 · 每週 30 億）',
      over: 'Maximum 方案（$100/月）＋精簡長上下文',
      noteFree: '輕中度日常使用通常靠免費週額度就夠，10 億永不過期額度可當數個月的緩衝備用池。',
      notePower: 'Power 每週 5 億 tokens 可穩定支撐此頻率；10 億額外額度約等於 2 週的 Power 上限。',
      noteMax: '高頻反覆改版空間＋背景／桌面操控任務建議選 Maximum（每週 30 億，為 Power 的 6 倍）。',
    },
    'zh-cn': {
      unitM: '万 tokens／周',
      unitB: '亿 tokens／周',
      days: (d, w) => `约 ${d} 天（约 ${w} 周）`,
      months: (m, d) => `约 ${m} 个月（约 ${d} 天）`,
      free: 'Free 免费版（$0）＋10 亿备用池',
      power: 'Power 方案（$20/月 · 每周 5 亿）',
      max: 'Maximum 方案（$100/月 · 每周 30 亿）',
      over: 'Maximum 方案（$100/月）＋精简上下文习惯',
      noteFree: '轻中度日常使用大多靠每周免费额度即可覆盖，10 亿永不过期额度足以当几个月的备用池。',
      notePower: 'Power 每周 5 亿 tokens 可稳稳覆盖该节奏；10 亿额外额度约等于 2 周 Power 额度。',
      noteMax: '高频迭代空间＋后台／桌面操控任务更适合 Maximum（每周 30 亿，是 Power 的 6 倍）。',
    },
    ja: {
      unitM: '万トークン／週',
      unitB: '億トークン／週',
      days: (d, w) => `約 ${d} 日（約 ${w} 週間）`,
      months: (m, d) => `約 ${m} ヶ月（約 ${d} 日）`,
      free: 'Free 無料プラン（$0）＋10億ボーナス枠',
      power: 'Power プラン（$20/月・週5億）',
      max: 'Maximum プラン（$100/月・週30億）',
      over: 'Maximum プラン（$100/月）＋コンテキスト節約推奨',
      noteFree: 'ライト〜中程度なら無料枠＋有効期限なしの10億トークンで数ヶ月じっくり試せます。',
      notePower: 'Power（週5億トークン）がちょうど良い目安です。10億トークンは Power 約2週間分に相当します。',
      noteMax: 'スペース大量制作やバックグラウンド／PC 操作を多用するなら Maximum（週30億・Powerの6倍）向き。',
    },
  }[locale] || {};

  // Planning-range weights (in millions of Muse tokens):
  // - Daily chat turn (~0.8M tokens/day unit with context carry-over -> ×7 days)
  // - Space build/major edit (~25M tokens per multi-turn build session)
  // - Heavy background / Computer Use / voice session (~35M tokens per session)
  function fmtWeekly(millions) {
    if (locale === 'en') {
      return millions >= 1000
        ? `${(millions / 1000).toFixed(2)} ${COPY.unitB}`
        : `${Math.round(millions)} ${COPY.unitM}`;
    }
    const yi = millions / 100; // 100M = 1亿
    if (yi >= 1) return `${yi.toFixed(2)} ${COPY.unitB}`;
    return `${Math.round(millions * 100)} ${COPY.unitM}`;
  }

  function update() {
    const chats = Number(chatInput?.value || 15);
    const builds = Number(buildInput?.value || 3);
    const agents = Number(agentInput?.value || 2);

    if (chatVal) chatVal.textContent = String(chats);
    if (buildVal) buildVal.textContent = String(builds);
    if (agentVal) agentVal.textContent = String(agents);

    const weeklyM = Math.max(10, chats * 0.8 * 7 + builds * 25 + agents * 35);
    const weeksFor1B = 1000 / weeklyM;
    const daysFor1B = Math.round(weeksFor1B * 7);

    if (weeklyEl) weeklyEl.textContent = fmtWeekly(weeklyM);
    if (durationEl) {
      durationEl.textContent = daysFor1B >= 60
        ? COPY.months((daysFor1B / 30).toFixed(1), daysFor1B)
        : COPY.days(daysFor1B, weeksFor1B.toFixed(1));
    }

    let planText = COPY.free;
    let noteText = COPY.noteFree;
    if (weeklyM > 2800) {
      planText = COPY.over;
      noteText = COPY.noteMax;
    } else if (weeklyM > 500) {
      planText = COPY.max;
      noteText = COPY.noteMax;
    } else if (weeklyM > 140) {
      planText = COPY.power;
      noteText = COPY.notePower;
    }
    if (planEl) planEl.textContent = planText;
    if (noteEl) noteEl.textContent = noteText;
  }

  const PRESETS = {
    light: [10, 1, 0],
    builder: [20, 5, 2],
    heavy: [35, 10, 6],
    power_agent: [50, 15, 18],
  };

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tc-preset]');
    if (!btn) return;
    const key = btn.getAttribute('data-tc-preset');
    const p = PRESETS[key];
    if (!p) return;
    root.querySelectorAll('[data-tc-preset]').forEach(b => b.classList.toggle('is-active', b === btn));
    if (chatInput) chatInput.value = String(p[0]);
    if (buildInput) buildInput.value = String(p[1]);
    if (agentInput) agentInput.value = String(p[2]);
    update();
    try { if (typeof window.gtag === 'function') window.gtag('event', 'token_calc_interact', { preset: key }); } catch {}
  });

  [chatInput, buildInput, agentInput].forEach(el => el && el.addEventListener('input', update));
  update();
})();
