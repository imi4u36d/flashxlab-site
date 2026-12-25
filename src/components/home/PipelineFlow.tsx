import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CopyButton, Icon, Pill, Tag } from "midou-ui";

import { MIDOU, MIMI, MINA } from "../../content";
import { EASE_SMOOTH, FadeUp, SPRING_SNAPPY } from "../MotionPrimitives";

type StageKey = "midou" | "mimi" | "mina";

const STAGES: ReadonlyArray<{
  key: StageKey;
  step: string;
  title: string;
  subtitle: string;
  href: string;
  icon: "palette" | "engines" | "chat";
}> = [
  {
    key: "midou",
    step: "01",
    title: "Midou UI",
    subtitle: "设计系统与物理动效",
    href: MIDOU.href,
    icon: "palette",
  },
  {
    key: "mimi",
    step: "02",
    title: "咪咪 Mimi",
    subtitle: "多引擎与本机网关",
    href: MIMI.href,
    icon: "engines",
  },
  {
    key: "mina",
    step: "03",
    title: "米娜 MINA",
    subtitle: "桌面对话与生成 Agent",
    href: MINA.href,
    icon: "chat",
  },
];

export function PipelineFlow() {
  const [active, setActive] = useState<StageKey>("mimi");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <FadeUp className="flex flex-col items-start gap-3">
          <Pill tone="accent">一条链路</Pill>
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[40px]">
            从界面令牌到本地推理闭环
          </h2>
          <p className="max-w-2xl text-[14.5px] leading-relaxed text-ink2">
            点击切换不同层，看看三款作品如何在同一台 Mac 上协同工作。
          </p>
        </FadeUp>

        {/* 三步可交互滑块 */}
        <FadeUp delay={0.08} className="mt-8">
          <div className="grid gap-3 rounded-[20px] border border-line bg-well/70 p-2 sm:grid-cols-3">
            {STAGES.map((stage) => {
              const selected = stage.key === active;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => setActive(stage.key)}
                  className="relative flex cursor-pointer items-center gap-3 rounded-[14px] px-4 py-3.5 text-left transition-colors"
                >
                  {selected ? (
                    <motion.span
                      layoutId="pipeline-active-bg"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-[14px] border border-line bg-surface shadow-[var(--shadow-control)]"
                    />
                  ) : null}
                  <span
                    className={
                      selected
                        ? "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent"
                        : "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-surface/60 text-ink3"
                    }
                  >
                    <Icon name={stage.icon} size={17} />
                  </span>
                  <span className="relative z-10 min-w-0">
                    <span className="block font-mono text-[10.5px] text-ink3">{stage.step}</span>
                    <span className="block text-[14px] font-bold text-ink">{stage.title}</span>
                    <span className="block truncate text-[12px] text-ink2">{stage.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* 平滑切换演示面板 */}
        <div className="fx-bento-card mt-5 overflow-hidden rounded-[22px] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {active === "midou" ? (
              <motion.div
                key="midou"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-accent">
                    LAYER 01 · DESIGN & MOTION
                  </span>
                  <h3 className="mt-2 text-[22px] font-bold tracking-tight text-ink">
                    一套语言贯通咪咪与米娜
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink2">
                    随 npm 包直接导出 llms.txt、registry.json 与 Agent Skill，AI 编码助手可以零幻觉地组合组件、弹簧曲线与深浅色语义令牌。
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {MIDOU.aiAssets.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
                <div className="rounded-[16px] border border-line bg-well p-4">
                  <div className="flex items-center justify-between gap-2">
                    <code className="overflow-x-auto font-mono text-[12px] whitespace-nowrap text-ink">
                      {MIDOU.install}
                    </code>
                    <CopyButton text={MIDOU.install} size="sm" className="shrink-0" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    {[
                      { k: "7", v: "主题色" },
                      { k: "6", v: "弹簧曲线" },
                      { k: "77", v: "语义图标" },
                    ].map((m) => (
                      <div key={m.v} className="rounded-[10px] border border-line bg-surface py-2.5">
                        <div className="font-mono text-[16px] font-bold text-ink">{m.k}</div>
                        <div className="text-[10.5px] text-ink3">{m.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : active === "mimi" ? (
              <motion.div
                key="mimi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-accent">
                    LAYER 02 · LOCAL GATEWAY
                  </span>
                  <h3 className="mt-2 text-[22px] font-bold tracking-tight text-ink">
                    四个引擎平级共存，统一 9000 端口
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink2">
                    本机回环地址同时兼容 OpenAI 与 Claude 两种接口协议，Cursor、Zed、Claude Code 与米娜都能直接接入。
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <Tag>/v1/chat/completions</Tag>
                    <Tag>/v1/messages</Tag>
                    <Tag>/v1/models</Tag>
                  </div>
                </div>
                <div className="rounded-[16px] border border-line bg-well p-4 font-mono text-[12px]">
                  <div className="flex items-center justify-between border-b border-line pb-2.5 text-ink2">
                    <span>http://127.0.0.1:9000/v1</span>
                    <span className="inline-flex items-center gap-1.5 text-good">
                      <span className="h-1.5 w-1.5 rounded-full bg-good" />
                      loopback
                    </span>
                  </div>
                  <div className="mt-3 space-y-1.5 text-[11.5px] text-ink2">
                    <div className="flex justify-between">
                      <span>Splash</span>
                      <span className="text-ink3">:8000</span>
                    </div>
                    <div className="flex justify-between font-semibold text-ink">
                      <span>oMLX</span>
                      <span className="text-accent">:8100 · active</span>
                    </div>
                    <div className="flex justify-between">
                      <span>MTPLX</span>
                      <span className="text-ink3">:8200</span>
                    </div>
                    <div className="flex justify-between">
                      <span>MLX-Serve</span>
                      <span className="text-ink3">:8300</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="mina"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-accent">
                    LAYER 03 · CONVERSATION AGENT
                  </span>
                  <h3 className="mt-2 text-[22px] font-bold tracking-tight text-ink">
                    对话、多模态生成与编码 Agent
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink2">
                    选择「本机 MIMI」模板即可无缝衔接咪咪网关；也可随时切到 OpenAI、Anthropic、DeepSeek 等云端模型。
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <Tag>流式对话</Tag>
                    <Tag>图像 / 视频 / 语音</Tag>
                    <Tag>omp 编码 Agent</Tag>
                  </div>
                </div>
                <div className="space-y-2.5 rounded-[16px] border border-line bg-well p-4 text-[12.5px]">
                  <div className="ml-auto max-w-[85%] rounded-[12px] bg-accent-soft px-3.5 py-2 text-ink">
                    连接本机 MIMI，看看当前可用能力。
                  </div>
                  <div className="max-w-[92%] rounded-[12px] border border-line bg-surface px-3.5 py-2.5 leading-relaxed text-ink2">
                    已通过 <code className="font-mono text-[11px] text-accent">127.0.0.1:9000</code>{" "}
                    接入本地网关，支持流式推理、思考块、图片与视频生成。
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
