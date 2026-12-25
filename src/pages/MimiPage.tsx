import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button, CopyButton, Icon, Pill } from "midou-ui";

import { MIMI, MINA } from "../content";
import {
  EASE_SMOOTH,
  FadeUp,
  ParallaxFrame,
  SPRING_SNAPPY,
  StaggerCell,
  StaggerGrid,
} from "../components/MotionPrimitives";
import { PageTransitionLinks } from "../components/PageTransitionLinks";

type GatewayTab = "curl" | "openai" | "claude";

const GATEWAY_SNIPPETS: ReadonlyArray<{
  id: GatewayTab;
  label: string;
  code: string;
}> = [
  {
    id: "curl",
    label: "curl",
    code: `curl http://127.0.0.1:9000/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "你的模型名",
    "messages": [{"role": "user", "content": "你好"}],
    "stream": true
  }'`,
  },
  {
    id: "openai",
    label: "OpenAI SDK",
    code: `from openai import OpenAI\n\nclient = OpenAI(base_url="http://127.0.0.1:9000/v1", api_key="mimi")\nresp = client.chat.completions.create(\n    model="你的模型名",\n    messages=[{"role": "user", "content": "你好"}],\n)`,
  },
  {
    id: "claude",
    label: "Claude Code",
    code: `export ANTHROPIC_BASE_URL=http://127.0.0.1:9000\nexport ANTHROPIC_API_KEY=mimi\nclaude`,
  },
];

export function MimiPage() {
  const [tab, setTab] = useState<GatewayTab>("curl");
  const current = GATEWAY_SNIPPETS.find((item) => item.id === tab) ?? GATEWAY_SNIPPETS[0];

  return (
    <>
      {/* 极简通透首屏 */}
      <section className="fx-sub-field">
        <div className="mx-auto max-w-5xl px-5 pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
          <FadeUp inView={false}>
            <div className="inline-flex flex-wrap items-center justify-center gap-2">
              <Pill tone="accent">桌面应用</Pill>
              <Pill tone="neutral">macOS 12+</Pill>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MIMI.version}
              </span>
            </div>
          </FadeUp>

          <FadeUp inView={false} delay={0.06} className="mt-6 flex items-center justify-center gap-4">
            <img
              src={MIMI.icon}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-[16px] shadow-[var(--shadow-control)]"
            />
            <h1 className="text-left text-[38px] leading-none font-bold tracking-[-0.03em] text-ink sm:text-[54px]">
              {MIMI.name}
              <span className="ml-2.5 font-mono text-[20px] font-medium text-ink3 sm:text-[26px]">
                {MIMI.latin}
              </span>
            </h1>
          </FadeUp>

          <FadeUp inView={false} delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl text-[15.5px] leading-[1.75] text-ink2">
              {MIMI.tagline}
            </p>
          </FadeUp>

          <FadeUp inView={false} delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={MIMI.download}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="primary" icon="download">
                  下载 .dmg
                </Button>
              </a>
              <a
                href={MIMI.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="secondary" icon="external">
                  GitHub
                </Button>
              </a>
            </div>
            <p className="mt-4 text-[12px] text-ink3">
              ad-hoc 签名，未经公证；首次打开请右键应用 →「打开」。
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 悬浮主视觉窗口（轻微滚动视差） */}
      <section className="px-5 pb-16 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <ParallaxFrame offset={10}>
            <FadeUp delay={0.08}>
              <div className="fx-window-frame overflow-hidden rounded-[22px] p-2 sm:p-2.5">
                <img
                  src={MIMI.shot}
                  alt={MIMI.shotAlt}
                  width={2200}
                  height={1385}
                  className="w-full rounded-[15px]"
                />
              </div>
            </FadeUp>
          </ParallaxFrame>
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
              克制但完整的能力边界
            </h2>
          </FadeUp>

          <StaggerGrid className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {MIMI.features.map((feature) => (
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

      {/* 本机网关 + 系统要求 / 快速开始（双栏极简编辑风） */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-12 px-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <FadeUp className="min-w-0">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
              Local Gateway
            </span>
            <h2 className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-ink">
              一个回环地址，两种协议
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-ink2">
              OpenAI 与 Claude 共用{" "}
              <code className="font-mono text-[12.5px] text-ink">http://127.0.0.1:9000</code>
              ，API Key 填任意字符串即可。
            </p>

            {/* 弹簧切换标签 */}
            <div className="mt-6 flex items-center gap-1 border-b border-line">
              {GATEWAY_SNIPPETS.map((item) => {
                const active = item.id === tab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={
                      active
                        ? "relative cursor-pointer px-3.5 pb-2.5 text-[12.5px] font-semibold text-ink transition-colors"
                        : "relative cursor-pointer px-3.5 pb-2.5 text-[12.5px] font-medium text-ink3 transition-colors hover:text-ink2"
                    }
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="mimi-gw-tab"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-accent-fill"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 overflow-hidden rounded-[14px] border border-line bg-well">
              <div className="flex items-center justify-between border-b border-line px-4 py-2">
                <span className="font-mono text-[11px] text-ink3">{current.label}</span>
                <CopyButton text={current.code} size="sm" />
              </div>
              <AnimatePresence mode="wait">
                <motion.pre
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                  className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.7] text-ink2"
                >
                  <code>{current.code}</code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </FadeUp>

          <FadeUp delay={0.08} className="min-w-0 space-y-10">
            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-ink">系统要求</h3>
              <dl className="mt-4 divide-y divide-line border-t border-b border-line">
                {MIMI.requirements.map((req) => (
                  <div key={req.k} className="flex items-baseline justify-between gap-4 py-3 text-[13px]">
                    <dt className="shrink-0 font-medium text-ink3">{req.k}</dt>
                    <dd className="text-right text-ink">{req.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-ink">快速开始</h3>
              <ol className="mt-4 space-y-4 border-l border-line pl-5">
                {MIMI.steps.map((step, index) => (
                  <li key={step} className="relative text-[13.5px] leading-relaxed text-ink2">
                    <span className="absolute top-0.5 -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border border-line bg-surface font-mono text-[10px] font-semibold text-accent">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </FadeUp>
        </div>
      </section>

      <PageTransitionLinks
        prev={{ label: "返回", name: "flashXLab 首页", href: "/" }}
        next={{ label: "继续探索", name: `${MINA.name} ${MINA.latin}`, href: MINA.href }}
      />
    </>
  );
}
