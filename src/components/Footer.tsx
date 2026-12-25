import { MIDOU, MIMI, MINA, SITE } from "../content";
import { BrandMark } from "./marks";

const PAGE_LINKS = [
  { href: "/", label: "首页" },
  { href: "/mimi/", label: "咪咪 Mimi" },
  { href: "/mina/", label: "米娜 MINA" },
  { href: "/midou-ui/", label: "Midou UI" },
] as const;

const EXTERNAL_LINKS = [
  { href: MIMI.repo, label: "咪咪 GitHub" },
  { href: MINA.repo, label: "米娜 GitHub" },
  { href: MIDOU.repo, label: "Midou UI GitHub" },
  { href: MIDOU.npm, label: "npm" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="/" className="inline-flex items-center gap-2.5 no-underline">
            <BrandMark size={26} />
            <span className="text-[14px] font-bold tracking-tight text-ink">{SITE.name}</span>
          </a>
          <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-ink2">
            让本地 AI 成为顺手的工具。模型、会话与数据始终留在本机。
          </p>
        </div>

        <div>
          <div className="text-[11px] font-semibold tracking-wider text-ink3 uppercase">作品</div>
          <ul className="mt-3 space-y-2">
            {PAGE_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[12.5px] text-ink2 no-underline transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[11px] font-semibold tracking-wider text-ink3 uppercase">资源</div>
          <ul className="mt-3 space-y-2">
            {EXTERNAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] text-ink2 no-underline transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-[11.5px] text-ink3">
          <span>© 2026 flashXLab · MIT 开源 · 由 Midou UI {MIDOU.version} 构建</span>
          <a href="#top" className="text-ink2 no-underline transition-colors hover:text-ink">
            回到顶部 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
