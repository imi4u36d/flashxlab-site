# flashXLab site

flashxlab.com 的官网，介绍 flashXLab 的三款作品：

- [咪咪 Mimi](https://github.com/imi4u36d/mimi) —— Mac 上的本地大模型控制台；
- [米娜 MINA](https://github.com/imi4u36d/mina) —— 模型提供商驱动的桌面对话 Agent；
- [Midou UI](https://github.com/imi4u36d/midou-ui) —— 前两者共用的 AI-First React 组件库。

线上地址：<https://flashxlab.com>（www 同样解析到该站点）。站点发布见 [`deploy/README.md`](./deploy/README.md)。

## 技术栈

- Vite 7 + React 19 + TypeScript，简体中文多页：首页 `/` 与三个项目页 `/mimi/`、`/mina/`、`/midou-ui/`；
  每个入口一份 HTML（各自的 title / OG / canonical），nginx 的 `try_files $uri $uri/` 直接命中目录 index.html
- 整站由 **Midou UI v0.4.4** 构建（MidouProvider、Button、Pill、SpotlightCard、GlowFrame、
  Reveal、Segmented、toast……），Tailwind v4 只做工具类与 token 桥接，不含任何设计规则
- 深浅色跟随系统，顶栏 Segmented 可切自动/日间/夜间；动效尊重 `prefers-reduced-motion`
- 版本号在构建时自动抓取三个项目的 GitHub Releases 最新 tag（`scripts/sync-versions.mjs`），
  发版后重新构建即自动更新，无需手改
- 没有后端：纯静态产物，首屏无大图预加载，截图与 OG 卡片均为 webp / jpg

## 本地开发

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # tsc --noEmit
npm run build      # 产物在 dist/（含 typecheck）
npm run preview
```

## 目录

```
index.html                    # 首页 head（meta / OG / canonical / favicon）
mimi/index.html               # 咪咪项目页 head
mina/index.html               # 米娜项目页 head
midou-ui/index.html           # Midou UI 项目页 head
public/assets/                # 产品截图与图标（webp）、OG 卡片、favicon
src/content.ts                # 愿景、三款作品的全部文案与外链（版本号引自 versions.generated.json）
src/versions.generated.json   # 三项目版本号，build / assets 前由 sync-versions.mjs 自动更新
src/site.css                  # Tailwind 入口 + midou token 桥接 + 光场与星座图动画
src/main.tsx                  # 首页入口；mimi.tsx / mina.tsx / midou.tsx 为项目页入口
src/components/               # Shell / Nav / Footer / marks（品牌 SVG）
src/pages/                    # Home / MimiPage / MinaPage / MidouPage
scripts/sync-versions.mjs     # 抓取三项目 GitHub Releases 最新 tag → versions.generated.json
scripts/prepare-assets.mjs    # mina 素材转 webp + favicon / apple-touch-icon / OG 卡片
scripts/shot.mjs              # Playwright 四页 ×（浅 / 深）+ 首页移动端截图与控制台错误收集
scripts/deploy.sh             # 一键发布到阿里云 ECS（build → tar → workbench → reload → 校验）
shots/                        # 素材源文件与走查截图（本地，不进仓库）
brand/icon.png                # 咪咪应用图标源文件（与 mimi 的 src-tauri/icons/icon.png 同步）
deploy/README.md              # 阿里云 ECS + nginx 发布说明
```

## 版本号

页面上的版本号（`MIMI.version` / `MINA.version` / `MIDOU.version`）来自
`src/versions.generated.json`：`scripts/sync-versions.mjs` 在 `npm run build` 与
`npm run assets` 前自动抓取 mimi、mina、midou-ui 三个仓库的 GitHub Releases 最新 tag
并刷新该文件。项目发新版本后，重新构建发布即可自动更新展示，无需手改常量；网络失败时
保留上一次同步结果，不阻塞构建。`npm run dev` 直接使用已生成的 JSON。下载按钮始终指向
Releases 页面，不用动。

## 素材

mina 形象图与图标来自 mina 仓库，先拷进 `shots/mina/`（gitignored），再跑脚本：

```bash
# 1. 从 mina 仓库取素材（worktree 名以实际为准）
cp ../mina/<worktree>/docs/assets/mascot/mina-chibi.jpg shots/mina/mina-chibi.jpg
cp ../mina/<worktree>/src-tauri/icons/icon.png        shots/mina/icon.png

# 2. 转 webp 并生成 favicon / apple-touch-icon / OG 卡片
npm run assets
```

`public/assets/overview.webp` 与 `app-icon.webp` 来自 mimi 仓库（渲染脚本见 mimi 的
`scripts/screenshots/README.md`），替换时保持同名同宽（overview 2200 宽）。
`scripts/prepare-assets.mjs` 里的品牌闪电 SVG 与 `index.html` 引用的 `favicon.svg` 同源，
改品牌色时两处一起改。

## 视觉走查

```bash
npm run build
npx vite preview --host 127.0.0.1 --port 4317 &
npm run shot                          # 截图写到 shots/，不参与构建
BASE_URL=http://localhost:5173/ npm run shot   # 检查 dev server
```

`npm run shot` 输出 `shots/<页面>[-dark].png` 与 `shots/home-mobile.png`。走查要点：顶栏在
桌面宽度单行且当前页高亮、移动端按品牌/导航/控件三行堆叠；首页星座图连线描边入场、
节点浮沉在 reduce-motion 下静止；复制按钮与「加载模型」toast 可用；全页无横向溢出。

## 发布

一键发布：`npm run deploy`（`scripts/deploy.sh`：build → tar → workbench 上传 ECS →
解包覆盖 nginx 静态根目录 → reload → 逐页校验 200）。服务器现状、nginx 配置与回滚
说明见 [`deploy/README.md`](./deploy/README.md)。

## 品牌

flashXLab 是出品方：咪咪（英文 Mimi）、米娜（英文 MINA）与 Midou UI 是产品名。
导航与页脚标注 flashXLab，品牌标记为橙色渐变底的白色闪电（`src/components/marks.tsx`）。