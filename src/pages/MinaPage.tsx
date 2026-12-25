import { Button, Callout, Card, Icon, Pill, Reveal, Tag } from "midou-ui";

import { MINA } from "../content";

export function MinaPage() {
  return (
    <>
      <section className="light-field">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="accent">桌面应用</Pill>
              <Pill tone="neutral">macOS 12+</Pill>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MINA.version}
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {MINA.name}{" "}
              <span className="font-mono text-2xl font-medium text-ink3">{MINA.latin}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink2">{MINA.tagline}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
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
              <span className="max-w-md text-[11.5px] leading-relaxed text-ink3">{MINA.note}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal delay={0.08}>
            <div className="flex justify-center">
              <img
                src={MINA.portrait}
                alt={MINA.portraitAlt}
                className="w-full max-w-[400px] rounded-[18px] border border-line"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="space-y-4">
            <Reveal>
              <Card variant="well" padding="md">
                <div className="text-[14px] font-bold text-ink">模型提供商模板</div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink2">
                  OpenAI 兼容与 Anthropic Messages 两种协议；保存后可测试连接、拉取模型列表，并设置对话 / 语音 / 图像 / 视频四类全局默认角色。
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {MINA.providers.map((provider) => (
                    <Tag key={provider}>{provider}</Tag>
                  ))}
                </div>
              </Card>
            </Reveal>
            <Reveal delay={0.08}>
              <Callout tone="info" icon="info" title="产品边界" description={MINA.note} />
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-ink">能力</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MINA.features.map((feature, index) => (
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
    </>
  );
}