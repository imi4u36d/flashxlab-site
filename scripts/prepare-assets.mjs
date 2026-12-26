// 站点素材准备：mina 形象图/图标 → webp；flashXLab favicon、apple-touch-icon 与 OG 卡片。
//
// 用法：
//   1. 把 mina 素材拷进 shots/mina/（gitignored）：
//        cp ../mina/<worktree>/docs/assets/mascot/mina-chibi.jpg shots/mina/mina-chibi.jpg
//        cp ../mina/<worktree>/src-tauri/icons/icon.png        shots/mina/icon.png
//   2. npm run assets
//
// favicon.svg 与 index.html 中引用的品牌闪电同源；改品牌色时两处一起改。

import { access, readFile } from "node:fs/promises";
import sharp from "sharp";

// OG 卡片上的版本号来自 src/versions.generated.json，
// 由 scripts/sync-versions.mjs 在 npm run assets / build 前自动同步。
let versions;
try {
  versions = JSON.parse(await readFile("src/versions.generated.json", "utf8"));
} catch {
  console.error("缺少 src/versions.generated.json——请先运行 node scripts/sync-versions.mjs。");
  process.exit(1);
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="#c2410c"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#g)"/><path d="M17.5 4.5 8 18h6l-1.5 9.5L24 13h-6z" fill="#fff"/></svg>`;

const FONT = `-apple-system, 'PingFang SC', 'Helvetica Neue', sans-serif`;
const MONO = `'SF Mono', ui-monospace, Menlo, monospace`;

// 1200×630 OG 卡片：深色底 + 强调色光场 + 品牌 + 三项目卡。
const ogCard = (name, version, lines) => `
    <g transform="translate(${name.x},300)">
      <rect width="333" height="240" rx="18" fill="#1a1a1e" stroke="#2c2c32"/>
      <text x="24" y="52" font-size="24" font-weight="700" fill="#f5f5f4">${name.label}</text>
      <text x="24" y="82" font-size="15" font-family="${MONO}" fill="#fb923c">${version}</text>
      ${lines
        .map(
          (line, i) =>
            `<text x="24" y="${122 + i * 24}" font-size="15" fill="#a1a1aa">${line}</text>`,
        )
        .join("\n      ")}
    </g>`;

const OG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#141417"/><stop offset="1" stop-color="#0d0d10"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0" r="0.9">
      <stop offset="0" stop-color="#f97316" stop-opacity="0.2"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="#c2410c"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(80,84)">
    <rect width="76" height="76" rx="21" fill="url(#mark)"/>
    <path d="M41.6 10.7 19 42.8h14.3l-3.6 22.5L57 30.9H42.8z" fill="#fff"/>
  </g>
  <text x="180" y="140" font-family="${FONT}" font-size="46" font-weight="700" fill="#f5f5f4">flashXLab</text>
  <text x="80" y="228" font-family="${FONT}" font-size="27" fill="#a1a1aa">咪咪 · 米娜 · Midou UI —— 把本地 AI 做成顺手的产品</text>
  <g font-family="${FONT}">${ogCard(
    { x: 80, label: "咪咪 Mimi" },
    versions.mimi,
    ["Mac 上的本地大模型", "控制台：四个引擎、模型", "广场与本机网关一站配齐。"],
  )}${ogCard(
    { x: 433, label: "米娜 MINA" },
    versions.mina,
    ["模型提供商驱动的桌面", "对话 Agent：云端与本机", "模型接入同一个窗口。"],
  )}${ogCard(
    { x: 786, label: "Midou UI" },
    versions.midou,
    ["AI-First React 组件库：", "七套主题色、物理动效", "与零依赖图表开箱即用。"],
  )}</g>
</svg>`;

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

// ——— mina 素材 ———
for (const [src, out, resize, quality] of [
  ["shots/mina/mina-chibi.jpg", "public/assets/mina-chibi.webp", { width: 1000 }, 82],
  ["shots/mina/icon.png", "public/assets/mina-icon.webp", { width: 512, height: 512 }, 90],
]) {
  if (!(await exists(src))) {
    console.error(`缺少素材 ${src}——见 scripts/prepare-assets.mjs 头部说明，先拷贝再运行。`);
    process.exit(1);
  }
  await sharp(src).resize(resize).webp({ quality }).toFile(out);
  console.log(`✓ ${out}`);
}

// ——— 品牌素材 ———
const { writeFile } = await import("node:fs/promises");
await writeFile("public/assets/favicon.svg", FAVICON_SVG);
console.log("✓ public/assets/favicon.svg");

await sharp(Buffer.from(FAVICON_SVG)).resize(180, 180).png().toFile("public/assets/apple-touch-icon.png");
console.log("✓ public/assets/apple-touch-icon.png");

await sharp(Buffer.from(OG_SVG)).jpeg({ quality: 88 }).toFile("public/assets/og.jpg");
console.log("✓ public/assets/og.jpg");