import { Button, Magnetic, Pill, Reveal } from "midou-ui";

import { MIMI, SITE } from "../content";

export function Hero() {
  return (
    <section id="top" className="light-field">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <Reveal>
          <Pill tone="accent" dot pulse>
            flashXLab 出品
          </Pill>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-5 text-[40px] leading-[1.12] font-bold tracking-tight text-ink sm:text-6xl">
            把本地 AI
            <br />
            做成<span className="text-accent">顺手</span>的产品
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink2 sm:text-base">
            flashXLab 出品三款作品：咪咪把四个本地推理引擎收进同一个窗口；米娜连接云端与本机模型，
            是一个桌面对话 Agent；Midou UI 是两者共用的 React 组件库。模型与数据留在本机。
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={MIMI.download}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="primary" icon="download">
                  下载咪咪
                </Button>
              </a>
            </Magnetic>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="inline-flex">
              <Button variant="secondary" icon="external">
                GitHub
              </Button>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap gap-2">
            <Pill tone="neutral">macOS 12+</Pill>
            <Pill tone="neutral">Apple Silicon</Pill>
            <Pill tone="neutral">MIT 开源</Pill>
          </div>
        </Reveal>
      </div>
    </section>
  );
}