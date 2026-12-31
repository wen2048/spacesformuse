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
  'interactive-muse-buddy': {
    en: [
      { q: 'Is this a good first Muse Space for beginners?', a: 'Yes — it runs in a single view with zero external APIs or sensors. Start with one character orb, 4 expressions, and a time-of-day greeting.' },
      { q: 'How can I make the companion feel more expressive without video?', a: 'Pair subtle CSS floating/breathing keyframes with 4–6 pre-generated reaction images that swap when tapped or replied to.' },
    ],
    'zh-tw': [
      { q: '這是最適合新手的第一個 Muse 空間嗎？', a: '非常適合！單一畫面、不需任何外部 API 或權限，先放一個角色搭配 4 種表情與早晚問候就能完成。' },
      { q: '不用影片也能讓角色看起來生動嗎？', a: '可以，用 CSS 呼吸微動畫搭配 4～6 張點擊切換表情圖，就能做出很療癒的手感。' },
    ],
    'zh-cn': [
      { q: '这适合作为新手的第一个 Muse 空间吗？', a: '非常适合！单画面、零外部接口依赖，先做一个小角色搭配 4 种表情与早晚问候就能跑通。' },
      { q: '不做视频怎么让角色显得生动？', a: '用 CSS 呼吸浮动动画加上 4–6 张点击切换的表情图片，轻量又治愈。' },
    ],
    ja: [
      { q: '初めての Muse スペース作りに向いていますか？', a: 'はい。外部 API やセンサー不要の1画面構成なので、最初の相棒アプリにぴったりです。' },
      { q: '動画なしで動きを出すコツは？', a: 'CSS のふわふわ揺れる動きと4〜6枚の表情切替だけで、十分かわいく反応します。' },
    ],
  },
  'pink-muse-cat-nest': {
    en: [
      { q: 'Can I replace the mochi cat with my own pet?', a: 'Yes — upload 1–2 photos of your real pet and ask Muse to keep the pastel-pink room style while matching your pet’s colors.' },
      { q: 'Does it include a cozy night mode?', a: 'Our starter prompt includes a warm night-lamp toggle that dims the pink room and adds gentle glowing fairy lights.' },
    ],
    'zh-tw': [
      { q: '可以把貓咪糰子換成自家主子嗎？', a: '可以！附上 1～2 張自家寵物照片，請 Muse 維持粉彩房間配色並套用寵物的毛色特徵。' },
      { q: '可以加夜燈或睡前模式嗎？', a: '我們的起始指令已內建小夜燈切換，晚上打開會切換成暖黃串燈氛圍。' },
    ],
    'zh-cn': [
      { q: '能把猫咪团子换成自家宠物吗？', a: '可以！上传 1–2 张宠物照片，让 Muse 在保持粉色房间画风的前提下还原毛色特征。' },
      { q: '支持夜灯模式吗？', a: '起始指令已内置夜灯开关，夜晚打开会切换成暖黄串灯氛围。' },
    ],
    ja: [
      { q: 'もち猫をうちのペットに変えられますか？', a: 'はい。写真を1〜2枚添付して「パステル部屋のテイストのまま色柄だけ合わせて」と指示できます。' },
      { q: 'おやすみモードは作れますか？', a: 'スタータープロンプトに夜ランプ切替を組み込んであるので、寝る前の癒やし画面にもなります。' },
    ],
  },
  'muse-travel-log': {
    en: [
      { q: 'How is this different from the Y2K Travel Dashboard?', a: 'Travel Log focuses on calm post-trip memories, postcards, and passport stamps; Y2K Travel Dashboard turns upcoming trips into playable itinerary levels with weather and budgets.' },
      { q: 'Can I add photos for each day of the trip?', a: 'Yes — include an optional local photo slot per day stop so memories stay organized chronologically.' },
    ],
    'zh-tw': [
      { q: '這跟 Y2K 旅遊遊戲機有什麼不同？', a: '旅行紀錄手冊偏向溫柔的明信片回憶與印章整理；Y2K 旅遊儀表板則是行前倒數、天氣穿搭與任務闖關。' },
      { q: '可以每天附照片嗎？', a: '可以，在指令中加上每日時間軸的相片欄位即可按順序保存回憶。' },
    ],
    'zh-cn': [
      { q: '它和 Y2K 旅游仪表盘有什么区别？', a: '旅行记录手册偏治愈系明信片和印章归档；Y2K 旅游游戏机主打行前倒计时、天气穿搭和关卡式日程。' },
      { q: '支持每天配照片吗？', a: '支持，在起始指令里保留照片槽位即可按日程整理。' },
    ],
    ja: [
      { q: 'Y2K 旅行ダッシュボードとの違いは？', a: '旅行ログは旅の思い出・ポストカード記録向け、Y2K 旅行機は出発前の行程・天気・予算をゲーム化するツールです。' },
      { q: '日ごとの写真枠を追加できますか？', a: 'はい。タイムライン各日に写真スロットを設けると振り返りが楽しくなります。' },
    ],
  },
  'foodie-map': {
    en: [
      { q: 'Can Muse organize saved restaurants by neighborhood?', a: 'Yes — ask for filter tags by district, price tier, cuisine, and a “Want to Go vs. Visited” toggle.' },
      { q: 'Is the interactive map automatic or list-based?', a: 'Starting with a clean card list + Google/Apple Maps quick links works reliably everywhere even without map API keys.' },
    ],
    'zh-tw': [
      { q: '可以依捷運站或商圈分類口袋名單嗎？', a: '可以，加上區域、價位、料理類型標籤與「想去／已踩點」切換最實用。' },
      { q: '沒有地圖 API 金鑰也能做美食地圖嗎？', a: '可以！先用卡片清單搭配一鍵開啟 Google Maps 連結，零金鑰就能在手機順暢使用。' },
    ],
    'zh-cn': [
      { q: '能按商圈或地铁站分类餐厅吗？', a: '可以，搭配区域、人均、菜系标签和“想去／已打卡”切换非常方便。' },
      { q: '没有地图 API Key 也能做吗？', a: '完全可以，用分类卡片＋一键跳转地图链接最轻快稳定。' },
    ],
    ja: [
      { q: 'エリアや予算ごとに絞り込めますか？', a: 'はい。駅・ジャンル・価格帯タグと「行きたい／訪問済み」トグルを付けると便利です。' },
      { q: '地図 API キーがなくても作れますか？', a: 'はい。カード一覧＋地図アプリへのワンタップリンクならキー不要ですぐ動きます。' },
    ],
  },
  'star-talent-agency': {
    en: [
      { q: 'Can I turn my own OC or mascot into an idol agency game?', a: 'Yes — original characters work great and are completely safe to share publicly as web copies.' },
      { q: 'What gameplay loops keep idle agency Spaces fun?', a: 'Pair training stats (Vocal / Dance / Charm) with fan-count milestones, tiny random events, and unlockable concert outfits.' },
    ],
    'zh-tw': [
      { q: '可以用自己的原創角色開經紀公司嗎？', a: '當然可以！而且用原創角色更方便日後使用「發布到網頁」分享給朋友玩。' },
      { q: '放置經營怎麼做才耐玩？', a: '加上歌唱／舞蹈／魅力數值、隨機通告事件與演唱會造型解鎖，玩起來更有成就感。' },
    ],
    'zh-cn': [
      { q: '能用原创角色做经纪公司吗？', a: '非常推荐，原创角色后续公开分享网页时也更安心。' },
      { q: '放置养成怎么增加趣味性？', a: '加入声乐／舞蹈／魅力属性、随机通告事件与演出服装解锁即可。' },
    ],
    ja: [
      { q: 'オリジナルキャラで事務所経営できますか？', a: 'はい。Web 公開する場合もオリジナル設定なら権利面で安心です。' },
      { q: '放置ゲームを楽しくするコツは？', a: 'ボーカル/ダンス/魅力のパラメータ、ランダムお仕事イベント、衣装解放を組み合わせるのが定番です。' },
    ],
  },
  'idol-voice-korean': {
    en: [
      { q: 'Should copyrighted voice recordings be published publicly?', a: 'Keep any personal voice references strictly private. For public web copies, swap to browser TTS or your own recorded audio.' },
      { q: 'How does slow-speed playback help beginners?', a: 'Switching between 0.75× and 1.0× playback makes Hangul batchim linking much easier to catch.' },
    ],
    'zh-tw': [
      { q: '偶像聲音素材可以公開分享網頁嗎？', a: '建議僅限私人空間自行練習；公開分享時請改用瀏覽器語音合成或原創授權音檔。' },
      { q: '為什麼要加慢速播放切換？', a: '初學者聽韓文連音變化時，用 0.75 倍與原速交替聽最容易聽懂。' },
    ],
    'zh-cn': [
      { q: '偶像录音适合公开发布吗？', a: '仅建议个人私密学习使用；公开分享请替换为浏览器语音合成或原创授权音频。' },
      { q: '慢速播放对新手有什么帮助？', a: '在 0.75 倍速与正常语速之间切换，更容易听清韩语连音规则。' },
    ],
    ja: [
      { q: '音声素材の公開共有は注意が必要ですか？', a: 'はい。第三者の音声は個人利用にとどめ、Web 公開時はブラウザ音声や自作音源に差し替えてください。' },
      { q: 'ゆっくり再生機能のメリットは？', a: '0.75倍速と通常速度を切り替えることで、韓国語の連音変化を聞き取りやすくなります。' },
    ],
  },
  'custom-expense-tracker': {
    en: [
      { q: 'Where is my spending data saved?', a: 'For personal trackers generated as standalone HTML Spaces, entries stay in your browser localStorage unless you explicitly connect a backend or export CSV.' },
      { q: 'Can I customize categories and currency?', a: 'Yes — simply specify TWD, JPY, USD, or CNY plus your exact spending buckets right inside the starter prompt.' },
    ],
    'zh-tw': [
      { q: '記帳資料會存放在哪裡？', a: '一般單頁 HTML 空間預設儲存在你的瀏覽器本機（localStorage），建議定期加上「匯出 CSV」按鈕備份。' },
      { q: '可以改成台幣／日圓或自訂分類嗎？', a: '可以，直接在起始指令裡註明幣別與你常花的分類即可。' },
    ],
    'zh-cn': [
      { q: '记账数据保存在哪？', a: '单页 HTML 空间默认存在浏览器本地（localStorage），建议让 Muse 补一个“导出 CSV”方便备份。' },
      { q: '能改币种和分类吗？', a: '可以，在指令里直接写明币种和你的日常消费类目即可。' },
    ],
    ja: [
      { q: '家計簿データはどこに保存されますか？', a: '単一 HTML 構成ではブラウザの localStorage に保存されます。CSV 書き出しボタンを付けておくと安心です。' },
      { q: '通貨やカテゴリは変更できますか？', a: 'はい。プロンプト内で日本円・外貨やよく使う費目を指定できます。' },
    ],
  },
  'tarot-reading-space': {
    en: [
      { q: 'Can I try it right away without Muse?', a: 'Yes! Click “Try Live Demo” on this page to draw a daily tarot card directly in your browser (for entertainment & reflection).' },
      { q: 'Can I swap the deck art or card meanings?', a: 'Definitely — paste your own affirmation deck or upload custom illustrations to create a completely unique reflection tool.' },
    ],
    'zh-tw': [
      { q: '沒有 Muse 也能先體驗塔羅空間嗎？', a: '可以！直接點本頁的「立即線上試玩」就能在瀏覽器抽一張每日牌卡（僅供娛樂與自我覺察）。' },
      { q: '能換成自己的肯定句卡組嗎？', a: '可以，只要在指令中提供你的牌義清單即可客製專屬卡牌。' },
    ],
    'zh-cn': [
      { q: '没有 Muse 也能先玩吗？', a: '可以！点击本页“立即在线试玩”即可直接抽每日牌卡（仅供娱乐与自我反思）。' },
      { q: '能换成自己的金句牌组吗？', a: '可以，把你的牌义文案放进提示词即可轻松定制。' },
    ],
    ja: [
      { q: 'Muse がなくても試せますか？', a: 'はい。「ライブデモを試す」からそのままブラウザで今日の1枚を引けます（エンタメ用）。' },
      { q: 'カードの内容をオリジナルにできますか？', a: 'はい。アファメーションや自作の絵柄リストに差し替えるだけで独自デッキが作れます。' },
    ],
  },
  'xiangqi-battle-chess': {
    en: [
      { q: 'Does Battle Xiangqi require external sprites or audio files?', a: 'No — all pixel animations and synthesized battle sound effects are rendered directly inside the self-contained Muse Space.' },
      { q: 'Can two people play on the same device?', a: 'Yes! It includes both local pass-and-play and 4 AI difficulty levels with saved Chinese notation move logs.' },
    ],
    'zh-tw': [
      { q: '動態像素象棋需要額外下載圖片或音效檔嗎？', a: '不需要，所有像素角色動畫與合成音效都在單一 Space 內即時繪製產生。' },
      { q: '支援雙人同機對戰嗎？', a: '支援！同時內建 4 段 AI 與雙人模式，並自動記錄中文棋譜。' },
    ],
    'zh-cn': [
      { q: '需要额外加载图片或音频素材吗？', a: '不需要，像素动画和战斗音效均在单个 Space 内实时生成。' },
      { q: '支持双人同机对战吗？', a: '支持，同时内置 4 档 AI 对手和中文棋谱存档。' },
    ],
    ja: [
      { q: '外部の画像・音声ファイルは必要ですか？', a: 'いいえ。ドット絵アニメも効果音も単一スペース内で完結して生成されます。' },
      { q: '2人対戦はできますか？', a: 'はい。同端末2人対戦と4段階 AI、棋譜保存に対応しています。' },
    ],
  },
  'muse-two-spaces': {
    en: [
      { q: 'Does Space Cleanup delete Spaces automatically?', a: 'No — always review and confirm any cleanup list before allowing Muse to archive or delete unused Spaces.' },
      { q: 'What is included in the Capability Dashboard?', a: 'It organizes your active Muse abilities and shortcuts in one overview panel, built from open-source code inside github.com/louissslx/muse-two-spaces.' },
    ],
    'zh-tw': [
      { q: '空間清理工具會自動刪掉我的東西嗎？', a: '不會，執行任何整理或刪除前務必先人工確認保留清單。' },
      { q: '能力庫儀表板是什麼？', a: '把你常用且已啟用的 Muse 能力集中列出成總覽面板，方便快速呼叫管理。' },
    ],
    'zh-cn': [
      { q: '空间清理工具会自动删除空间吗？', a: '不会，执行任何清理或删除前请务必人工确认清单。' },
      { q: '能力库仪表盘有什么用？', a: '把常用和已启用的 Muse 能力集中展示，方便快速查阅和管理。' },
    ],
    ja: [
      { q: '自動でスペースを削除してしまいますか？', a: 'いいえ。削除・整理操作の前には必ず対象リストを確認してください。' },
      { q: '能力ライブラリダッシュボードとは？', a: '自分の Muse で使える機能を一覧化して管理できる実用パネルです。' },
    ],
  },
  'doujin-sales-manager': {
    en: [
      { q: 'Does my CSV sales file get uploaded anywhere?', a: 'By design, the browser parses your CSV locally so your booth numbers stay private; verify exact setup in the GitHub repo README.' },
      { q: 'Can non-doujin indie sellers reuse this blueprint?', a: 'Yes — swap convention names for craft markets, Etsy shops, or pop-up events.' },
    ],
    'zh-tw': [
      { q: 'CSV 銷售報表會上傳到外部伺服器嗎？', a: '設計採瀏覽器本機解析，建議依 GitHub README 確認欄位格式與執行方式。' },
      { q: '非同人社團的小攤主也能套用嗎？', a: '可以，把展會場次改成市集、蝦皮或快閃店活動即可分析。' },
    ],
    'zh-cn': [
      { q: 'CSV 销售文件会上传吗？', a: '支持浏览器本地解析以保护营收隐私；具体字段格式见 GitHub README。' },
      { q: '非漫展小店也能用吗？', a: '可以，把场次替换成市集、网店活动或快闪店即可。' },
    ],
    ja: [
      { q: '売上 CSV は外部に送信されますか？', a: 'ブラウザ上でのローカル解析を前提にしています。詳細は GitHub の README をご確認ください。' },
      { q: '同人以外の小規模販売でも使えますか？', a: 'はい。ハンドメイドマルシェや EC ショップの売上集計にもそのまま応用できます。' },
    ],
  },
  'pomodoro-focus-buddy': {
    en: [
      { q: 'Is the Pomodoro Focus Buddy free to play without signing in?', a: 'Yes — it is an original template built by Spaces for Muse. Click “Try Live Demo” to start a 25/5/15 session right away with localStorage stats.' },
      { q: 'Can I turn it into a custom character timer in Muse?', a: 'Copy the starter prompt on this page into Meta Muse and swap the mascot, colors, or chime style.' },
    ],
    'zh-tw': [
      { q: '需要登入或 Muse 帳號才能用嗎？', a: '不用！這是 Spaces for Muse 原創的可玩範本，點「立即線上試玩」就能在瀏覽器開啟 25/5/15 計時器並保存紀錄。' },
      { q: '想換成自己的吉祥物怎麼做？', a: '複製本頁起始指令貼進 Meta Muse，把角色描述與配色改成你喜歡的風格即可。' },
    ],
    'zh-cn': [
      { q: '需要登录或 Muse 账号才能体验吗？', a: '不需要！这是本站原创可玩模板，点击“立即在线试玩”即可开启 25/5/15 计时器并记录今日专注次数。' },
      { q: '如何改成自己的角色？', a: '复制本页起始指令进 Meta Muse，替换角色外貌与配色即可二创。' },
    ],
    ja: [
      { q: 'ログイン不要で今すぐ使えますか？', a: 'はい。当サイトオリジナルのテンプレートなので、「ライブデモを試す」からすぐ 25/5/15 タイマーを開始できます。' },
      { q: '自分の好きなキャラに変更できますか？', a: 'スタータープロンプトを Meta Muse にコピーして、マスコットや配色を自由に書き換えられます。' },
    ],
  },
  'virtual-ai-company': {
    en: [
      { q: 'Do I really need to create 139 agents all at once?', a: 'No — start with 5–8 core roles (CEO, Designer, Research, Ops, Finance) with employee ID cards and a company intranet board, then expand departments whenever you want.' },
      { q: 'What makes a Virtual AI Company Space feel authentic?', a: 'Consistent visual ID badges, an org-chart directory, weekly department standup logs, and playful team photos or company event banners.' },
      { q: 'Can this be used for real solo-founder work?', a: 'Yes! Assigning distinct roles and system instructions to different tabs (e.g., Content Lead, QA Reviewer, Analyst) helps structure solo workflows cleanly.' },
    ],
    'zh-tw': [
      { q: '一定要一次生出 139 個員工嗎？', a: '不用！建議先從 5～8 位核心角色（設計、研究、營運、財務、客服）搭配工牌與公司內網頁面開始，之後想擴編再慢慢加部門。' },
      { q: '怎麼做才會有「真實虛擬公司」的代入感？', a: '統一風格的員工證、組織架構圖、部門週報看板，再加上員工生活照與虛擬團建公告牆，沉浸感馬上拉滿。' },
      { q: '一人公司或創作者真的能拿來辦公嗎？', a: '可以！把不同角色分工成獨立分頁（選題編輯、文案校對、數據復盤），很適合當個人工作總部。' },
    ],
    'zh-cn': [
      { q: '必须一口气建 139 个 AI 员工吗？', a: '完全不必！先从 5–8 个核心岗位（设计、调研、运营、财务、客服）配上工牌和公司内网起步，按需慢慢扩编更稳。' },
      { q: '怎么让“虚拟 AI 公司”更有代入感？', a: '给角色统一设计工牌、组织架构、部门周报与团建公告板，视觉上瞬间像一家真实运转的迷你工作室。' },
      { q: '独立开发者或一人公司真能拿来用吗？', a: '能！把不同岗位拆分到对应职责模块，正好可以管理日常内容、调研与任务复盘。' },
    ],
    ja: [
      { q: '最初から139人全員を作る必要がありますか？', a: 'いいえ。まずはデザイン・リサーチ・広報・経理など5〜8人のコアチームと社員証・社内ポータルから始め、少しずつ増やすのがおすすめです。' },
      { q: '本物の会社っぽく見せるコツは？', a: '統一デザインの社員証、部署一覧、週次レポートボード、社内イベント告知パネルを組み合わせると一気に世界観が出ます。' },
      { q: '一人法人や個人作業にも使えますか？', a: 'はい。役割ごとにタブや担当プロンプトを分けておくと、個人ワークスペースとしても整理しやすくなります。' },
    ],
  },
  'y2k-travel-dashboard': {
    en: [
      { q: 'Can I adapt this Y2K Travel Arcade for any city besides Busan?', a: 'Yes — swap the dates, city, weather location, and 5 day levels in the starter prompt for Tokyo, Seoul, Taipei, Paris, or a weekend road trip.' },
      { q: 'Can friends edit the same travel dashboard together?', a: 'With Meta’s December 2026 Shared Spaces feature, you can invite travel buddies to collaborate on one itinerary Space instead of passing screenshots around.' },
    ],
    'zh-tw': [
      { q: '可以把釜山改成東京、首爾或歐洲行程嗎？', a: '完全可以！只要把起始指令裡的日期、城市與 5 天關卡換成你的目的地與景點清單即可。' },
      { q: '可以跟同行旅伴一起編輯這份旅遊儀表板嗎？', a: '搭配 Meta 2026/12 新推出的 Shared Spaces 共享空間功能，就能直接邀請旅伴共同維護同一份行程與預算！' },
    ],
    'zh-cn': [
      { q: '可以把釜山换成东京、首尔或国内游吗？', a: '完全可以！直接替换起始指令里的天数、城市和关卡景点即可生成专属攻略仪。' },
      { q: '能和同行朋友一起维护这份行程吗？', a: '配合 Meta 2026 年 12 月推出的 Shared Spaces 共享空间功能，可以直接邀请旅伴共同编辑日程和预算。' },
    ],
    ja: [
      { q: '釜山以外の旅行先にも流用できますか？', a: 'はい。プロンプト内の都市名・日程・ステージ数を東京・ソウル・欧州などに書き換えるだけで流用できます。' },
      { q: '同行メンバーと共同編集できますか？', a: '2026年12月発表の Shared Spaces（共有スペース）機能を使えば、グループ旅行のしおりを一緒に管理できます。' },
    ],
  },
  'junior-high-vocab-2000': {
    en: [
      { q: 'Can I test the real Junior High 2000 Vocab site without a Muse account?', a: 'Yes — click “Try Live Demo” to open the creator’s published muse.ai web copy directly in your browser. All quiz history stays locally in your browser.' },
      { q: 'How do I replace the 2,000 words with my own textbook PDF?', a: 'Copy the creator’s verbatim prompt on this page, attach or link your own PDF study sheet, and adjust the daily word target (e.g., 10 or 20 words/day).' },
    ],
    'zh-tw': [
      { q: '沒有 Muse 帳號也能直接用「國中單字王 2000」嗎？', a: '可以！直接點本頁的「立即線上試玩」就能開啟原作者公開的 muse.ai 網頁，測驗進度與錯題本會自動存在你自己的瀏覽器。' },
      { q: '怎麼換成我自己的 PDF 講義或考卷？', a: '複製本頁公開的原作者完整指令，把第一句教材連結換成你的 PDF 檔案即可生成專屬複習站。' },
    ],
    'zh-cn': [
      { q: '没有 Muse 账号也能直接体验这个单词网站吗？', a: '可以！点击“立即在线试玩”直达原作者公开的 muse.ai 网页，进度与错题记录保存在各自浏览器本地。' },
      { q: '如何换成自己的四六级／雅思 PDF 词表？', a: '直接复制本页原作者公开的完整指令，将教材文件链接替换为你自己的 PDF 即可。' },
    ],
    ja: [
      { q: 'Muse アカウントなしでも試せますか？', a: 'はい。「ライブデモを試す」から作者公開の muse.ai ページをそのまま開け、学習記録はブラウザに保存されます。' },
      { q: '自分の PDF 教材に差し替える方法は？', a: 'このページの原文プロンプトをコピーし、教材リンク部分を自分の PDF に差し替えて Muse に渡すだけです。' },
    ],
  },
};
