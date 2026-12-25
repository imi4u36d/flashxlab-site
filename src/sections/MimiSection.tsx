import { Button, Card, CopyButton, GlowFrame, Icon, Magnetic, Pill, Reveal } from "midou-ui";

import { MIMI } from "../content";

export function MimiSection() {
  return (
    <section id={MIMI.id} className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="accent">桌面应用</Pill>
              <Pill tone="neutral">macOS 12+</Pill>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MIMI.version}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {MIMI.name}{" "}
              <span className="font-mono text-xl font-medium text-ink3">{MIMI.latin}</span>
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-ink2">{MIMI.tagline}</p>
          </Reveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {MIMI.features.map((feature, index) => (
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

          <Reveal delay={0.2}>
            <Card variant="well" padding="sm" className="mt-7">
              <div className="flex items-center justify-between gap-3">
                <code className="block min-w-0 overflow-x-auto font-mono text-[11.5px] leading-relaxed whitespace-nowrap text-ink2">
                  {MIMI.gateway}
                </code>
                <CopyButton text={MIMI.gateway} size="sm" className="shrink-0" />
              </div>
            </Card>
            <div className="mt-5 flex flex-wrap items-center gap-3">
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

        <Reveal delay={0.1}>
          <GlowFrame active radius={20} innerClassName="overflow-hidden rounded-[19px] bg-surface p-2">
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
  );
}