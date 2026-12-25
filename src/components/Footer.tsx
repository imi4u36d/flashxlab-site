import { MIDOU, MIMI, MINA, SITE } from "../content";
import { BrandMark } from "./marks";

const LINKS = [
  { href: MIMI.repo, label: "咪咪 GitHub" },
  { href: MINA.repo, label: "米娜 GitHub" },
  { href: MIDOU.repo, label: "Midou UI GitHub" },
  { href: MIDOU.npm, label: "npm" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <BrandMark size={26} />
          <div className="leading-tight">
            <div className="text-[13.5px] font-bold text-ink">{SITE.name}</div>
            <div className="mt-0.5 text-[11.5px] text-ink3">© 2026 flashXLab · MIT 开源</div>
          </div>
        </div>
        <nav aria-label="页脚链接" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12.5px] text-ink2 no-underline transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-4 text-[11.5px] text-ink3">
          本站由 Midou UI {MIDOU.version} 构建 · 深浅色跟随系统，可在顶栏切换 ·{" "}
          <a href="#top" className="text-ink2 no-underline transition-colors hover:text-ink">
            回到顶部 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}