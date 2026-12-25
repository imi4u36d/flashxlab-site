import { Icon } from "midou-ui";

export interface PageLinkItem {
  label: string;
  name: string;
  href: string;
}

/** 项目页底部的极简页间引导条，形成流畅的产品叙事闭环。 */
export function PageTransitionLinks({
  prev,
  next,
}: {
  prev?: PageLinkItem;
  next?: PageLinkItem;
}) {
  return (
    <nav
      aria-label="页面导航"
      className="mx-auto max-w-6xl border-t border-line px-5 py-12 sm:py-14"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        {prev ? (
          <a
            href={prev.href}
            className="group inline-flex items-center gap-3.5 rounded-[14px] border border-transparent px-3 py-2.5 text-left no-underline transition-colors hover:border-line hover:bg-surface"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink2 transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:text-ink">
              <Icon name="chevronLeft" size={14} />
            </span>
            <span>
              <span className="block text-[11px] font-medium text-ink3">{prev.label}</span>
              <span className="block text-[15px] font-semibold tracking-tight text-ink">
                {prev.name}
              </span>
            </span>
          </a>
        ) : (
          <span />
        )}

        {next ? (
          <a
            href={next.href}
            className="group inline-flex items-center justify-end gap-3.5 self-end rounded-[14px] border border-transparent px-3 py-2.5 text-right no-underline transition-colors hover:border-line hover:bg-surface sm:self-auto"
          >
            <span>
              <span className="block text-[11px] font-medium text-ink3">{next.label}</span>
              <span className="block text-[15px] font-semibold tracking-tight text-ink">
                {next.name}
              </span>
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink2 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-ink">
              <Icon name="chevronRight" size={14} />
            </span>
          </a>
        ) : null}
      </div>
    </nav>
  );
}
