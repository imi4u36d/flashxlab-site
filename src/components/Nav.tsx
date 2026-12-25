import { IconButton, Segmented, useTheme } from "midou-ui";

import { SITE } from "../content";
import { BrandMark } from "./marks";

export const NAV_PAGES = [
  { page: "home", href: "/", label: "首页" },
  { page: "mimi", href: "/mimi/", label: "咪咪" },
  { page: "mina", href: "/mina/", label: "米娜" },
  { page: "midou-ui", href: "/midou-ui/", label: "Midou UI" },
] as const;

export type PageId = (typeof NAV_PAGES)[number]["page"];

export function Nav({ page }: { page: PageId }) {
  const { mode, setMode } = useTheme();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 rounded-[18px] border border-line bg-surface/85 px-3 py-2 shadow-[var(--shadow-control)] backdrop-blur-xl sm:px-4">
        <a href="/" className="flex items-center gap-2.5 pr-1 no-underline">
          <BrandMark size={30} />
          <span className="leading-none">
            <span className="block text-[14.5px] font-bold tracking-tight text-ink">
              {SITE.name}
            </span>
            <span className="mt-0.5 block text-[10.5px] text-ink3">本地 AI 作品</span>
          </span>
        </a>

        <div className="order-3 max-lg:w-full lg:order-2">
          <nav
            aria-label="主导航"
            className="flex items-center gap-1 overflow-x-auto rounded-[12px] bg-well/70 p-1"
          >
            {NAV_PAGES.map((item) => {
              const active = item.page === page;
              return (
                <a
                  key={item.page}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "shrink-0 rounded-[9px] bg-surface px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap text-ink no-underline shadow-[var(--shadow-control)]"
                      : "shrink-0 rounded-[9px] px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap text-ink2 no-underline transition-colors hover:bg-surface hover:text-ink"
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="order-2 flex items-center gap-2 lg:order-3">
          <Segmented
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { value: "system", label: "自动" },
              { value: "light", label: "日间", icon: "sun" },
              { value: "dark", label: "夜间", icon: "moon" },
            ]}
          />
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
            aria-label="GitHub"
          >
            <IconButton icon="external" label="GitHub" variant="ghost" />
          </a>
        </div>
      </div>
    </header>
  );
}