import { AnimatedNumber, Icon, Pill } from "midou-ui";

import { HOME_STATS, VISION } from "../content";
import { HeroStage } from "../components/home/HeroStage";
import { PipelineFlow } from "../components/home/PipelineFlow";
import { ProductBento } from "../components/home/ProductBento";
import { FadeUp, StaggerCell, StaggerGrid } from "../components/MotionPrimitives";

export function Home() {
  return (
    <>
      <HeroStage />

      <ProductBento />

      <PipelineFlow />

      {/* 愿景原则 */}
      <section id="vision" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <FadeUp className="flex flex-col items-start gap-3">
            <Pill tone="accent">{VISION.kicker}</Pill>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[40px]">
              我们相信的三件事
            </h2>
          </FadeUp>

          <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
            {VISION.principles.map((principle, idx) => (
              <StaggerCell key={principle.title}>
                <div className="fx-bento-card flex h-full flex-col rounded-[20px] p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-accent-soft text-accent">
                      <Icon name={principle.icon} size={18} />
                    </span>
                    <span className="font-mono text-[11px] text-ink3">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-5 text-[16px] font-bold tracking-tight text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink2">{principle.body}</p>
                </div>
              </StaggerCell>
            ))}
          </StaggerGrid>

          {/* 轻盈数字韵律条 */}
          <FadeUp delay={0.1} className="mt-12">
            <div className="grid grid-cols-2 divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-surface sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {HOME_STATS.map((stat) => (
                <div key={stat.label} className="px-6 py-7 text-center">
                  <div className="text-[34px] leading-none font-bold tracking-tight text-ink">
                    <AnimatedNumber value={stat.value} />
                  </div>
                  <div className="mt-2 text-[12.5px] text-ink2">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
