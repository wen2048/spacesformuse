# Spaces for Muse (`spacesformuse.com`)

一個**零依賴、多語系、SEO 友善**的 Muse Spaces 靈感牆與可復刻範本社區（Pinterest 瀑布流風格）。  
專為推送到 GitHub 並部署至 **Cloudflare Pages** 設計。

> **免責聲明**：本站為非官方社群網站，與 Meta Platforms, Inc. 無任何關聯。「Muse」與「Muse Spaces」商標屬於其各自擁有者。

## ✨ 特色

- **4 種完整語言與獨立 SEO 路徑**：English (`/`)、繁體中文 (`/zh-tw/`)、简体中文 (`/zh-cn/`)、日本語 (`/ja/`)，全站內建 `hreflang`、`canonical`、OpenGraph、Twitter Card 與 `JSON-LD` 結構化資料。
- **零外部相依（Zero Dependencies）**：僅使用 Node.js 內建模組建置，`npm run build` 毫秒級產出純靜態 HTML 至 `dist/`，不依賴 `npm install`。
- **Pinterest 瀑布流探索體驗**：即時搜尋（快捷鍵 `/`）、分類篩選、類型篩選、排序、深淺色主題切換、瀏覽器本機收藏牆（`localStorage`，支援匯出 JSON）。
- **「發現 → 體驗 → 復刻」詳情頁**：每個收錄條目都有獨立 SEO 詳情頁，附「我也要做一個」起始指令一鍵複製、素材／權限提示、已知限制、技術架構表（如 `muse-talk`）與延伸二創方向。
- **Cloudflare Pages 就緒**：內建 `_headers`（安全標頭與快取）、`_redirects`、`wrangler.toml`、`sitemap.xml`、`rss.xml`、`robots.txt`、`404.html`，以及選配的 `functions/api/submit.js`。

## 📁 目錄結構

```text
spacesformuse/
├── src/
│   ├── build.mjs             # 靜態站生成器（產出 dist/）
│   ├── dev-server.mjs        # 本地預覽伺服器
│   ├── check.mjs             # 自動檢查連結、圖片、SEO 與 JSON-LD
│   ├── data/
│   │   ├── locales.mjs       # 網站設定與 4 語 UI 文案
│   │   ├── spaces-a.mjs      # 收錄空間資料 1–16
│   │   ├── spaces-b.mjs      # 收錄空間資料 17–31 + 社群交流樓 HUBS
│   │   └── spaces.mjs        # 資料匯出與分類設定
│   ├── templates/
│   │   ├── layout.mjs        # 共用 HTML 殼、Header、Footer、SEO
│   │   └── components.mjs    # 瀑布流卡片與篩選欄
│   ├── styles/main.css       # 溫暖編輯風設計系統（Light / Dark）
│   └── scripts/app.js        # 搜尋、篩選、收藏、複製、投稿預覽
├── public/
│   ├── assets/spaces/*.webp  # 壓縮後的高畫質卡片插圖
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   ├── robots.txt
│   ├── _headers
│   └── _redirects
├── functions/api/submit.js   # 選配 Cloudflare Pages Function 投稿 API
├── wrangler.toml             # Cloudflare Pages 設定檔
└── .github/workflows/ci.yml  # GitHub Actions 自動建置驗證
```

## 🚀 本地預覽與驗證

需要 Node.js 20+：

```bash
npm run build   # 建置到 dist/
npm run check   # 驗證所有頁面、連結、圖片、hreflang、JSON-LD 與 sitemap
npm run dev     # 啟動本地預覽 http://127.0.0.1:4321/
```

## ☁️ 推送到 GitHub 並部署至 Cloudflare Pages

1. 將此 `spacesformuse` 資料夾作為獨立 Git 倉庫推送到你的 GitHub（例如 `yourname/spacesformuse`）：
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Spaces for Muse"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/spacesformuse.git
   git push -u origin main
   ```
2. 記得把 `src/data/locales.mjs`、`wrangler.toml` 裡的 `YOUR_GITHUB_USERNAME/spacesformuse` 改成你的真實倉庫名稱（用於投稿頁的預填 GitHub Issue 按鈕）。
3. 打開 **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**，選擇你的倉庫：
   - **Framework preset**: `None`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 部署完成後，在專案的 **Custom domains** 綁定 `spacesformuse.com`（可同時將 `www.spacesformuse.com` 轉址至主網域）。
5. 部署後將 `https://spacesformuse.com/sitemap.xml` 提交至 Google Search Console。

### 選配：啟用投稿 API（`/api/submit`）

預設情況下，投稿頁已可透過「開啟預填好的 GitHub Issue」與「複製 JSON」零後端運作。若想直接收表單：
- 在 Cloudflare Pages **Settings → Functions / Bindings** 綁定名為 `SUBMISSIONS` 的 KV namespace，**或**
- 在 **Environment variables** 新增加密變數 `WEBHOOK_URL`（如 Discord / Slack / 飛書 / Make Webhook）。

## ➕ 如何新增一個 Muse 空間

1. （選填）將 720px 寬的 `.webp` 封面圖放到 `public/assets/spaces/<slug>.webp`。
2. 在 `src/data/spaces-b.mjs` 的 `SPACES_B` 陣列加入一筆物件（直接複製既有條目格式即可，或在網站 `/submit/` 填寫並點「複製 JSON」）。
3. 執行 `npm run build && npm run check`，確認通過後 push 到 `main` 即會自動部署。
