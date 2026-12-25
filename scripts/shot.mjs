// 视觉与回归走查：
// 1. Chromium：四页 ×（浅色 / 深色）+ 首页移动端 390px 全页截图 + 横向溢出 + 控制台错误检查。
// 2. WebKit（Safari 引擎）：模拟系统处于夜间模式（colorScheme: "dark"），点击顶栏切换为「日间」，
//    断言 color-scheme / theme-color meta、无 media 暗色残留、html/body 背景色均为明亮日间色，
//    并验证跨页跳转主题持久化，输出 WebKit 截图。
//
// 先 npm run build && npx vite preview --host 127.0.0.1 --port 4317，再 npm run shot。
import { mkdirSync } from "node:fs";
import { chromium, webkit } from "playwright";

const base = process.env.BASE_URL || "http://127.0.0.1:4317";
const PAGES = ["/", "/mimi/", "/mina/", "/midou-ui/"];
const errors = [];

mkdirSync("shots", { recursive: true });

async function settleAndCheck(page, label) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 520) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(160);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(550);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflow > 1) {
    errors.push(`${label} HORIZONTAL_OVERFLOW ${overflow}px`);
  }
}

async function runChromium() {
  const browser = await chromium.launch();

  async function snap({ url, scheme = "light", width = 1440, height = 980, out, device }) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      colorScheme: scheme,
      deviceScaleFactor: 1,
      isMobile: !!device,
      hasTouch: !!device,
      userAgent: device
        ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
        : undefined,
    });
    const page = await ctx.newPage();
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`chromium ${url} ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`chromium ${url} PAGEERROR ${e.message}`));
    await page.goto(base + url, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(450);
    await settleAndCheck(page, `chromium ${url} (${scheme}${device ? " mobile" : ""})`);
    await page.screenshot({ path: out, fullPage: true });
    await ctx.close();
  }

  for (const url of PAGES) {
    const name = url === "/" ? "home" : url.replace(/\//g, "").replace(/-$/, "");
    await snap({ url, out: `shots/${name}.png` });
    await snap({ url, scheme: "dark", out: `shots/${name}-dark.png` });
  }
  await snap({
    url: "/",
    width: 390,
    height: 844,
    device: true,
    out: "shots/home-mobile.png",
  });

  await browser.close();
}

async function runWebKitDarkToLight() {
  const browser = await webkit.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    colorScheme: "dark",
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`webkit ${page.url()} ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`webkit ${page.url()} PAGEERROR ${e.message}`));

  await page.goto(base + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(400);

  // 点击顶栏「日间」
  await page.locator("button", { hasText: "日间" }).click({ timeout: 5000 });
  await page.waitForTimeout(550);

  for (const url of PAGES) {
    if (url !== "/") {
      await page.goto(base + url, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(450);
    }
    const check = await page.evaluate(() => {
      const root = document.documentElement;
      const rootStyle = getComputedStyle(root);
      const bodyStyle = getComputedStyle(document.body);
      const csMeta = document.querySelector('meta[name="color-scheme"]')?.getAttribute("content");
      const tcMeta = document.querySelector('meta[name="theme-color"]:not([media])')?.getAttribute("content");
      const mediaTcCount = document.querySelectorAll('meta[name="theme-color"][media]').length;
      return {
        hasDarkClass: root.classList.contains("dark"),
        hasLightClass: root.classList.contains("light"),
        dataTheme: root.dataset.theme,
        rootColorScheme: rootStyle.colorScheme,
        bodyColorScheme: bodyStyle.colorScheme,
        rootBg: rootStyle.backgroundColor,
        bodyBg: bodyStyle.backgroundColor,
        csMeta,
        tcMeta,
        mediaTcCount,
      };
    });

    if (check.hasDarkClass || !check.hasLightClass || check.dataTheme !== "light") {
      errors.push(`webkit ${url} theme class mismatch: ${JSON.stringify(check)}`);
    }
    if (check.rootColorScheme !== "light" || check.bodyColorScheme !== "light") {
      errors.push(`webkit ${url} computed colorScheme not light: ${JSON.stringify(check)}`);
    }
    if (check.csMeta !== "light" || check.tcMeta !== "#fbfbfc" || check.mediaTcCount !== 0) {
      errors.push(`webkit ${url} meta mismatch: ${JSON.stringify(check)}`);
    }
    if (check.rootBg !== "rgb(251, 251, 252)" || check.bodyBg !== "rgb(251, 251, 252)") {
      errors.push(`webkit ${url} bg not #fbfbfc: ${JSON.stringify(check)}`);
    }

    await settleAndCheck(page, `webkit ${url} (sysdark->pagelight)`);
    const slug = url === "/" ? "home" : url.replace(/\//g, "").replace(/-$/, "");
    await page.screenshot({
      path: `shots/webkit-${slug}-sysdark-pagelight.png`,
      fullPage: url === "/" ? false : false,
    });
  }

  // 额外截取 WebKit 首页日间全页
  await page.goto(base + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(450);
  await settleAndCheck(page, "webkit / full");
  await page.screenshot({ path: "shots/webkit-home-sysdark-pagelight-full.png", fullPage: true });

  await ctx.close();
  await browser.close();
}

await runChromium();
await runWebKitDarkToLight();

if (errors.length) {
  console.error("QA FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}
console.log("✓ Chromium & WebKit QA passed with 0 errors.");
