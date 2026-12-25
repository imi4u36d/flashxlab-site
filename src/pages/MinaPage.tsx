import { useState } from "react";
import { motion } from "motion/react";
import { Button, Icon, Pill } from "midou-ui";

import { MIDOU, MIMI, MINA } from "../content";
import {
  FadeUp,
  SPRING_SNAPPY,
  StaggerCell,
  StaggerGrid,
} from "../components/MotionPrimitives";
import { PageTransitionLinks } from "../components/PageTransitionLinks";

type ProviderFilter = "all" | "local" | "cloud";

const LOCAL_SET = new Set<string>(["本机 MIMI", "Ollama", "LM Studio"]);

const FILTERS: ReadonlyArray<{ id: ProviderFilter; label: string }> = [
  { id: "all", label: "全部" },
  { id: "local", label: "本机接入" },
  { id: "cloud", label: "云端服务" },
];

export function MinaPage() {
  const [filter, setFilter] = useState<ProviderFilter>("all");

  const providers = MINA.providers.filter((name) => {
    if (filter === "local") return LOCAL_SET.has(name);
    if (filter === "cloud") return !LOCAL_SET.has(name) && name !== "自定义模板";
    return true;
  });

  return (
    <>
      {/* 灵动双栏首屏 */}
      <section className="fx-sub-field">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <FadeUp inView={false}>
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone="accent">桌面应用</Pill>
                <Pill tone="neutral">macOS 12+</Pill>
                <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                  {MINA.version}
                </span>
              </div>
            </FadeUp>

            <FadeUp inView={false} delay={0.06} className="mt-6 flex items-center gap-3.5">
              <img
                src={MINA.icon}
                alt=""
                width={50}
                height={50}
                className="h-12 w-12 rounded-[14px] shadow-[var(--shadow-control)]"
              />
              <h1 className="text-[38px] leading-none font-bold tracking-[-0.03em] text-ink sm:text-[52px]">
                {MINA.name}
                <span className="ml-2.5 font-mono text-[20px] font-medium text-ink3 sm:text-[26px]">
                  {MINA.latin}
                </span>
              </h1>
            </FadeUp>

            <FadeUp inView={false} delay={0.12}>
              <p className="mt-6 max-w-lg text-[15.5px] leading-[1.75] text-ink2">
                {MINA.tagline}
              </p>
            </FadeUp>

            <FadeUp inView={false} delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={MINA.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex"
                >
                  <Button variant="primary" icon="external">
                    GitHub 仓库
                  </Button>
                </a>
                <a href={MIMI.href} className="inline-flex">
                  <Button variant="secondary" icon="link">
                    搭配咪咪使用
                  </Button>
                </a>
              </div>
              <p className="mt-5 max-w-md border-l-2 border-line-strong pl-3.5 text-[12.5px] leading-relaxed text-ink3">
                {MINA.note}
              </p>
            </FadeUp>
          </div>

          {/* 画廊级极简形象框 */}
          <FadeUp inView={false} delay={0.14} className="flex justify-center lg:justify-end">
            <div className="fx-window-frame w-full max-w-[360px] overflow-hidden rounded-[26px] p-2.5">
              <div className="overflow-hidden rounded-[18px] bg-well">
                <img
                  src={MINA.portrait}
                  alt={MINA.portraitAlt}
                  className="aspect-square w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-[12px]">
                <span className="font-medium text-ink">米娜娘</span>
                <span className="text-ink3">官方看板形象</span>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 可筛选的模型提供商模板 */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <FadeUp>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                Providers
              </span>
              <h2 className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
                云端与本机，自由切换
              </h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ink2">
                支持 OpenAI 兼容与 Anthropic Messages 两种协议，可为对话、语音、图像与视频分别设置默认模型。
              </p>
            </FadeUp>

            <FadeUp delay={0.08}>
              <div className="inline-flex items-center gap-1 rounded-full border border-line bg-well p-1">
                {FILTERS.map((item) => {
                  const active = item.id === filter;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      className={
                        active
                          ? "relative cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold text-ink transition-colors"
                          : "relative cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-medium text-ink3 transition-colors hover:text-ink2"
                      }
                    >
                      {active ? (
                        <motion.span
                          layoutId="mina-provider-filter"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full border border-line bg-surface shadow-[var(--shadow-control)]"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </FadeUp>
          </div>

          <motion.div layout className="mt-8 flex flex-wrap gap-2.5">
            {providers.map((provider) => {
              const isLocal = LOCAL_SET.has(provider);
              return (
                <motion.span
                  layout
                  key={provider}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={SPRING_SNAPPY}
                  className={
                    isLocal
                      ? "inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-4 py-2 text-[13px] font-medium text-accent"
                      : "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-medium text-ink"
                  }
                >
                  <span
                    className={
                      isLocal
                        ? "h-1.5 w-1.5 rounded-full bg-accent-fill"
                        : "h-1.5 w-1.5 rounded-full bg-ink3/45"
                    }
                  />
                  {provider}
                </motion.span>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 简约六项能力 */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <FadeUp>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
              Capabilities
            </span>
            <h2 className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
              为桌面对话打磨的细节
            </h2>
          </FadeUp>

          <StaggerGrid className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {MINA.features.map((feature) => (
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
        prev={{ label: "上一项", name: `${MIMI.name} ${MIMI.latin}`, href: MIMI.href }}
        next={{ label: "继续探索", name: MIDOU.name, href: MIDOU.href }}
      />
    </>
  );
}
