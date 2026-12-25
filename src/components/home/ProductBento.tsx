import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Icon, MiniRing, Pill, Tag, toast, useTheme } from "midou-ui";

import { MIDOU, MIMI, MINA } from "../../content";
import { ACCENT_OPTIONS } from "../../theme";
import { MidouMark } from "../marks";
import { FadeUp, StaggerCell, StaggerGrid } from "../MotionPrimitives";

const ENGINES = [
  { name: "Splash", port: ":8000" },
  { name: "oMLX", port: ":8100" },
  { name: "MTPLX", port: ":8200" },
  { name: "MLX-Serve", port: ":8300" },
] as const;

/** Safari 友好的 srgb 聚光边框卡：日间清透洁净，夜间光晕深邃。 */
function BentoCard({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const glow = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, color-mix(in srgb, var(--accent-fill) 12%, transparent) 0%, color-mix(in srgb, var(--accent-fill) 0%, transparent) 72%)`;

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`fx-bento-card relative overflow-hidden rounded-[22px] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        style={{ background: glow }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function ProductBento() {
  const { accent, setAccent, resolvedMode } = useTheme();
  const [hotEngine, setHotEngine] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHotEngine((prev) => (prev + 1) % ENGINES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="work" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <FadeUp className="flex flex-col items-start gap-3">
          <Pill tone="accent">作品展台</Pill>
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[40px]">
            三款作品，各自独立又彼此咬合
          </h2>
          <p className="max-w-2xl text-[14.5px] leading-relaxed text-ink2">
            从底层组件令牌、本机推理网关，到多模态桌面对话界面，每一层都可以单独使用，也能组合成完整的本地 AI 工作流。
          </p>
        </FadeUp>

        <StaggerGrid className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* 咪咪宽幅主卡 */}
          <StaggerCell className="lg:col-span-12">
            <BentoCard>
              <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-3">
                    <img
                      src={MIMI.icon}
                      alt=""
                      width={46}
                      height={46}
                      className="h-11 w-11 rounded-[12px] shadow-[var(--shadow-control)]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[20px] font-bold tracking-tight text-ink">
                          {MIMI.name}
                        </span>
                        <span className="font-mono text-xs text-ink3">{MIMI.latin}</span>
                        <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                          {MIMI.version}
                        </span>
                      </div>
                      <div className="text-[12px] text-ink3">macOS · Apple Silicon · 本地网关</div>
                    </div>
                  </div>

                  <p className="mt-5 text-[14.5px] leading-relaxed text-ink2">{MIMI.tagline}</p>

                  {/* 实时轮动 4 引擎端口 */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {ENGINES.map((engine, index) => {
                      const active = index === hotEngine;
                      return (
                        <button
                          key={engine.name}
                          type="button"
                          onClick={() => setHotEngine(index)}
                          className={
                            active
                              ? "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-accent-line bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent transition-all"
                              : "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-well px-2.5 py-1 font-mono text-[11px] text-ink2 transition-all hover:text-ink"
                          }
                        >
                          <span
                            className={
                              active
                                ? "h-1.5 w-1.5 rounded-full bg-good"
                                : "h-1.5 w-1.5 rounded-full bg-ink3/40"
                            }
                          />
                          {engine.name}
                          <span className="opacity-70">{engine.port}</span>
                        </button>
                      );
                    })}
                  </div>

                  <a
                    href={MIMI.href}
                    className="group mt-7 inline-flex items-center gap-1.5 rounded-full border border-line bg-well/70 px-4 py-2 text-[13px] font-semibold text-ink no-underline transition-colors hover:border-accent-line hover:bg-accent-soft hover:text-accent"
                  >
                    进入咪咪主页
                    <Icon
                      name="chevronRight"
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>

                {/* 右侧轻倾斜预览窗口 */}
                <a href={MIMI.href} className="group block no-underline">
                  <div className="fx-window-frame overflow-hidden rounded-[16px] p-1.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <img
                      src={MIMI.shot}
                      alt={MIMI.shotAlt}
                      width={2200}
                      height={1385}
                      className="w-full rounded-[11px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </a>
              </div>
            </BentoCard>
          </StaggerCell>

          {/* 米娜展卡 */}
          <StaggerCell className="lg:col-span-6">
            <BentoCard className="h-full">
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <img
                    src={MINA.icon}
                    alt=""
                    width={42}
                    height={42}
                    className="h-10 w-10 rounded-[11px] shadow-[var(--shadow-control)]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[18px] font-bold tracking-tight text-ink">
                        {MINA.name}
                      </span>
                      <span className="font-mono text-xs text-ink3">{MINA.latin}</span>
                    </div>
                  </div>
                  <span className="ml-auto rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                    {MINA.version}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-ink2">{MINA.blurb}</p>

                <div className="mt-5 grid flex-1 items-center gap-4 sm:grid-cols-[128px_1fr]">
                  <div className="overflow-hidden rounded-[14px] border border-line bg-well">
                    <img
                      src={MINA.portrait}
                      alt={MINA.portraitAlt}
                      className="aspect-square w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {MINA.providers.slice(0, 6).map((provider) => (
                      <Tag key={provider}>{provider}</Tag>
                    ))}
                  </div>
                </div>

                <a
                  href={MINA.href}
                  className="group mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent no-underline"
                >
                  进入米娜主页
                  <Icon
                    name="chevronRight"
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </BentoCard>
          </StaggerCell>

          {/* Midou UI 活体组件展卡 */}
          <StaggerCell className="lg:col-span-6">
            <BentoCard className="h-full">
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <MidouMark size={40} />
                  <div>
                    <div className="text-[18px] font-bold tracking-tight text-ink">
                      {MIDOU.name}
                    </div>
                  </div>
                  <span className="ml-auto rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                    {MIDOU.version}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-ink2">{MIDOU.blurb}</p>

                {/* 内嵌微型可交互实验台 */}
                <div className="mt-5 flex flex-1 flex-col justify-between gap-4 rounded-[16px] border border-line bg-well/75 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <MiniRing value={78} size={46} thickness={4} tone="accent" />
                      <div>
                        <div className="text-[12.5px] font-semibold text-ink">实时令牌演示</div>
                        <div className="text-[11px] text-ink3">点击色点或按钮体验</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toast.success("Midou UI 已响应", `当前主题：${accent}`)}
                      className="cursor-pointer rounded-full border border-accent-line bg-accent-soft px-3 py-1 text-[11.5px] font-semibold text-accent transition-transform active:scale-95"
                    >
                      触发 Toast
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                    {ACCENT_OPTIONS.map((item) => {
                      const active = accent === item.id;
                      const swatch = resolvedMode === "dark" ? item.swatchDark : item.swatch;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setAccent(item.id)}
                          aria-label={item.label}
                          className={
                            active
                              ? "h-5 w-5 cursor-pointer rounded-full ring-2 ring-ink ring-offset-2 ring-offset-well transition-transform hover:scale-110"
                              : "h-5 w-5 cursor-pointer rounded-full opacity-75 transition-all hover:scale-110 hover:opacity-100"
                          }
                          style={{ backgroundColor: swatch }}
                        />
                      );
                    })}
                    <span className="ml-auto font-mono text-[10.5px] text-ink3">
                      7 accents · 77 icons
                    </span>
                  </div>
                </div>

                <a
                  href={MIDOU.href}
                  className="group mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent no-underline"
                >
                  进入 Midou UI 主页
                  <Icon
                    name="chevronRight"
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </BentoCard>
          </StaggerCell>
        </StaggerGrid>
      </div>
    </section>
  );
}
