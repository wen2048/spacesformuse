// Real community FAQs for top high-intent Space detail pages (emits FAQPage JSON-LD)
// Directly answers recurring questions seen on Threads, blog posts, and GitHub.

export const SPACE_FAQS = {
  'muse-talk': {
    en: [
      { q: 'Does muse-talk use real-time video generation?', a: 'No. It pre-generates 10 distinct expression images for your character and swaps them based on conversation tone, keeping latency and compute cost low.' },
      { q: 'Which devices support voice calls on muse-talk?', a: 'Per the author’s write-up, Android handles voice calls normally, Mac Chrome is limited to text input with voice reply (mic permission constraint), and iPhone is unverified.' },
      { q: 'What languages does muse-talk support?', a: 'It primarily supports Japanese dialogue today, though the architecture and Skill workflow can inspire multilingual remixes.' },
      { q: 'Can I interrupt the character mid-sentence?', a: 'No — barge-in interruption is not currently supported, and the demo video trims real reply wait times.' },
    ],
    'zh-tw': [
      { q: 'muse-talk 是用即時影片生成嗎？', a: '不是。它預先生成 10 張不同表情圖，再依對話情緒在前端即時切換，大幅降低運算成本。' },
      { q: '哪些裝置可以正常語音通話？', a: '依作者公開說明：Android 可正常語音通話；Mac Chrome 受麥克風權限限制僅支援打字輸入＋聽語音回覆；iPhone 尚未驗證。' },
      { q: '支援中文語音對話嗎？', a: '目前主要支援日語對話，但整套 Skill 封裝架構可以作為其他語言角色的參考。' },
      { q: '支援邊說邊打斷嗎？', a: '目前不支援語音打斷，且官方示範影片有縮短實際回覆等待時間。' },
    ],
    'zh-cn': [
      { q: 'muse-talk 是实时视频生成吗？', a: '不是。它预先生成 10 张不同表情图，根据聊天情绪在前端切换，大幅降低成本。' },
      { q: '哪些设备能正常语音通话？', a: '按作者公开说明：Android 可正常语音通话；Mac Chrome 受麦克风权限限制仅支持打字输入＋听语音回复；iPhone 尚未验证。' },
      { q: '支持中文吗？', a: '目前主要支持日语对话，但 Skill 封装思路可以借鉴到其他语言伴侣或面试官上。' },
      { q: '支持语音打断吗？', a: '不支持语音打断，演示视频中也缩短了实际回复等待时间。' },
    ],
    ja: [
      { q: 'リアルタイム動画生成を使っていますか？', a: 'いいえ。事前生成した10枚の表情画像を会話トーンで切り替える方式で、コストを大幅に抑えています。' },
      { q: 'どの端末で通話できますか？', a: '作者の説明では Android は通話可能、Mac Chrome はマイク権限の制約で文字入力＋音声再生のみ、iPhone は未検証です。' },
      { q: '対応言語は？', a: '主に日本語会話に対応しています。' },
      { q: '話している途中の割り込みはできますか？', a: '非対応です。またデモ動画は実際の待ち時間を短縮しています。' },
    ],
  },
  'ai-mini-phone': {
    en: [
      { q: 'Was the viral AI Mini Phone built 100% inside Muse Spaces?', a: 'The Threads creator did not explicitly confirm whether every component runs solely inside Muse Spaces, so treat our prompt as a community-inspired way to recreate the vibe.' },
      { q: 'Do I need to write code to make a mini phone UI?', a: 'No — describing the home screen apps, chat view, virtual wallet, and pastel theme in natural language gives you a great starting prototype.' },
    ],
    'zh-tw': [
      { q: 'Threads 上爆紅的 AI 小手機完全是用 Spaces 做的嗎？', a: '原作者並未明確說明是否 100% 只透過 Spaces 完成，因此我們提供的指令是幫你重現類似體驗的社群靈感起點。' },
      { q: '做這種模擬手機桌面需要寫程式嗎？', a: '不需要，直接描述主畫面 App、角色私訊與虛擬錢包，就能先生成互動原型再慢慢微調。' },
    ],
    'zh-cn': [
      { q: '爆火的 AI 小手机完全是用 Spaces 做的吗？', a: '原作者未明确说明是否 100% 仅用 Spaces 实现，本站提供的是帮你复刻类似体验的社区灵感起始指令。' },
      { q: '做模拟手机桌面需要写代码吗？', a: '不需要，直接用自然语言描述主屏图标、私信与钱包即可生成原型。' },
    ],
    ja: [
      { q: '元投稿は完全に Spaces 単体で作られたものですか？', a: '作者による明記はないため、当サイトのスタータープロンプトは似た体験を再現するための参考案です。' },
      { q: 'コードを書かずに作れますか？', a: 'はい。ホーム画面のアプリ構成・DM・残高・配色を文章で伝えるだけで試作できます。' },
    ],
  },
  'anime-workboard': {
    en: [
      { q: 'Is the character voice real-time or pre-recorded?', a: 'Commenters on Threads asked this exact question, and the creator did not publish full audio/animation specs. In your own build, start with pre-generated blinking/expression frames and optional short audio clips.' },
      { q: 'Can this combine real work tasks with a companion?', a: 'Yes — keeping the character in a calm corner card while giving 80% of the canvas to kanban tasks and reports keeps it fun without hurting focus.' },
    ],
    'zh-tw': [
      { q: '留言區最常問：聲音是預錄還是即時生成的？', a: '原作者未公開完整的動畫與語音架構。自己復刻時，建議先用「眨眼／待機微動態圖＋鼓勵氣泡」開始，最穩定也最好看。' },
      { q: '結合二次元角色會不會影響工作專注？', a: '只要把角色固定在角落小卡、主要版面留給三欄看板與日報摘要，就能兼顧療癒感與實用性。' },
    ],
    'zh-cn': [
      { q: '评论区最常问：声音是预录还是实时合成？', a: '原作者未公开完整技术细节。自己复刻时，建议先用“眨眼微动态切换＋鼓励气泡”起步，稳定又轻量。' },
      { q: '加角色会不会分散注意力？', a: '把角色放在角落小卡片，主区域留给看板和日报周报，既治愈又高效。' },
    ],
    ja: [
      { q: '音声は事前録音ですか？リアルタイムですか？', a: '元投稿では詳細非公開です。自分で作るなら、まずまばたき風の画像切替＋吹き出しから始めると安定します。' },
      { q: '仕事用の実用性はありますか？', a: 'キャラを隅に小さく配置し、広い領域をカンバンと日報/週報に使えば実務と癒やしを両立できます。' },
    ],
  },
  'idol-korean-study': {
    en: [
      { q: 'What did the creator actually reply when asked for the prompt?', a: 'They explained it is simple: tell Muse what you want to learn, your current level, and upload a few photos you like to decorate the space.' },
      { q: 'Can I turn it into a different language?', a: 'Yes — swap Korean/Hangul for Japanese, English, Spanish, or French inside the starter prompt.' },
    ],
    'zh-tw': [
      { q: '原作者回覆網友「求指令」時怎麼說？', a: '其實很簡單：告訴 Muse 你想學什麼、目前程度，再上傳幾張喜歡的圖片做裝飾即可。' },
      { q: '可以改成學日文或英文嗎？', a: '完全可以，只要把指令裡的「韓語／韓文字母」換成你想學的語言即可。' },
    ],
    'zh-cn': [
      { q: '原作者回复“求指令”时怎么说？', a: '方法很简单：告诉 Muse 你想学什么、目前基础，再上传几张喜欢的图片做装饰。' },
      { q: '可以改成学日语或英语吗？', a: '完全可以，直接把指令中的语言和目标替换即可。' },
    ],
    ja: [
      { q: '作者本人は作り方をどう答えていましたか？', a: '「学びたい内容と現在のレベルを伝え、好きな画像を数枚アップロードして飾るだけ」と返信されています。' },
      { q: '韓国語以外の語学にも使えますか？', a: 'はい。プロンプト内の言語名を英語・中国語などに変えるだけで流用できます。' },
    ],
  },
  'bunny-vocab-pet': {
    en: [
      { q: 'Can I import my own vocabulary list?', a: 'Yes — ask Muse to include a paste box or CSV import so you can study your exact textbook or exam list.' },
      { q: 'Does it work for subjects other than languages?', a: 'Definitely! Swap flashcards for anatomy terms, coding syntax, music theory, or certification Q&A.' },
    ],
    'zh-tw': [
      { q: '可以匯入我自己的單字表嗎？', a: '可以，在指令中加上「提供文字貼上或 CSV 匯入單字功能」，就能背你自己的考科清單。' },
      { q: '除了語言還能用來背什麼？', a: '證照題庫、程式語法、樂理或醫護名詞都能直接套用「答題餵兔子」機制。' },
    ],
    'zh-cn': [
      { q: '可以导入自己的单词表吗？', a: '可以，在指令里要求增加文本框或 CSV 导入，就能复习你的专属词库。' },
      { q: '除了语言还能背什么？', a: '考证题库、代码语法、专业名词都能套用“答题喂兔子”机制。' },
    ],
    ja: [
      { q: '自分の単語リストを読み込めますか？', a: 'はい。テキスト貼り付けや CSV 読み込み欄を追加するよう指示できます。' },
      { q: '語学以外にも使えますか？', a: '資格試験の暗記カードや専門用語など、どんな反復学習にも応用できます。' },
    ],
  },
  'island-sandbox-world': {
    en: [
      { q: 'Is real-time weather sync required?', a: 'No — include manual Morning / Sunny / Sunset / Night / Rain toggles so the cozy mood works even without location access.' },
      { q: 'Should I build it in 3D or isometric 2D?', a: 'Isometric 2D/SVG/CSS loads much faster on phones and gives the same charming miniature island vibe with zero GPU lag.' },
    ],
    'zh-tw': [
      { q: '一定要開定位同步天氣嗎？', a: '不一定，建議保留「晨光／晴天／夕陽／星夜／雨天」手動切換按鈕，不用定位也有好氛圍。' },
      { q: '用真 3D 還是 2.5D 等角插畫比較好？', a: '手機上用 2.5D 等角插畫通常載入更快更省電，視覺質感同樣很迷人。' },
    ],
    'zh-cn': [
      { q: '必须开启定位同步天气吗？', a: '不必，建议同时提供“晨光／晴天／夕阳／星夜／雨天”手动切换按钮。' },
      { q: '真 3D 和 2.5D 等角视图哪个更稳？', a: '移动端用 2.5D 等角插画加载更快、功耗更低，同样拥有微缩岛屿氛围。' },
    ],
    ja: [
      { q: '位置情報での天気連動は必須ですか？', a: 'いいえ。朝・晴れ・夕暮れ・夜・雨の手動切替ボタンを用意するとどこでも楽しめます。' },
      { q: '3D と 2.5D クォータービューどちらが良い？', a: 'スマホで軽快に動く 2.5D イラスト風なら、見た目と快適さを両立できます。' },
    ],
  },
};
