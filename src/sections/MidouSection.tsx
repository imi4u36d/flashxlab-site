import {
  AnimatedNumber,
  Button,
  Card,
  CopyButton,
  Icon,
  Kbd,
  Magnetic,
  Pill,
  Reveal,
  SpotlightCard,
  StaggerItem,
  StaggerList,
  toast,
} from "midou-ui";

import { MIDOU } from "../content";
import { MidouMark } from "../components/marks";

export function MidouSection() {
  return (
    <section id={MIDOU.id} className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Pill tone="accent">开源组件库</Pill>
              <Pill tone="neutral">npm · midou-ui</Pill>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MIDOU.version}
              </span>
            </div>
            <h2 className="mt-4 flex items-center gap-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              <MidouMark size={34} />
              {MIDOU.name}
            </h2>
            <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink2">
              {MIDOU.tagline}
            </p>
          </div>
        </Reveal>

        <StaggerList className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {MIDOU.stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <SpotlightCard className="p-5 text-center">
                <div className="text-3xl font-bold text-ink">
                  <AnimatedNumber value={stat.value} />
                </div>
                <div className="mt-1 text-[12.5px] text-ink2">{stat.label}</div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerList>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MIDOU.features.map((feature, index) => (
            <Reveal key={feature.title} delay={0.04 * index}>
              <div className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent">
                  <Icon name={feature.icon} size={15} />
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold text-ink">{feature.title}</div>
                  <div className="mt-1 text-[12.5px] leading-relaxed text-ink2">
                    {feature.body}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <Card variant="glass" padding="md" className="mx-auto mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center justify-center gap-3">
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
              <CopyButton text={MIDOU.install} size="sm" />
            </div>
            <p className="mt-3 text-center text-[11.5px] text-ink3">
              以上按钮、胶囊、键帽与复制按钮均为 Midou UI 真实组件——本页即由它构建，点「加载模型」试试。
            </p>
          </Card>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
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
            </Magnetic>
            <a
              href={MIDOU.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button variant="ghost" icon="external">
                GitHub
              </Button>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}