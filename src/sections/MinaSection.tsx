import { Button, Icon, Pill, Reveal } from "midou-ui";

import { MINA } from "../content";

export function MinaSection() {
  return (
    <section id={MINA.id} className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
        <Reveal delay={0.1} className="order-2 lg:order-1">
          <div className="flex justify-center">
            <img
              src={MINA.portrait}
              alt={MINA.portraitAlt}
              className="w-full max-w-[380px] rounded-[18px] border border-line"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="accent">桌面应用</Pill>
              <Pill tone="neutral">macOS 12+</Pill>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink2">
                {MINA.version}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {MINA.name}{" "}
              <span className="font-mono text-xl font-medium text-ink3">{MINA.latin}</span>
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-ink2">{MINA.tagline}</p>
          </Reveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {MINA.features.map((feature, index) => (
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
      </div>
    </section>
  );
}