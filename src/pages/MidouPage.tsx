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
  Tag,
  toast,
} from "midou-ui";

import { MidouMark } from "../components/marks";
import { MIDOU } from "../content";

export function MidouPage() {
  return (
    <>
      <section className="light-field">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="accent">开源组件库</Pill>
              <Pill tone="neutral">npm · midou-ui</Pill>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MIDOU.version}
              </span>
            </div>
            <h1 className="mt-4 flex items-center gap-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              <MidouMark size={40} />
              {MIDOU.name}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink2">
              {MIDOU.tagline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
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
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-ink">能力</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MIDOU.features.map((feature, index) => (
              <Reveal key={feature.title} delay={0.04 * index}>
                <div className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-accent-soft text-accent">
                    <Icon name={feature.icon} size={16} />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold text-ink">{feature.title}</div>
                    <div className="mt-1 text-[12.5px] leading-relaxed text-ink2">
                      {feature.body}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 md:grid-cols-2">
          <Reveal>
            <Card variant="glass" padding="md" className="h-full">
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
                以上按钮、胶囊、键帽与复制按钮均为 Midou UI 真实组件——本站即由它构建，点「加载模型」试试。
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card variant="well" padding="md" className="h-full">
              <div className="text-[14px] font-bold text-ink">安装与 AI 资产</div>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-[12px] bg-well p-3">
                <code className="block min-w-0 overflow-x-auto font-mono text-[12px] whitespace-nowrap text-ink2">
                  {MIDOU.install}
                </code>
                <CopyButton text={MIDOU.install} size="sm" className="shrink-0" />
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink2">
                npm 包内直接导出全套 AI 指导资产，AI 编码助手一次读取即可准确组合组件：
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {MIDOU.aiAssets.map((asset) => (
                  <Tag key={asset}>{asset}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}