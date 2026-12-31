// Interactive Muse Space Prompt Builder page (4 locales: /builder/, /zh-tw/builder/, /zh-cn/builder/, /ja/builder/)
import { SITE, LOCALES } from '../data/locales.mjs';
import { renderLayout, esc, localeUrl, absUrl } from './layout.mjs';

const BUILDER_I18N = {
  en: {
    seoTitle: 'Muse Space Prompt Builder — Free Custom Prompt Generator (2026)',
    seoDesc: 'Build a tailored Meta Muse Space prompt in 30 seconds — pick a room, Hakoniwa sandbox, study quiz, pet game, or travel arcade, toggle widgets & safety guardrails, and copy.',
    title: 'Muse Space Prompt Builder',
    sub: 'Pick a concept, visual vibe, and modules — generate a clean, copy-ready prompt for Meta Muse in English, Traditional Chinese, Simplified Chinese, or Japanese.',
    step1: '1. What do you want to build?',
    step2: '2. Visual aesthetic',
    step3: '3. Power modules & guardrails',
    step4: '4. Personalize (optional)',
    nameLabel: 'Space title or topic',
    namePh: 'e.g. Kyoto 5-Day Food Quest / TOEIC 800 Desk',
    mascotLabel: 'Character, pet, or motif',
    mascotPh: 'e.g. sleepy black cat, cozy pixel owl',
    extraLabel: 'Any extra rule or feature',
    extraPh: 'e.g. include currency switcher TWD/JPY',
    outLangLabel: 'Prompt output language',
    previewHeading: 'Your Custom Muse Prompt',
    copyBtn: 'Copy Prompt',
    randomBtn: '🎲 Random Idea',
    shareBtn: '🔗 Copy recipe link',
    copiedLabel: '✓ Link copied',
    goals: [
      ['room', '🛋️ Cozy Room'],
      ['hakoniwa', '🏝️ Hakoniwa Sandbox'],
      ['study', '📚 Study / Quiz Site'],
      ['pet', '🐣 Virtual Pet Habit'],
      ['travel', '🕹️ Travel Dashboard'],
      ['companion', '💕 Character Companion'],
      ['dashboard', '💼 Productivity Board'],
      ['trpg', '🎲 TRPG / Mini-Game'],
    ],
    styles: [
      ['stationery', 'Warm Stationery'],
      ['pastel', 'Kawaii Pastel'],
      ['y2k', 'Y2K Arcade'],
      ['dark', 'Dark Pro'],
      ['pixel', '8-bit Pixel'],
      ['minimal', 'Calm Minimal'],
    ],
    mods: [
      ['local', 'Zero-login local save'],
      ['widget', 'Home-screen Widget ready'],
      ['shared', 'Shared Spaces ready'],
      ['daynight', 'Day/Night & Weather'],
      ['sfx', 'Web Audio SFX / TTS'],
      ['streak', 'Progress & Wrong-list'],
      ['csv', 'JSON / CSV backup'],
      ['safety', 'Safety & Copyright guardrail'],
    ],
    faqs: [
      { q: 'How do I use the generated prompt in Meta Muse?', a: 'Click “Copy Prompt”, open Meta Muse, paste the text, and attach 1–2 optional reference photos or a PDF/CSV if you want custom visuals or study lists.' },
      { q: 'Can I generate a Japanese or Chinese prompt from the English builder?', a: 'Yes — switch “Prompt output language” above to instantly generate native prompts in English, Traditional Chinese, Simplified Chinese, or Japanese.' },
      { q: 'Does this tool send my prompt ideas to any server?', a: 'No. Everything runs 100% locally in your browser with zero login and zero server storage.' },
    ],
  },
  'zh-tw': {
    seoTitle: 'Muse 空間指令產生器 — 免費客製化 Prompt 生成工具（2026）',
    seoDesc: '30 秒組裝專屬 Meta Muse 空間指令！任選房間佈置、箱庭沙盒、單字網站、虛擬寵物、Y2K 旅遊儀表板或 TRPG，自由勾選桌面小工具與安全護欄一鍵複製。',
    title: 'Muse 空間指令產生器',
    sub: '勾選主題、畫風與實用模組，即時產出結構完整、可直接貼進 Meta Muse 的高品質起始指令（支援四語輸出）。',
    step1: '1. 你想做哪一種空間？',
    step2: '2. 挑選視覺風格',
    step3: '3. 勾選加分模組與安全護欄',
    step4: '4. 個人化微調（選填）',
    nameLabel: '空間名稱或主題',
    namePh: '例如：釜山五日美食闖關／多益 800 衝刺桌',
    mascotLabel: '角色、寵物或視覺元素',
    mascotPh: '例如：愛睡覺的黑貓、像素柴犬導遊',
    extraLabel: '其他補充需求',
    extraPh: '例如：記帳支援台幣與日圓切換',
    outLangLabel: '輸出指令語言',
    previewHeading: '即時生成的專屬指令',
    copyBtn: '一鍵複製指令',
    randomBtn: '🎲 隨機靈感',
    shareBtn: '🔗 複製配方連結',
    copiedLabel: '✓ 已複製連結',
    goals: [
      ['room', '🛋️ 溫馨個人房間'],
      ['hakoniwa', '🏝️ 箱庭微縮世界'],
      ['study', '📚 單字／備考網站'],
      ['pet', '🐣 虛擬寵物養成'],
      ['travel', '🕹️ 旅遊遊戲儀表板'],
      ['companion', '💕 角色語音陪伴'],
      ['dashboard', '💼 效率數據看板'],
      ['trpg', '🎲 TRPG／互動遊戲'],
    ],
    styles: [
      ['stationery', '溫暖日系手帳'],
      ['pastel', '夢幻粉彩萌系'],
      ['y2k', 'Y2K 復古掌機'],
      ['dark', '暗色質感專業'],
      ['pixel', '8-bit 像素風'],
      ['minimal', '極簡留白'],
    ],
    mods: [
      ['local', '免登入本機存檔'],
      ['widget', '桌面小工具友善'],
      ['shared', '支援 Shared Spaces'],
      ['daynight', '晝夜與天氣切換'],
      ['sfx', '互動音效／語音朗讀'],
      ['streak', '進度條與錯題本'],
      ['csv', 'JSON／CSV 匯出備份'],
      ['safety', '安全與原創版權護欄'],
    ],
    faqs: [
      { q: '產生的指令怎麼丟進 Meta Muse？', a: '點「一鍵複製指令」後貼進 Meta Muse 對話框即可；若想搭配自訂圖片或 PDF 教材，一併上傳給 Muse 效果更好。' },
      { q: '可以切換產出日文或英文指令嗎？', a: '可以！下方「輸出指令語言」支援繁中、簡中、英文、日文即時切換。' },
      { q: '我輸入的內容會上傳伺服器嗎？', a: '不會，本工具 100% 在你的瀏覽器本機運行，免登入且不保存個人輸入。' },
    ],
  },
  'zh-cn': {
    seoTitle: 'Muse 空间指令生成器 — 免费定制 Prompt 拼接工具（2026）',
    seoDesc: '30 秒生成专属 Meta Muse 空间指令！任选个人房间、箱庭沙盒、背单词网站、虚拟宠物、Y2K 旅游仪或 TRPG，勾选桌面小组件与安全护栏一键复制。',
    title: 'Muse 空间指令生成器',
    sub: '勾选目标、画风和功能模块，实时拼出结构清晰、可直接贴进 Meta Muse 的高质量起始提示词（支持中英日四语输出）。',
    step1: '1. 你想做哪类空间？',
    step2: '2. 选择视觉画风',
    step3: '3. 勾选加分模块与安全护栏',
    step4: '4. 个性化细节（选填）',
    nameLabel: '空间名称或主题',
    namePh: '例如：京都 5 日美食攻略／雅思 7 分冲刺桌',
    mascotLabel: '角色、宠物或主题元素',
    mascotPh: '例如：窗边打盹的黑猫、像素柴犬向导',
    extraLabel: '额外功能要求',
    extraPh: '例如：支持人民币和日元汇率换算',
    outLangLabel: '输出指令语言',
    previewHeading: '实时生成的专属指令',
    copyBtn: '一键复制指令',
    randomBtn: '🎲 随机灵感',
    shareBtn: '🔗 复制配方链接',
    copiedLabel: '✓ 已复制链接',
    goals: [
      ['room', '🛋️ 温馨个人房间'],
      ['hakoniwa', '🏝️ 箱庭微缩世界'],
      ['study', '📚 单词／备考网站'],
      ['pet', '🐣 虚拟宠物养成'],
      ['travel', '🕹️ 旅游游戏仪表盘'],
      ['companion', '💕 角色语音陪伴'],
      ['dashboard', '💼 效率数据看板'],
      ['trpg', '🎲 TRPG／互动游戏'],
    ],
    styles: [
      ['stationery', '温暖手账纸感'],
      ['pastel', '梦幻粉彩萌系'],
      ['y2k', 'Y2K 复古掌机'],
      ['dark', '深色专业看板'],
      ['pixel', '8-bit 像素风'],
      ['minimal', '极简留白'],
    ],
    mods: [
      ['local', '免登录本地存档'],
      ['widget', '桌面小组件友好'],
      ['shared', '适配 Shared Spaces'],
      ['daynight', '昼夜与天气切换'],
      ['sfx', '交互音效／语音朗读'],
      ['streak', '进度条与错题本'],
      ['csv', 'JSON／CSV 导入导出'],
      ['safety', '安全与原创版权护栏'],
    ],
    faqs: [
      { q: '生成的提示词怎么在 Meta Muse 中使用？', a: '点击“一键复制指令”直接发给 Meta Muse 即可；如果有参考风格图或 PDF 教材，一起上传效果更佳。' },
      { q: '可以生成日文或英文提示词吗？', a: '可以，在“输出指令语言”下拉框里一键切换简中、繁中、英文或日文。' },
      { q: '我的输入会被上传记录吗？', a: '不会，本工具完全在浏览器本地运行，无需登录。' },
    ],
  },
  ja: {
    seoTitle: 'Muse プロンプト作り方＆無料ジェネレーター｜スペース指示文を30秒作成（2026）',
    seoDesc: '「muse プロンプト 作り方」「muse スペース プロンプト」向け無料ツール！部屋・箱庭・英語学習・ペット・Y2K旅行・TRPGを選んでウィジェットや安全ルール付きで即コピー。',
    title: 'Muse スペース・プロンプトジェネレーター',
    sub: 'ジャンル・テイスト・機能チップを選ぶだけで、Meta Muse にそのまま貼れる完成度の高いプロンプトを自動生成（日英中4言語出力対応）。',
    step1: '1. 何を作りたい？',
    step2: '2. デザインの雰囲気',
    step3: '3. 機能モジュール＆安全ルール',
    step4: '4. カスタマイズ（任意）',
    nameLabel: 'スペース名・テーマ',
    namePh: '例：京都5日間グルメクエスト／TOEIC 800 単語帳',
    mascotLabel: 'キャラ・ペット・モチーフ',
    mascotPh: '例：窓辺の黒猫、ドット絵柴犬ガイド',
    extraLabel: '追加したい細かい条件',
    extraPh: '例：日本円と韓国ウォンの換算ボタンを入れる',
    outLangLabel: '出力するプロンプト言語',
    previewHeading: '生成されたプロンプト',
    copyBtn: 'プロンプトをコピー',
    randomBtn: '🎲 ランダム提案',
    shareBtn: '🔗 レシピ URL コピー',
    copiedLabel: '✓ コピー済み',
    goals: [
      ['room', '🛋️ マイルーム・部屋'],
      ['hakoniwa', '🏝️ 箱庭サンドボックス'],
      ['study', '📚 語学・試験サイト'],
      ['pet', '🐣 ペット育成習慣'],
      ['travel', '🕹️ 旅行ダッシュボード'],
      ['companion', '💕 推しキャラ相棒'],
      ['dashboard', '💼 仕事・効率化盤'],
      ['trpg', '🎲 TRPG・ミニゲーム'],
    ],
    styles: [
      ['stationery', '温かみ手帳風'],
      ['pastel', 'ゆめかわパステル'],
      ['y2k', 'Y2K ゲーム機'],
      ['dark', 'ダークプロ UI'],
      ['pixel', '8-bit ドット絵'],
      ['minimal', '落ち着きミニマル'],
    ],
    mods: [
      ['local', 'ログイン不要ローカル保存'],
      ['widget', 'ホーム画面ウィジェット対応'],
      ['shared', 'Shared Spaces 共有設計'],
      ['daynight', '昼夜・天気切替'],
      ['sfx', '効果音・音声読み上げ'],
      ['streak', '進捗バー＆間違い復習'],
      ['csv', 'JSON/CSV バックアップ'],
      ['safety', '安全・オリジナル著作権ルール'],
    ],
    faqs: [
      { q: '生成したプロンプトの使い方は？', a: '「プロンプトをコピー」を押して Meta Muse のチャットに貼り付けるだけです。参考画像や PDF 教材があれば一緒に添付すると再現度が上がります。' },
      { q: '英語や中国語のプロンプトも作れますか？', a: 'はい。「出力するプロンプト言語」から日本語・英語・繁体字・簡体字を自由に切り替えられます。' },
      { q: '入力内容はサーバーに送信されますか？', a: 'いいえ。すべてお使いのブラウザ内で完結し、ログイン不要・無料で使えます。' },
    ],
  },
};

