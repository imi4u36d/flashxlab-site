import { motion } from "motion/react";
import {
  AnimatedNumber,
  Button,
  CopyButton,
  Icon,
  Kbd,
  MiniRing,
  Pill,
  Tag,
  toast,
  useTheme,
} from "midou-ui";

import { MIDOU, MINA } from "../content";
import { ACCENT_OPTIONS } from "../theme";
import { MidouMark } from "../components/marks";
import {
  FadeUp,
  SPRING_SNAPPY,
  StaggerCell,
  StaggerGrid,
} from "../components/MotionPrimitives";
import { PageTransitionLinks } from "../components/PageTransitionLinks";

export function MidouPage() {
  const { accent, setAccent, resolvedMode } = useTheme();

  return (
    <>
      {/* 极简首屏 */}
      <section className="fx-sub-field">
        <div className="mx-auto max-w-5xl px-5 pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
          <FadeUp inView={false}>
            <div className="inline-flex flex-wrap items-center justify-center gap-2">
              <Pill tone="accent">开源组件库</Pill>
              <Pill tone="neutral">npm · midou-ui</Pill>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MIDOU.version}
              </span>
            </div>
          </FadeUp>

          <FadeUp inView={false} delay={0.06} className="mt-6 flex items-center justify-center gap-4">
            <MidouMark size={50} />
            <h1 className="text-[38px] leading-none font-bold tracking-[-0.03em] text-ink sm:text-[54px]">
              {MIDOU.name}
            </h1>
          </FadeUp>

          <FadeUp inView={false} delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl text-[15.5px] leading-[1.75] text-ink2">
              {MIDOU.tagline}
            </p>
          </FadeUp>

          <FadeUp inView={false} delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={MIDOU.npm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="primary" icon="external">
                  npm 包
                </Button>
              </a>
              <a
                href={MIDOU.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="secondary" icon="external">
                  GitHub
                </Button>
              </a>
            </div>

            {/* 一体化极简安装命令 */}
            <div className="mx-auto mt-6 inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-surface py-1.5 pr-2 pl-4 shadow-[var(--shadow-control)]">
              <code className="overflow-x-auto font-mono text-[12px] whitespace-nowrap text-ink2">
                {MIDOU.install}
              </code>
              <CopyButton text={MIDOU.install} size="sm" className="shrink-0" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 轻盈排版级数字条 */}
      <section className="px-5 pb-16 sm:pb-20">
        <FadeUp className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 divide-y divide-line border-t border-b border-line sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {MIDOU.stats.map((stat) => (
              <div key={stat.label} className="px-4 py-8 text-center">
                <div className="text-[38px] leading-none font-bold tracking-tight text-ink">
                  <AnimatedNumber value={stat.value} />
                </div>
                <div className="mt-2 text-[12.5px] text-ink2">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* 极简活体组件实验室 */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-5xl px-5">
          <FadeUp>
            <div className="fx-bento-card rounded-[22px] p-6 sm:p-9">
              <div className="flex flex-col justify-between gap-6 border-b border-line pb-7 md:flex-row md:items-center">
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    Live Lab
                  </span>
                  <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
                    本站即由 Midou UI 构建
                  </h2>
                  <p className="mt-1.5 text-[13.5px] text-ink2">
                    切换强调色，整站令牌与组件会在深浅色下即时同步。
                  </p>
                </div>

                {/* 7 色实时切换器 */}
                <div
                  role="radiogroup"
                  aria-label="切换强调色"
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-line bg-well p-1.5"
                >
                  {ACCENT_OPTIONS.map((item) => {
                    const selected = accent === item.id;
                    const swatch = resolvedMode === "dark" ? item.swatchDark : item.swatch;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={item.label}
                        title={item.label}
                        onClick={() => setAccent(item.id)}
                        className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
                      >
                        {selected ? (
                          <motion.span
                            layoutId="midou-accent-ring"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full border-2"
                            style={{ borderColor: swatch }}
                          />
                        ) : null}
                        <span
                          className="h-4 w-4 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform hover:scale-110"
                          style={{ backgroundColor: swatch }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 grid items-center gap-6 md:grid-cols-[1.2fr_0.8fr]">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    icon="sparkles"
                    onClick={() => toast.success("模型已就绪", "Qwen3-32B · 48.6 tok/s")}
                  >
                    加载模型
                  </Button>
                  <Pill tone="good" dot pulse>
                    运行中
                  </Pill>
                  <Kbd keys={["⌘", "K"]} />
                  <MiniRing value={82} size={42} thickness={4} tone="accent" />
                </div>

                <div className="flex flex-wrap gap-1.5 md:justify-end">
                  {MIDOU.aiAssets.map((asset) => (
                    <Tag key={asset}>{asset}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 简约六项能力 */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <FadeUp>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
              Capabilities
            </span>
            <h2 className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
              为 AI 产品打磨的基础设施
            </h2>
          </FadeUp>

          <StaggerGrid className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {MIDOU.features.map((feature) => (
              <StaggerCell key={feature.title} className="group">
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-soft text-accent transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                  <Icon name={feature.icon} size={17} />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold tracking-tight text-ink">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.68] text-ink2">{feature.body}</p>
              </StaggerCell>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <PageTransitionLinks
        prev={{ label: "上一项", name: `${MINA.name} ${MINA.latin}`, href: MINA.href }}
        next={{ label: "返回", name: "flashXLab 首页", href: "/" }}
      />
    </>
  );
}
