# TogoBot 官网（togobot-website）

TogoBot（[github.com/alexazhou/togobot](https://github.com/alexazhou/togobot)）的官方介绍站：一个**纯静态**的双语（中 / EN）落地页，用来介绍 TogoBot 是什么、能做什么、怎么下载与部署。

- 线上产物是纯静态文件（`dist/`），可直接丢到 **Cloudflare Pages / Vercel / 任意静态托管或 CDN**。
- 视觉与节奏参考 [dsbot.app](https://dsbot.app)：浅色雪原风、超大标题、卡片化功能区、深色「透明与掌控」带、FAQ 折叠、CTA 卡片。
- 参考的是设计语言，**没有**任何 dsbot 的素材、文案或数据（不编造 star 数等指标）。

---

## 技术栈

| 项 | 选择 |
| --- | --- |
| 构建 | [Vite](https://vite.dev/) 6 |
| 框架 | [Vue 3](https://vuejs.org/)（`<script setup>`，纯 JS，无 TypeScript / 无路由） |
| 样式 | 手写 CSS（`src/styles/main.css`），无 UI 框架、无 CSS 预处理器 |
| 双语 | 自写 i18n（`src/i18n.js` + `src/content.js` 一份中英对照文案） |
| 动效 | CSS transition + `IntersectionObserver`（`v-reveal` 指令），尊重 `prefers-reduced-motion` |
| 图片 | `public/images/` 下的静态截图与标识（无外部图片请求、无字体请求） |

运行时依赖只有 `vue` 一个包，构建产物约 2 MB（主要是截图）。

---

## 本地开发与构建

环境要求：Node.js ≥ 18（开发时使用 Node 22），npm。

```bash
# 安装依赖
npm install

# 本地开发服务器（默认 http://localhost:5173）
npm run dev

# 产出静态站点到 dist/
npm run build

# 本地预览构建产物（http://127.0.0.1:4173）
npm run preview
```

**构建产物目录：`dist/`**（`index.html` + `assets/` + `images/` + 图标）。`dist/` 与 `node_modules/` 已加入 `.gitignore`，不入库；部署平台会在云端执行 `npm run build` 生成。

---

## 部署

站点是单页、无前端路由，**不需要** SPA rewrite / 重定向规则；`base` 为 `/`，直接部署在根路径即可。

### Cloudflare Pages

**方式 A：Git 集成（推荐）**

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**；
2. 选择仓库 `alexazhou/togobot-website`，分支选 `master`；
3. 构建设置：
   - Framework preset：`Vite`（或 `None`）
   - Build command：`npm run build`
   - Build output directory：`dist`
   - 环境变量：`NODE_VERSION=20`（或 `22`）
4. Save and Deploy。之后每次 push 到 `master` 自动重新部署，PR 会自动生成预览环境。

**方式 B：命令行直传**

```bash
npm run build
npx wrangler pages deploy dist --project-name=togobot-website
```

### Vercel

**方式 A：Git 集成（推荐）**

1. Vercel Dashboard → **Add New…** → **Project** → 导入 `alexazhou/togobot-website`；
2. Framework Preset 会自动识别为 **Vite**；确认：
   - Build Command：`npm run build`
   - Output Directory：`dist`
   - Install Command：`npm install`
3. Deploy。之后 push 到 `master` 自动部署；PR 自动获得 Preview。

**方式 B：命令行**

```bash
npm i -g vercel   # 如未安装
vercel            # 首次绑定项目（Framework: Vite，Output: dist）
vercel --prod     # 发布生产
```

> 两种平台都不需要额外的 `vercel.json` / `_redirects` 配置。

### 其它静态托管

`npm run build` 之后，把整个 `dist/` 目录上传到任意静态服务器、对象存储 + CDN（OSS / COS / S3 / Nginx）即可；页面资源全部使用绝对路径 `/assets/...`、`/images/...`，按站点根目录部署。

---

## 双语（zh / en）

- 默认语言：读 `?lang=zh|en` → `localStorage['togobot-site-locale']` → 浏览器 `navigator.language`。
- 顶栏的地球按钮可即时切换，**不改 URL**，同步 `document.title`、`<html lang>` 与 `meta description`。
- 分享指定语言：`https://<站点>/?lang=en`。
- 所有文案集中在 `src/content.js`，`zh` / `en` 两份结构一一对应（`links` 里的外链常量由两份共用）。

---

## 目录结构

```
.
├── index.html                 # HTML 壳：meta / og / favicon / #app
├── package.json               # dev / build / preview 脚本
├── vite.config.js             # base: '/'，outDir: dist
├── public/
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   └── images/
│       ├── hero-team.jpg      # Hero 主视觉（雪橇犬队）
│       ├── husky-mark.png     # 品牌雪橇犬标识（名字由来的 Story 区）
│       ├── logo.png           # 顶栏 / 页脚 logo
│       ├── wechat.jpg         # 微信交流群二维码
│       ├── cn/                # 中文界面截图（chat/team_editor/task/memory/active_list/mobile）
│       └── en/                # 英文界面截图（chat/team_editor）
└── src/
    ├── main.js                # createApp + v-reveal 指令 + 样式入口
    ├── App.vue                # 页面骨架（导航 → 各 Section → 页脚）
    ├── i18n.js                # locale ref / 初始语言判定 / setLocale / toggleLocale
    ├── content.js             # 中英双语文案 + 外链常量（links）
    ├── directives/reveal.js   # 滚动进入视口时淡入上浮
    ├── styles/main.css        # 设计 token + 全部组件样式（含响应式与 reduced-motion）
    └── components/
        ├── UiIcon.vue         # 内联 SVG 图标集
        ├── SiteNav.vue        # 吸顶毛玻璃胶囊导航（链接 / GitHub / 语言切换 / 下载）
        ├── HeroSection.vue    # 首屏：标题、CTA、雪橇犬主视觉 + 浮动角色 chip
        ├── ShowcaseSection.vue# 界面巡览：6 个 Tab（群聊/组织/看板/记忆/活动流/手机端）
        ├── FeaturesSection.vue# 6 张能力卡 + 12 个补充能力 chip
        ├── WorkflowSection.vue# 3 步工作流（一句话 → 自动组队 → 成员接力）
        ├── ControlSection.vue # 深色带：人在回路中（活动流截图 + 6 条要点）
        ├── PlatformsSection.vue# 桌面 / 手机 Web / 主题 + Docker & 源码运行（带复制按钮）
        ├── ModelsSection.vue  # 零依赖、双协议、多家服务商预设
        ├── StorySection.vue   # Togo 1925 血清接力：名字的由来
        ├── DownloadSection.vue# CTA 卡片 + 微信交流群二维码
        ├── FaqSection.vue     # 8 个常见问题折叠
        └── SiteFooter.vue     # 页脚（产品 / 资源 / 社区 / MIT + Privacy）
```

---

## 内容口径与维护

- **只写已实现的能力**。文案来自 TogoBot 仓库的 `README.md` / `README_EN.md`、`docs/manual/DOCKER.md` 与产品界面实拍；不写路线图或未上线功能。
- **外链常量**集中在 `src/content.js` 的 `links`（仓库、Releases、Docker 指南、PRIVACY、LICENSE、Issues）。改地址只改这一处（页脚里的外链用同一张表）。
- **图片托管**：图片上传到 Cloudflare R2 桶 `togobot-website-images`（公开地址见 `src/imageSources.js` 的 `IMAGE_BASE`），页面用 `cdnUrl()` 拼地址；把 `IMAGE_BASE` 置空即可回退同源 `/images/`（Pages 静态文件，二者内容相同）。
- **截图素材**来自 TogoBot 仓库 `image/` 目录下的原始 PNG（产品界面实拍原分辨率；`cn/mobile.png` 为 828×1792 竖图）。每张同位置再放一份**无损 WebP**（同名 `.webp`，像素无损、体积约为 PNG 的 1/3），页面用 `<picture>` 优先取 WebP、老浏览器回退 PNG。加载期间用 `src/blurPlaceholders.js` 里的 24px 模糊占位图垫底，原图加载完淡入。替换截图：同名同路径覆盖 `public/images/**`（同时更新 `.webp` 与 blur 占位）即可。
- **改文案**：同时改 `content.js` 的 `zh` 与 `en` 两段，保持键名一致；缺键会在页面上直接暴露为空白。
- **加区块**：新建 `src/components/XxxSection.vue`，在 `content.js` 加同名键，再挂到 `App.vue` 的 `<main>` 里。

### 设计 Token（`src/styles/main.css`）

| Token | 值 | 用途 |
| --- | --- | --- |
| `--bg` | `#f6f9fd` | 页面底色（雪原浅蓝白） |
| `--ink` / `--ink-2` / `--ink-3` | `#0b1b2e` / `#41566d` / `#7a8ea5` | 标题 / 正文 / 辅助文字 |
| `--brand` / `--brand-2` | `#1d6ff2` / `#12b3c8` | 主色 / 渐变辅色 |
| `--dark` | `#081321` | 深色带与 CTA 卡片 |
| `--radius` / `--maxw` | `22px` / `1160px` | 卡片圆角 / 内容最大宽度 |

响应式断点：`980px`（双栏改单栏）、`900px`（导航收起文字链接）、`820px`（工作流改单列）、`720px`（手机间距、Tab 横向滑动）、`560px`（紧凑导航与全宽按钮）。已实测 1440×900 与 390×844 下**无横向滚动**。

---

## 边界（这个仓库不做什么）

- 不做后台、登录、支付、评论区、数据上报、埋点或任何第三方脚本（页面零外部请求）。
- 不自行部署上线、不购买/绑定域名——部署按上面的步骤由维护者触发。
- 不修改产品仓 `alexazhou/togobot`：官网只读取它的 README/文档与截图素材。

---

## English summary

Static, bilingual (zh / en) landing page for **TogoBot** — built with **Vite + Vue 3** and hand-written CSS, no router, no backend, no third-party requests.

```bash
npm install
npm run build      # outputs static site to dist/
npm run preview    # http://127.0.0.1:4173
```

Deploy `dist/` to **Cloudflare Pages** (build command `npm run build`, output `dist`, preset Vite or None) or **Vercel** (framework preset auto-detects Vite, output `dist`). No rewrite rules needed.

Language: `?lang=zh|en` → `localStorage['togobot-site-locale']` → browser language; the globe button in the nav switches instantly. All copy lives in `src/content.js` (`zh` / `en` side by side).

Images live in `public/images/` (product screenshots from the TogoBot repo's `image/` directory). TogoBot is released under the MIT License.
