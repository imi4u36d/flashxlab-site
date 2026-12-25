# flashXLab site

flashxlab.com 的官网，介绍 flashXLab 的三款作品：

- [咪咪 Mimi](https://github.com/imi4u36d/mimi) —— Mac 上的本地大模型控制台；
- [米娜 MINA](https://github.com/imi4u36d/mina) —— 模型提供商驱动的桌面对话 Agent；
- [Midou UI](https://github.com/imi4u36d/midou-ui) —— 前两者共用的 AI-First React 组件库。

线上地址：<https://flashxlab.com>（www 同样解析到该站点）。站点发布见 [`deploy/README.md`](./deploy/README.md)。

## 技术栈

- Vite 7 + React 19 + TypeScript，单页简体中文，锚点导航（`#mimi` / `#mina` / `#midou-ui`）
- 整站由 **Midou UI v0.4.0** 构建（MidouProvider、Button、Pill、SpotlightCard、GlowFrame、
  Reveal、Segmented、toast……），Tailwind v4 只做工具类与 token 桥接，不含任何设计规则
- 深浅色跟随系统，顶栏 Segmented 可切自动/日间/夜间；动效尊重 `prefers-reduced-motion`
- 版本号是 `src/content.ts` 里的静态常量（发版时同步），不请求 GitHub API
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
index.html                    # meta / OG / hreflang / favicon
public/assets/                # 产品截图与图标（webp）、OG 卡片、favicon
src/content.ts                # 三款作品的全部文案、版本号与外链
src/site.css                  # Tailwind 入口 + midou token 桥接 + 首屏光场
src/App.tsx                   # MidouProvider 包裹的页面组装
src/components/               # Nav / Hero / ProjectGrid / Footer / marks（品牌 SVG）
src/sections/                 # MimiSection / MinaSection / MidouSection
scripts/prepare-assets.mjs    # mina 素材转 webp + favicon / apple-touch-icon / OG 卡片
scripts/shot.mjs              # Playwright 全页截图（浅 / 深 / 移动端）与控制台错误收集
shots/                        # 素材源文件与走查截图（本地，不进仓库）
brand/icon.png                # 咪咪应用图标源文件（与 mimi 的 src-tauri/icons/icon.png 同步）
deploy/README.md              # 阿里云 ECS + nginx 发布说明
```

## 版本号

页面上的 `v3.1.1` / `v0.2.2` / `v0.4.0` 写在 `src/content.ts`（`MIMI.version` /
`MINA.version` / `MIDOU.version`），分别对应 mimi 与 mina 的 GitHub Releases 最新 tag、
midou-ui 的 npm latest。发新版本时改一次这三个常量，其余（下载按钮指向 Releases 页面）不用动。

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

走查要点：顶栏在桌面宽度单行、移动端按品牌/导航/控件三行堆叠；米娜与咪咪两栏在桌面
垂直居中；复制按钮与「加载模型」toast 可用；全页无横向溢出（`shots/` 三张截图核对）。

## 发布

见 [`deploy/README.md`](./deploy/README.md)：构建产物经 `workbench` 传到阿里云 ECS，
覆盖 nginx 的静态根目录。

## 品牌

flashXLab 是出品方：咪咪（英文 Mimi）、米娜（英文 MINA）与 Midou UI 是产品名。
导航与页脚标注 flashXLab，品牌标记为橙色渐变底的白色闪电（`src/components/marks.tsx`）。