export function buildBuilderPage(localeCode) {
  const t = LOCALES[localeCode];
  const b = BUILDER_I18N[localeCode] || BUILDER_I18N.en;
  const subpath = '/builder/';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.detail.home, item: absUrl(localeCode, '/') },
        { '@type': 'ListItem', position: 2, name: b.title, item: absUrl(localeCode, subpath) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: b.title,
      description: b.seoDesc,
      url: absUrl(localeCode, subpath),
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: b.faqs.map(f => ({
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
          <span>${esc(b.title)}</span>
        </nav>
        <h1>🪄 ${esc(b.title)}</h1>
        <p>${esc(b.sub)}</p>
      </div>
    </section>

    <div class="container builder-layout" data-builder-root data-default-lang="${esc(localeCode)}">
      <div class="form-card form-grid">
        <div class="builder-group">
          <h2>${esc(b.step1)}</h2>
          <div class="builder-chips">
            ${b.goals.map(([k, lbl]) => `<button type="button" class="builder-chip" data-b-goal="${esc(k)}">${esc(lbl)}</button>`).join('')}
          </div>
        </div>

        <div class="builder-group">
          <h2>${esc(b.step2)}</h2>
          <div class="builder-chips">
            ${b.styles.map(([k, lbl]) => `<button type="button" class="builder-chip" data-b-style="${esc(k)}">${esc(lbl)}</button>`).join('')}
          </div>
        </div>

        <div class="builder-group">
          <h2>${esc(b.step3)}</h2>
          <div class="builder-chips">
            ${b.mods.map(([k, lbl]) => `<button type="button" class="builder-chip" data-b-mod="${esc(k)}">✓ ${esc(lbl)}</button>`).join('')}
          </div>
        </div>

        <div class="builder-group">
          <h2>${esc(b.step4)}</h2>
          <div class="form-grid">
            <div class="field">
              <label for="b-name">${esc(b.nameLabel)}</label>
              <input id="b-name" type="text" placeholder="${esc(b.namePh)}">
            </div>
            <div class="form-grid two">
              <div class="field">
                <label for="b-mascot">${esc(b.mascotLabel)}</label>
                <input id="b-mascot" type="text" placeholder="${esc(b.mascotPh)}">
              </div>
              <div class="field">
                <label for="b-out-lang">${esc(b.outLangLabel)}</label>
                <select id="b-out-lang">
                  <option value="en">English</option>
                  <option value="zh-tw">繁體中文</option>
                  <option value="zh-cn">简体中文</option>
                  <option value="ja">日本語</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="b-extra">${esc(b.extraLabel)}</label>
              <input id="b-extra" type="text" placeholder="${esc(b.extraPh)}">
            </div>
          </div>
        </div>
      </div>

      <aside class="builder-sticky">
        <div class="build-box">
          <div class="build-box-head">
            <h2 style="margin:0;font-size:18px;">✨ ${esc(b.previewHeading)}</h2>
            <button type="button" class="btn btn-primary btn-sm" data-copy-target="#builder-output" data-track-slug="prompt-builder">${esc(b.copyBtn)}</button>
          </div>
          <pre class="prompt-block" id="builder-output" style="min-height:240px;"></pre>
          <div class="form-actions" style="margin-top:14px;">
            <button type="button" class="btn btn-secondary btn-sm" data-builder-random>${esc(b.randomBtn)}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-builder-share data-orig-label="${esc(b.shareBtn)}" data-copied-label="${esc(b.copiedLabel)}">${esc(b.shareBtn)}</button>
          </div>
        </div>
      </aside>
    </div>

    <div class="container" style="padding:0 20px 72px;max-width:960px;">
      <h2 style="font-family:var(--font-display);font-size:26px;margin:0 0 12px">${esc(t.guides.faqTitle)}</h2>
      <div class="faq-list">
        ${b.faqs.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
      </div>
    </div>
    <script src="/assets/builder.js" defer></script>
  `;

  return renderLayout({
    localeCode,
    subpath,
    title: `${b.seoTitle} — ${SITE.name}`,
    description: b.seoDesc,
    activeNav: 'builder',
    jsonLd,
    bodyHtml,
  });
}
