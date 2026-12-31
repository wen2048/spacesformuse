/* Interactive Muse Space Prompt Builder (zero dependencies, 4 output languages) */
(() => {
  const root = document.querySelector('[data-builder-root]');
  if (!root) return;

  const defaultLang = root.getAttribute('data-default-lang') || 'en';
  const outEl = document.querySelector('#builder-output');
  const nameInput = document.querySelector('#b-name');
  const themeInput = document.querySelector('#b-mascot');
  const extraInput = document.querySelector('#b-extra');
  const langSelect = document.querySelector('#b-out-lang');
  const randomBtn = document.querySelector('[data-builder-random]');
  const shareBtn = document.querySelector('[data-builder-share]');

  const GOALS = {
    room: {
      en: { label: 'Cozy Personal Room', core: 'a warm interactive personal room Space with clickable furniture props (window, desk lamp, notebook, calendar, and a pet corner) where each prop opens a gentle daily tool or message' },
      'zh-tw': { label: '溫馨個人房間', core: '一個會呼吸的互動個人房間空間，放置可點擊家具擺設（窗戶、小夜燈、筆記本、行事曆與寵物角落），點擊每個物件都能打開對應的日常小工具或暖心互動' },
      'zh-cn': { label: '温馨个人房间', core: '一个会呼吸的互动个人房间空间，布置可点击家具摆件（窗户、台灯、笔记本、日历与宠物角落），点击每个物件触发对应的日常小工具或暖心互动' },
      ja: { label: 'マイルーム・お部屋', core: '窓・デスクランプ・ノート・カレンダー・ペットコーナーなどタップできる小物を配置した癒やしのマイルームスペース（各小物からミニ機能やひとこと反応が開く構成）' },
    },
    hakoniwa: {
      en: { label: '3D / 2.5D Hakoniwa Sandbox', core: 'a miniature 2.5D isometric "Hakoniwa" floating-island diorama Space where 4 distinct island zones represent different daily tools, plus a roaming mascot that reacts to taps' },
      'zh-tw': { label: '箱庭／微縮沙盒世界', core: '一座 2.5D 等角視角微縮箱庭浮島空間，將 4 個日常小工具分成不同主題建築或小島，中央還有一隻會四處散步、可點擊互動的小夥伴' },
      'zh-cn': { label: '箱庭／微缩沙盒世界', core: '一座 2.5D 等角微缩箱庭浮岛空间，把 4 个日常小工具做成不同主题建筑或岛屿，中央有一只会自己溜达并响应点击的治愈小伙伴' },
      ja: { label: '箱庭・サンドボックス', core: 'スマホでも軽快に動く 2.5D クォータービューのミニチュア箱庭スペース。4つの日常ツールをそれぞれ島や建物として配置し、タップで反応する相棒キャラが住む世界観' },
    },
    study: {
      en: { label: 'Interactive Study & Exam Site', core: 'an interactive study & flashcard Space that lets me paste a syllabus, notes, or word list and practice via flashcards, multiple-choice quizzes, listening prompts, and a daily target slider (e.g. 10 items/day)' },
      'zh-tw': { label: '互動學習／背單字網站', core: '一個可貼上講義、筆記或單字表的互動式複習空間，內建單字卡、雙向選擇題、聽力測驗、配對練習，以及可自訂每日題數（例如每天 10 題）的學習面板' },
      'zh-cn': { label: '互动学习／背单词网站', core: '一个可粘贴讲义、笔记或词表的互动复习空间，内置单词卡、双向选择题、听力测验、配对练习，以及支持自定义每日题量（如每天 10 词）的学习面板' },
      ja: { label: '語学・試験対策サイト', core: 'ノートや単語リストを貼るだけで使えるインタラクティブ学習スペース。単語カード・選択クイズ・リスニング練習・ペア合わせ・1日の目標件数スライダー（例：毎日10語）を搭載' },
    },
    pet: {
      en: { label: 'Virtual Pet & Habit Game', core: 'a cozy virtual pet habit-gamification Space where completing small daily habits earns food/XP to level up my pet, unlock outfits/postcards, and display fullness, energy, and mood meters' },
      'zh-tw': { label: '虛擬寵物與習慣養成', core: '一個可愛的虛擬寵物習慣養成空間：每完成一項日常小目標就獲得零食與經驗值，用來餵食升級、解鎖造型或明信片，並即時顯示飽足、體力與心情值' },
      'zh-cn': { label: '虚拟宠物与习惯养成', core: '一个治愈系虚拟宠物习惯养成空间：每完成一项日常小任务获得零食和经验值，用来喂食升级、解锁装扮或旅行明信片，实时显示饱食度、体力与心情条' },
      ja: { label: 'バーチャルペット育成', core: '毎日の小さな習慣をクリアするとおやつ＆経験値がもらえる育成ゲームスペース。レベルアップ・着せ替え・絵葉書コレクションに加え、満腹度・体力・ごきげんメーターを表示' },
    },
    travel: {
      en: { label: 'Gamified Travel Dashboard', core: 'a trip-planning dashboard Space that turns each day of my itinerary into a playable level with departure countdown, editable stops, one-tap map links, food/shopping wishlist, ticket checklist, and coin-style budget tracker' },
      'zh-tw': { label: '遊戲化旅遊儀表板', core: '一個把每天行程變成闖關關卡的旅遊儀表板空間，包含出發倒數計時、可編輯每日景點＋一鍵地圖連結、美食購物願望清單、票券行前提醒與金幣風旅遊記帳預算' },
      'zh-cn': { label: '游戏化旅游仪表盘', core: '一个把每天行程做成游戏关卡的旅游仪表盘空间，包含出发倒计时、可编辑每日行程＋一键地图跳转、美食购物愿望单、票券行前清单与金币风预算记账' },
      ja: { label: 'ゲーム風・旅行ダッシュボード', core: '旅行の各日をゲームステージに見立てたしおりスペース。出発カウントダウン・編集可能な行程＆地図リンク・グルメ/買い物リスト・チケット確認・コイン風予算管理を統合' },
    },
    companion: {
      en: { label: 'Character & Voice Companion', core: 'a warm character companion Space using 8–10 pre-generated expression portraits (smiling, thinking, surprised, cheering, sleepy, calm) that swap cleanly with reply mood, plus a quick check-in chat card and memory notes' },
      'zh-tw': { label: 'AI 角色與語音陪伴', core: '一個溫暖的角色陪伴空間，採用 8～10 張預先生成的表情圖（開心、思考、驚訝、加油、想睡、平靜）依回覆語氣切換，搭配簡潔對話卡與偏好記憶筆記（無需高成本即時影片）' },
      'zh-cn': { label: 'AI 角色与语音陪伴', core: '一个温暖的角色陪伴空间，用 8–10 张预生成表情图（微笑、思考、惊讶、鼓励、困倦、平静）随聊天语气切换，搭配简洁对话卡片与偏好记忆面板（轻量无需实时视频）' },
      ja: { label: '推しキャラ・音声相棒', core: '8〜10枚の事前生成表情イラスト（笑顔・考え中・驚き・応援・眠い・穏やか）を会話トーンに合わせて切り替える軽量コンパニオン空間。ひとこと会話欄と好みメモつき' },
    },
    dashboard: {
      en: { label: 'Personal Productivity Dashboard', core: 'a focused personal command-center Space combining a 3-column kanban board, key KPI cards, a quick-add task drawer, and an automatic daily/weekly summary generator' },
      'zh-tw': { label: '個人效率與數據看板', core: '一個清爽實用的個人效率總控台空間，結合三欄任務看板、關鍵指標卡、快速新增待辦列，以及一鍵產出今日／本週進度摘要功能' },
      'zh-cn': { label: '个人效率与数据看板', core: '一个清爽高效的个人指挥台空间，集成三栏任务看板、核心 KPI 指标卡、快速录入栏以及一键生成日报／周报摘要功能' },
      ja: { label: '仕事・効率化ダッシュボード', core: '3列カンバンボード・主要 KPI カード・クイックタスク追加・日報/週報サマリー生成を1画面にまとめた個人用コントロールパネルスペース' },
    },
    trpg: {
      en: { label: 'TRPG / Roleplay Mini-Game', core: 'an interactive tabletop RPG / scenario card Space with dice roller (d6/d20), character sheet stats, inventory slots, branching story choices, and an automatic session adventure log' },
      'zh-tw': { label: 'TRPG 跑團／互動劇情遊戲', core: '一個互動式 TRPG 跑團與劇情卡片空間，內建骰子（d6／d20）、角色屬性表、道具欄、分支劇情選項卡，並自動整理每次冒險紀錄' },
      'zh-cn': { label: 'TRPG 跑团／互动剧情游戏', core: '一个互动式 TRPG 跑团与剧本卡片空间，内置掷骰器（d6／d20）、角色属性卡、背包物品栏、分支剧情选项及自动冒险日志' },
      ja: { label: 'TRPG・ロールプレイゲーム', core: 'ダイス（d6/d20）・キャラステータス表・持ち物スロット・分岐シナリオカード・冒険ログ自動記録を備えたインタラクティブ TRPG／ミニゲームスペース' },
    },
  };

  const STYLES = {
    pastel: {
      en: 'Kawaii pastel palette (blush pink, cream, lavender), rounded pill cards, gentle stickers, and bouncy tap feedback',
      'zh-tw': '夢幻粉彩日系萌系風（粉櫻、奶油白、淡薰衣草紫）、圓角膠囊卡片、可愛貼紙與柔和點擊回饋',
      'zh-cn': '梦幻粉彩萌系风格（樱花粉、奶油白、浅紫）、圆角胶囊卡片、可爱贴纸与 Q 弹微动效',
      ja: 'ゆめかわパステル配色（ピンク・クリーム・ラベンダー）、丸角カード、かわいいステッカー演出',
    },
    y2k: {
      en: 'Retro Y2K handheld game-console aesthetic (sky blue, butter yellow, bold black outlines, chunky tactile arcade buttons)',
      'zh-tw': '復古 Y2K 遊戲機美學（天空藍、奶油黃、粗黑描邊框、立體掌機按鈕與像素裝飾）',
      'zh-cn': '复古 Y2K 掌机风格（天空蓝、奶油黄、粗黑描边卡片、立体按键与游戏像素点缀）',
      ja: 'レトロ Y2K 携帯ゲーム機風（水色×バターイエロー、太黒枠、押しやすいアーケード風ボタン）',
    },
    stationery: {
      en: 'Warm Japanese stationery & cream-paper journal look with subtle paper grain, terracotta accents, and hand-drawn dividers',
      'zh-tw': '溫暖日系紙質手帳感（米白紙張紋理、陶土橘與鼠尾草綠點綴、清爽編輯排版）',
      'zh-cn': '温暖日系手账纸质感（暖米白底色、陶土橘与鼠尾草绿点缀、舒朗排版）',
      ja: '温かみのある和文具・クリーム紙手帳テイスト（コーラル＆セージ差し色、落ち着いた余白）',
    },
    dark: {
      en: 'Sleek high-contrast dark pro dashboard (obsidian slate cards, crisp monospace numbers, lime/cyan status indicators)',
      'zh-tw': '高對比暗色質感儀表板（深炭灰卡片、等寬清晰數字、螢光綠／冰藍狀態指示燈）',
      'zh-cn': '高对比深色专业看板（深灰卡片、等宽清晰数字、荧光绿／冰蓝状态指示灯）',
      ja: '高コントラストのダークプロ UI（ダークスレート背景、見やすい等幅数値、ライム/シアン差し色）',
    },
    pixel: {
      en: 'Crisp retro 8-bit/16-bit pixel-art aesthetic with clean grid borders and nostalgic handheld charm',
      'zh-tw': '俐落復古 8-bit／16-bit 像素美術風格，搭配方格邊框與懷舊掌機質感',
      'zh-cn': '清爽复古 8-bit／16-bit 像素画风，带清晰网格边框和怀旧掌机质感',
      ja: 'くっきりした 8-bit/16-bit ドット絵レトロデザイン（見やすい枠線と携帯ゲーム機のワクワク感）',
    },
    minimal: {
      en: 'Calm, distraction-free minimalist layout with generous whitespace, clear typography, and mobile-first ergonomics',
      'zh-tw': '安靜無干擾的極簡留白排版，字體清晰護眼、單手滑動操作順手',
      'zh-cn': '安静耐看的极简留白风格，字号清晰、单手移动端操作流畅',
      ja: '余白を活かした落ち着いたミニマルデザイン（視認性の高いタイポグラフィと片手スマホ操作）',
    },
  };

  const MODS = {
    local: {
      en: 'Zero-login public-friendly design: persist all personal progress, notes, and settings inside the user’s browser localStorage.',
      'zh-tw': '免登入設計：所有個人進度、紀錄與設定都直接儲存在使用者自己的瀏覽器 localStorage。',
      'zh-cn': '免登录公开友好设计：个人进度、记录与设置全部保存在用户自己的浏览器 localStorage 中。',
      ja: 'ログイン不要設計：個人の学習履歴・メモ・設定はすべてブラウザの localStorage に自動保存する。',
    },
    widget: {
      en: 'Home-screen Widget friendly: put the single most important status/action card right at the top so it looks great when pinned via iOS/Android Muse widgets.',
      'zh-tw': '桌面小工具（Widget）友善：把最關鍵的一張狀態／快速打卡卡放在畫面最頂端，方便釘選到 iPhone／Android 桌面一鍵打開。',
      'zh-cn': '桌面小组件（Widget）友好：把最核心的状态或快捷操作卡片放在最顶部，方便钉选到 iPhone／Android 主屏一键直达。',
      ja: 'ホーム画面ウィジェット向け最適化：一番重要なステータス＆クイック操作カードを最上部に配置し、iPhone/Android 固定時も一目で分かる構成にする。',
    },
    shared: {
      en: 'Shared Spaces ready: clearly separate shared group items/checklists from personal notes so invited collaborators can co-edit cleanly.',
      'zh-tw': '支援 Shared Spaces 多人協作思維：清楚區分「大家共用的清單／進度」與「個人備註」，方便邀請好友一起編輯。',
      'zh-cn': '适配 Shared Spaces 多人协作：清晰区分“团队共用清单／进度”与“个人备注”，方便邀请朋友共同维护。',
      ja: 'Shared Spaces（共有スペース）対応設計：メンバー共通リストと個人メモを分けて、複数人でも迷わず共同編集できる構成にする。',
    },
    daynight: {
      en: 'Include Morning / Sunny / Sunset / Night / Rain lighting & sky toggles (manual switch + optional local time sync).',
      'zh-tw': '內建「晨光／晴天／黃昏／星夜／雨天」手動切換光影與天氣模式（不強制要求定位權限）。',
      'zh-cn': '内置“晨光／晴天／黄昏／星夜／雨天”手动氛围切换按钮（不强制索取定位权限）。',
      ja: '朝・晴れ・夕暮れ・星夜・雨の雰囲気切替トグルを搭載（位置情報なしでも手動切替可能）。',
    },
    sfx: {
      en: 'Add subtle Web Audio sound effects (with Mute toggle, music OFF by default) and optional browser TTS pronunciation.',
      'zh-tw': '加入輕巧 Web Audio 互動音效（預設靜音／可隨時開關）與可選瀏覽器語音朗讀。',
      'zh-cn': '加入轻量 Web Audio 交互音效（默认静音且提供开关）及可选浏览器语音朗读。',
      ja: 'Web Audio による心地よい効果音（BGM 初期 OFF・ミュート切替つき）と任意の音声読み上げ機能を追加。',
    },
    streak: {
      en: 'Include a daily progress bar, automatic wrong-answer / weak-point retry queue, and collectible streak stickers.',
      'zh-tw': '內建每日完成進度條、自動收集弱項的錯題複習區，以及連續打卡貼紙獎勵板。',
      'zh-cn': '内置每日进度条、自动归集薄弱项的错题巩固区，以及连续打卡贴纸奖励板。',
      ja: '毎日の進捗バー・苦手/間違い自動復習リスト・連続達成スタンプカードを搭載。',
    },
    csv: {
      en: 'Add one-click JSON/CSV export & import backup buttons so I never lose my entries.',
      'zh-tw': '提供一鍵匯出／匯入 JSON 或 CSV 備份按鈕，資料不怕遺失。',
      'zh-cn': '提供一键导出／导入 JSON 或 CSV 备份按钮，随时迁移不丢数据。',
      ja: 'ワンクリックで JSON/CSV の書き出し・読み込みバックアップができるボタンを追加。',
    },
    safety: {
      en: 'Safety & copyright guardrail: use original illustrations/icons safe for web sharing, keep personal data local, and ask for confirmation before deleting any items or touching external accounts.',
      'zh-tw': '安全與版權護欄：使用可安心公開分享的原創視覺與名稱、個人資料留在本機，且執行任何刪除或外部帳號動作前必須先經過我確認。',
      'zh-cn': '安全与版权护栏：采用原创视觉和命名方便公开分享、个人数据留在本地，任何删除或外部账号操作前必须先经我确认。',
      ja: '安全・著作権ルール：Web 公開しても問題ないオリジナル表現を使用し、個人データはローカル保持。削除や外部連携の前には必ず確認を求めること。',
    },
  };

  let state = {
    goal: 'room',
    style: 'stationery',
    mods: new Set(['local', 'widget', 'safety']),
    lang: defaultLang,
  };

  // Restore from URL query params if shared
  const sp = new URLSearchParams(window.location.search);
  if (sp.get('goal') && GOALS[sp.get('goal')]) state.goal = sp.get('goal');
  if (sp.get('style') && STYLES[sp.get('style')]) state.style = sp.get('style');
  if (sp.get('lang') && ['en', 'zh-tw', 'zh-cn', 'ja'].includes(sp.get('lang'))) state.lang = sp.get('lang');
  if (sp.get('mods')) {
    state.mods = new Set(sp.get('mods').split(',').filter(m => MODS[m]));
  }
  if (nameInput && sp.get('name')) nameInput.value = sp.get('name').slice(0, 80);
  if (themeInput && sp.get('mascot')) themeInput.value = sp.get('mascot').slice(0, 80);
  if (langSelect) langSelect.value = state.lang;

  function syncButtons() {
    root.querySelectorAll('[data-b-goal]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-b-goal') === state.goal);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-b-goal') === state.goal ? 'true' : 'false');
    });
    root.querySelectorAll('[data-b-style]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-b-style') === state.style);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-b-style') === state.style ? 'true' : 'false');
    });
    root.querySelectorAll('[data-b-mod]').forEach(btn => {
      const on = state.mods.has(btn.getAttribute('data-b-mod'));
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function buildPrompt() {
    const L = state.lang;
    const g = GOALS[state.goal][L] || GOALS[state.goal].en;
    const s = STYLES[state.style][L] || STYLES[state.style].en;
    const customName = (nameInput?.value || '').trim();
    const customMascot = (themeInput?.value || '').trim();
    const customExtra = (extraInput?.value || '').trim();
    const modList = [...state.mods].map(k => `- ${MODS[k][L] || MODS[k].en}`).join('\n');

    if (L === 'zh-tw') {
      return [
        `請幫我打造一個 Meta Muse 空間${customName ? `：「${customName}」` : ''}。`,
        '',
        `【核心定位】`,
        `建立${g.core}。`,
        '',
        `【視覺風格】`,
        `- ${s}`,
        customMascot ? `- 主角／主題元素：${customMascot}` : null,
        '',
        `【必備功能與規格】`,
        modList || '- 手機與電腦自適應版面，互動直覺流暢。',
        customExtra ? `- 額外需求：${customExtra}` : null,
        '',
        `請先產出可立即互動的第一版，完成後告訴我可以怎麼微調版面或新增欄位！`,
      ].filter(x => x !== null).join('\n');
    }
    if (L === 'zh-cn') {
      return [
        `请帮我创建一个 Meta Muse 空间${customName ? `：“${customName}”` : ''}。`,
        '',
        `【核心目标】`,
        `打造${g.core}。`,
        '',
        `【视觉风格】`,
        `- ${s}`,
        customMascot ? `- 角色／主题元素：${customMascot}` : null,
        '',
        `【必备功能与规范】`,
        modList || '- 手机与桌面端自适应排版，交互清爽流畅。',
        customExtra ? `- 额外要求：${customExtra}` : null,
        '',
        `请先生成可直接交互的第一版，并告诉我下一步可以如何继续微调界面与功能！`,
      ].filter(x => x !== null).join('\n');
    }
    if (L === 'ja') {
      return [
        `Meta Muse のスペース${customName ? `「${customName}」` : ''}を作ってください。`,
        '',
        `【コンセプト】`,
        `${g.core}として構築してください。`,
        '',
        `【デザイン・雰囲気】`,
        `- ${s}`,
        customMascot ? `- キャラクター／モチーフ：${customMascot}` : null,
        '',
        `【必須機能・ルール】`,
        modList || '- スマホ優先で見やすく、サクサク動く構成にする。',
        customExtra ? `- 追加の要望：${customExtra}` : null,
        '',
        `まずはそのまま触って試せる第1版を作成し、次に調整しやすいカスタマイズ案も3つ提案してください。`,
      ].filter(x => x !== null).join('\n');
    }
    return [
      `Build me a Meta Muse Space${customName ? ` called "${customName}"` : ''}.`,
      '',
      `Core Concept:`,
      `Create ${g.core}.`,
      '',
      `Visual Style:`,
      `- ${s}.`,
      customMascot ? `- Character / Motif: ${customMascot}.` : null,
      '',
      `Required Features & Guardrails:`,
      modList || '- Mobile-first responsive layout with clean, joyful micro-interactions.',
      customExtra ? `- Extra requirement: ${customExtra}` : null,
      '',
      `Start with a clean, working v1 I can tap right away, and suggest 3 easy tweaks I can ask for next.`,
    ].filter(x => x !== null).join('\n');
  }

  function render() {
    syncButtons();
    if (outEl) outEl.textContent = buildPrompt();
  }

  root.addEventListener('click', (e) => {
    const gBtn = e.target.closest('[data-b-goal]');
    if (gBtn) { state.goal = gBtn.getAttribute('data-b-goal'); render(); return; }
    const sBtn = e.target.closest('[data-b-style]');
    if (sBtn) { state.style = sBtn.getAttribute('data-b-style'); render(); return; }
    const mBtn = e.target.closest('[data-b-mod]');
    if (mBtn) {
      const k = mBtn.getAttribute('data-b-mod');
      if (state.mods.has(k)) state.mods.delete(k); else state.mods.add(k);
      render();
    }
  });

  [nameInput, themeInput, extraInput].forEach(el => el && el.addEventListener('input', render));
  if (langSelect) {
    langSelect.addEventListener('change', () => {
      state.lang = langSelect.value;
      render();
    });
  }

  if (randomBtn) {
    const presets = [
      { goal: 'hakoniwa', style: 'pastel', mods: ['local', 'daynight', 'safety'], name: 'Floating Cat Library Island', mascot: 'sleepy black cat with lantern' },
      { goal: 'travel', style: 'y2k', mods: ['local', 'widget', 'shared', 'safety'], name: 'Kyoto 5-Day Arcade Quest', mascot: 'pixel shiba tour guide' },
      { goal: 'study', style: 'stationery', mods: ['local', 'streak', 'sfx', 'csv', 'safety'], name: 'Daily 10-Word Spark Desk', mascot: 'cheering mochi bunny' },
      { goal: 'trpg', style: 'pixel', mods: ['local', 'sfx', 'csv', 'safety'], name: 'Pocket Tavern TRPG', mascot: 'owl game master' },
      { goal: 'dashboard', style: 'dark', mods: ['local', 'widget', 'csv', 'safety'], name: 'Sub-100 Marathon HQ', mascot: '' },
      { goal: 'room', style: 'pastel', mods: ['local', 'widget', 'daynight', 'safety'], name: 'Rainy Attic Study Room', mascot: 'calico cat by the window' },
    ];
    randomBtn.addEventListener('click', () => {
      const pick = presets[Math.floor(Math.random() * presets.length)];
      state.goal = pick.goal;
      state.style = pick.style;
      state.mods = new Set(pick.mods);
      if (nameInput) nameInput.value = pick.name;
      if (themeInput) themeInput.value = pick.mascot;
      render();
      try { if (typeof window.gtag === 'function') window.gtag('event', 'builder_random', { goal: pick.goal }); } catch {}
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const params = {
        goal: state.goal,
        style: state.style,
        mods: [...state.mods].join(','),
        lang: state.lang,
      };
      const nVal = (nameInput?.value || '').trim().slice(0, 80);
      const mVal = (themeInput?.value || '').trim().slice(0, 80);
      if (nVal) params.name = nVal;
      if (mVal) params.mascot = mVal;
      const q = new URLSearchParams(params);
      const shareUrl = `${window.location.origin}${window.location.pathname}?${q.toString()}`;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
      try { if (typeof window.gtag === 'function') window.gtag('event', 'builder_share', { goal: state.goal, style: state.style }); } catch {}
      shareBtn.textContent = shareBtn.getAttribute('data-copied-label') || 'Copied!';
      setTimeout(() => { shareBtn.textContent = shareBtn.getAttribute('data-orig-label') || 'Copy recipe link'; }, 1800);
    });
  }

  render();
})();
