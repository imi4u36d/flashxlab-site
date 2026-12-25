import {
  Button,
  Card,
  CopyButton,
  GlowFrame,
  Icon,
  Magnetic,
  Pill,
  Reveal,
  Row,
} from "midou-ui";

import { MIMI } from "../content";

export function MimiPage() {
  return (
    <>
      <section className="light-field">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="accent">桌面应用</Pill>
              <Pill tone="neutral">macOS 12+</Pill>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MIMI.version}
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {MIMI.name}{" "}
              <span className="font-mono text-2xl font-medium text-ink3">{MIMI.latin}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink2">
              {MIMI.tagline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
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
              </Magnetic>
              <a
                href={MIMI.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="ghost" icon="external">
                  GitHub
                </Button>
              </a>
              <span className="text-[11.5px] text-ink3">
                ad-hoc 签名，未经公证；首次打开请右键 →「打开」。
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 pb-4">
          <Reveal delay={0.1}>
            <GlowFrame
              active
              radius={20}
              innerClassName="overflow-hidden rounded-[19px] bg-surface p-2"
            >
              <img
                src={MIMI.shot}
                alt={MIMI.shotAlt}
                className="w-full rounded-[13px]"
                loading="lazy"
              />
            </GlowFrame>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-ink">能力</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MIMI.features.map((feature, index) => (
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
        <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 lg:grid-cols-2">
          <Reveal>
            <Card variant="well" padding="md" className="h-full">
              <div className="text-[14px] font-bold text-ink">本机网关</div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink2">
                OpenAI 与 Claude 两种格式共用同一个端口，API Key 填任意字符串即可；接口只监听本机回环。
              </p>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-[12px] bg-well p-3">
                <code className="block min-w-0 overflow-x-auto font-mono text-[11.5px] leading-relaxed whitespace-nowrap text-ink2">
                  {MIMI.gateway}
                </code>
                <CopyButton text={MIMI.gateway} size="sm" className="shrink-0" />
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card padding="md" className="h-full">
              <div className="text-[14px] font-bold text-ink">系统要求</div>
              <div className="mt-2 divide-y divide-line">
                {MIMI.requirements.map((req) => (
                  <Row key={req.k} title={req.k} detail={req.v} />
                ))}
              </div>
              <div className="mt-5 text-[14px] font-bold text-ink">快速开始</div>
              <ol className="mt-2 space-y-2">
                {MIMI.steps.map((step, index) => (
                  <li key={step} className="flex gap-2.5 text-[12.5px] leading-relaxed text-ink2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[10.5px] font-semibold text-accent">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}