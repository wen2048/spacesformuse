# Spaces for Muse (`spacesformuse.com`)

[![Featured on Spaces for Muse](https://spacesformuse.com/badge.svg)](https://spacesformuse.com/)

An unofficial, zero-dependency, multilingual community gallery to **discover, compare, and recreate** creative **Meta Muse Spaces**, starter prompts, templates, and Skills.

**Live site:** https://spacesformuse.com

> **Disclaimer:** Spaces for Muse is an independent, unofficial community directory and is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc. “Muse” and “Muse Spaces” are trademarks of their respective owner.

---

## Features

- **Pinterest-style Masonry Gallery**: Responsive multi-column waterfall wall with instant search (`/`), 13 categories, artifact filters (`Space`, `Skill`, `Prompt`, `Template`), sorting, light/dark themes, and private browser bookmarks (`localStorage` + JSON export).
- **Interactive Muse Space Prompt Builder**: Free zero-dependency 4-locale generator at [`/builder/`](https://spacesformuse.com/builder/) (`/zh-tw/builder/`, `/zh-cn/builder/`, `/ja/builder/`) with 8 Space archetypes, 6 visual aesthetics, 8 toggleable modules/guardrails, random presets, shareable recipe URLs, and 4 output languages.
- **4 Localized SEO Editions**: English (`/`), 繁體中文 (`/zh-tw/`), 简体中文 (`/zh-cn/`), and 日本語 (`/ja/`) with `hreflang`, `canonical`, `sitemap.xml` (452 URLs), `rss.xml`, `llms.txt`, `llms-full.txt`, OpenGraph (`1200×630` banner), and Schema.org `JSON-LD` (`WebSite`, `WebApplication`, `CollectionPage`, `CreativeWork`, `ItemList`, `FAQPage`, `BreadcrumbList`).
- **Editorial Comparison Guides (19 Guides × 4 Locales)**:
  - [Meta Muse Pricing & 1B Token Calculator](https://spacesformuse.com/best/muse-pricing-1b-tokens/)
  - [Meta Muse Windows, Mac, Chrome & Region Guide](https://spacesformuse.com/best/muse-windows-mac-chrome-guide/)
  - [Best Korean Learning Muse Spaces](https://spacesformuse.com/best/korean-learning-spaces/)
  - [Best AI Companion & Voice-Call Spaces](https://spacesformuse.com/best/ai-companion-voice-spaces/)
  - [Best Virtual Pet & Habit-Gamification Spaces](https://spacesformuse.com/best/virtual-pet-habit-spaces/)
  - [Best Muse Hakoniwa & 3D Sandbox Worlds](https://spacesformuse.com/best/muse-hakoniwa-spaces/)
  - [Cozy Muse Room Spaces & Desk Setups](https://spacesformuse.com/best/muse-room-spaces/)
  - [Meta Shared Spaces & Muse Network Guide](https://spacesformuse.com/best/shared-spaces-muse-network/)
  - [Best Muse Space Games & Interactive Apps](https://spacesformuse.com/best/muse-game-spaces/)
  - [Best Productivity & Utility Muse Spaces](https://spacesformuse.com/best/muse-productivity-spaces/)
  - [Best Muse Study, Flashcard & Exam-Prep Spaces](https://spacesformuse.com/best/muse-study-apps/)
  - [Muse Widgets & Home Screen Setup Guide](https://spacesformuse.com/best/muse-widget-home-screen/)
  - [12 Real Muse Spaces Examples & Use Cases](https://spacesformuse.com/best/muse-space-examples/)
  - [Muse Side Chat, Avatar & Spaces Workflow](https://spacesformuse.com/best/muse-side-chat-guide/)
  - [Muse Safety, Permissions & Copyright Guide](https://spacesformuse.com/best/muse-safety-permissions-copyright/)
  - [LINE × Muse Workflows & Sticker Automation](https://spacesformuse.com/best/muse-line-workflows/)
  - [Meta Muse vs Pickle (Personal AI Agent)](https://spacesformuse.com/best/meta-muse-vs-pickle/)
  - [Meta Muse vs Instinct AI Agent](https://spacesformuse.com/best/meta-muse-vs-instinct/)
  - [Meta Muse vs 2026 Personal AI Agents Matrix](https://spacesformuse.com/best/meta-muse-vs-personal-agents/)
- **Creator Submission Backend**: `/submit/` persists directly to **Cloudflare D1** (`POST /api/submit`, schema in [`schema.sql`](./schema.sql)), with optional `WEBHOOK_URL` notifications (Feishu/Discord/Slack) and zero-backend GitHub Issue / Copy JSON fallback.
- **Embeddable Creator Badge**: Every Space page provides a copyable Markdown snippet using [`/badge.svg`](https://spacesformuse.com/badge.svg).
- **Zero External Dependencies**: Pure Node.js SSG builds 461 HTML pages (457 generated + 4 interactive demos) in under 400ms.

## Development & Verification

Requires Node.js 20+:

```bash
npm run build     # Builds static site into dist/ (including llms.txt & llms-full.txt)
npm run check     # Verifies links, assets, canonicals, hreflang, JSON-LD, IndexNow key & sitemap
npm run indexnow  # Pushes all sitemap URLs to IndexNow (Bing, Copilot, Yandex, Naver) after deploy
npm run dev       # Starts local preview at http://127.0.0.1:4321/
```

## Deployment (Cloudflare Workers + D1)

1. Apply [`schema.sql`](./schema.sql) to your D1 database (`spaces-for-muse-submissions`).
2. Update `database_id` in [`wrangler.toml`](./wrangler.toml) if deploying to a new account.
3. Optional webhook alerts: `wrangler secret put WEBHOOK_URL`.
4. Deploy with `wrangler deploy`.
   - `www.spacesformuse.com` 301-redirects to `https://spacesformuse.com`.
   - `*.workers.dev` preview hosts automatically emit `X-Robots-Tag: noindex, nofollow`.

## 中文简介

**Spaces for Muse**（https://spacesformuse.com ）是一个非官方的 Muse 空间灵感墙与可复刻模板社区，支持英文、繁体中文、简体中文、日语四套独立 SEO 路径：
- 收录 **79 个精选案例与原创模板**（含 57 个 Threads/社区投稿/GitHub 案例 + 20 个最新开源 Muse Space/Skill 仓库 + 2 个原创可玩模板）+ **10 个开源合集/热门交流楼** + **19 篇高意向专题与横向对比页（含定价与交互式 10 亿 Token 计算器、Windows/Mac/Chrome 多端与地区指南、Meta Muse vs Pickle / Instinct / OpenClaw / OpenAI Skydive / Manus、安全版权、LINE、Shared Spaces、Widget 等）** + **四语互动「Muse 空间指令生成器」（`/builder/`）** + **4 个浏览器内可直接试玩的互动 Demo** + 自动生成的 `/llms.txt` & `/llms-full.txt` 与一键 `npm run indexnow` 推送；所有 Threads 与最新开源截图条目优先使用本地压缩 WebP 实拍封面，Threads 详情页均内嵌官方帖子卡片（`embed.js`）。
- 每个详情页附「我也要做一个」一键复制起始指令、常见问答 FAQ、创作者收录徽章代码。
- 投稿页已直连 Cloudflare D1 数据库保存（同时支持预填 GitHub Issue 与复制 JSON）。
