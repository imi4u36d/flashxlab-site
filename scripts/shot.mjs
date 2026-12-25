// 视觉走查：四个页面 ×（浅色 / 深色 / 移动端）全页截图 + 控制台错误收集。
// 先 npm run build && npx vite preview --host 127.0.0.1 --port 4317，再 npm run shot。
import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://127.0.0.1:4317";
const PAGES = ["/", "/mimi/", "/mina/", "/midou-ui/"];
const browser = await chromium.launch();
const errors = [];

async function snap({ url, scheme = "light", width = 1440, height = 1000, out, device }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    colorScheme: scheme,
    deviceScaleFactor: 1,
    isMobile: !!device,
    userAgent: device
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
      : undefined,
    hasTouch: !!device,
  });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${url} ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`${url} PAGEERROR ${e.message}`));
  await page.goto(base + url, { waitUntil: "networkidle" });
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(200);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);
  await page.screenshot({ path: out, fullPage: true });
  await ctx.close();
}

for (const url of PAGES) {
  const name = url === "/" ? "home" : url.replace(/\//g, "").replace(/-$/, "");
  await snap({ url, out: `shots/${name}.png` });
  await snap({ url, scheme: "dark", out: `shots/${name}-dark.png` });
}
await snap({ url: "/", width: 390, height: 844, device: true, out: "shots/home-mobile.png" });

console.log("errors:", JSON.stringify(errors, null, 2));
await browser.close();