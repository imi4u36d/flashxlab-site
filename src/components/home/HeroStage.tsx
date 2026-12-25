import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { Button, Icon, Magnetic, Pill, useTheme } from "midou-ui";

import { MIDOU, MIMI, MINA, SITE, VISION } from "../../content";
import { ACCENT_OPTIONS } from "../../theme";
import { EASE_SMOOTH, SPRING_SNAPPY } from "../MotionPrimitives";

type NodeId = "hub" | "mimi" | "mina" | "midou";

interface StageNodeInfo {
  id: NodeId;
  name: string;
  badge: string;
  meta: string;
  desc: string;
  href?: string;
}

const NODE_INFO: Record<NodeId, StageNodeInfo> = {
  hub: {
    id: "hub",
    name: "flashXLab",
    badge: "LOCAL AI STACK",
    meta: "3 Works · MIT",
    desc: "组件库、推理控制台与桌面对话 Agent 组成同一条本地链路。",
  },
  mimi: {
    id: "mimi",
    name: "咪咪 Mimi",
    badge: MIMI.version,
    meta: "127.0.0.1:9000 · 4 Engines",
    desc: "统一管理 Splash / oMLX / MTPLX / MLX-Serve，对外暴露 OpenAI 与 Claude 接口。",
    href: MIMI.href,
  },
  mina: {
    id: "mina",
    name: "米娜 MINA",
    badge: MINA.version,
    meta: "Cloud + Local MIMI",
    desc: "连接云端或本机模型网关，支持流式对话、图像视频生成与语音回复。",
    href: MINA.href,
  },
  midou: {
    id: "midou",
    name: "Midou UI",
    badge: MIDOU.version,
    meta: "7 Accents · 6 Springs",
    desc: "两款应用共用的 React 19 + Tailwind v4 AI-First 组件库。",
    href: MIDOU.href,
  },
};

function ArchitectureStage() {
  const { accent, resolvedMode } = useTheme();
  const [selected, setSelected] = useState<NodeId>("mimi");
  const stageRef = useRef<HTMLDivElement | null>(null);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(ryRaw, { stiffness: 220, damping: 24 });

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ryRaw.set(px * 12);
    rxRaw.set(-py * 10);
  };

  const handleLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  const active = NODE_INFO[selected];
  const activeSwatch =
    ACCENT_OPTIONS.find((item) => item.id === accent)?.[
      resolvedMode === "dark" ? "swatchDark" : "swatch"
    ] ?? "#f97316";

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto w-full max-w-[490px] [perspective:1100px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="fx-bento-card relative overflow-hidden rounded-[26px] p-5 sm:p-6"
      >
        {/* 内部极柔和主题光晕 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-52 w-72 -translate-x-1/2 rounded-full opacity-20 blur-3xl transition-colors duration-500 dark:opacity-35"
          style={{ backgroundColor: activeSwatch }}
        />

        {/* 舞台顶部微型状态栏 */}
        <div className="relative flex items-center justify-between text-[11px] font-medium text-ink3">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeSwatch }}
            />
            flashxlab.topology
          </span>
          <span className="rounded-full border border-line bg-well px-2.5 py-0.5 font-mono text-[10.5px] text-ink2">
            interactive
          </span>
        </div>

        {/* SVG 3D 拓扑画布：节点与文字间距充足，零重叠 */}
        <div className="relative mt-2">
          <svg
            viewBox="0 0 440 310"
            className="h-auto w-full select-none"
            aria-label="flashXLab 作品拓扑"
          >
            <defs>
              <linearGradient id="stage-brand-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fb923c" />
                <stop offset="1" stopColor="#c2410c" />
              </linearGradient>
              <linearGradient id="stage-midou-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={activeSwatch} />
                <stop offset="1" stopColor="var(--accent)" />
              </linearGradient>
              <clipPath id="stage-mimi-clip">
                <rect x="46" y="122" width="56" height="56" rx="14" />
              </clipPath>
              <clipPath id="stage-mina-clip">
                <rect x="338" y="122" width="56" height="56" rx="14" />
              </clipPath>
            </defs>

            {/* 柔和轨道圆环 */}
            <g className="fx-orbit-slow" style={{ transformOrigin: "220px 150px" }}>
              <circle
                cx="220"
                cy="150"
                r="118"
                fill="none"
                stroke="var(--line)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </g>
            <circle cx="220" cy="150" r="70" fill="none" stroke="var(--line)" strokeWidth="1" opacity="0.65" />

            {/* 贝塞尔能量连线 + 流动数据包 */}
            {[
              { id: "mimi", d: "M192 66 Q116 82 88 122", delay: "0s" },
              { id: "mina", d: "M248 66 Q324 82 352 122", delay: "0.7s" },
              { id: "midou", d: "M102 178 Q138 232 192 246", delay: "1.4s" },
              { id: "mina", d: "M338 178 Q302 232 248 246", delay: "2.1s" },
              { id: "mimi", d: "M104 150 Q220 128 336 150", delay: "2.6s" },
            ].map((edge, idx) => {
              const highlighted = selected === "hub" || selected === edge.id;
              return (
                <g key={idx}>
                  <path
                    d={edge.d}
                    pathLength={1}
                    fill="none"
                    stroke={highlighted ? "var(--accent-line)" : "var(--line-strong)"}
                    strokeWidth={highlighted ? 1.8 : 1.1}
                    strokeLinecap="round"
                    className="fx-draw transition-all duration-300"
                    style={{ animationDelay: `${0.08 * idx}s` }}
                  />
                  {highlighted ? (
                    <path
                      d={edge.d}
                      pathLength={1}
                      fill="none"
                      stroke="var(--accent-fill)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      className="fx-packet"
                      style={{ animationDelay: edge.delay }}
                    />
                  ) : null}
                </g>
              );
            })}

            {/* 中心顶节点：flashXLab */}
            <g
              role="button"
              tabIndex={0}
              onClick={() => setSelected("hub")}
              onMouseEnter={() => setSelected("hub")}
              onKeyDown={(e) => e.key === "Enter" && setSelected("hub")}
              className="fx-float cursor-pointer outline-none"
            >
              <circle
                cx="220"
                cy="48"
                r={selected === "hub" ? 36 : 30}
                fill="var(--accent-soft)"
                opacity={selected === "hub" ? 0.9 : 0.45}
                className="transition-all duration-300"
              />
              <rect x="192" y="20" width="56" height="56" rx="16" fill="url(#stage-brand-grad)" />
              <path d="M223 30 207 52h10l-2 15 19-24h-11z" fill="#fff" />
              <text
                x="220"
                y="96"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="600"
                fill="var(--ink)"
              >
                flashXLab
              </text>
            </g>

            {/* 左节点：咪咪 */}
            <g
              role="button"
              tabIndex={0}
              onClick={() => setSelected("mimi")}
              onMouseEnter={() => setSelected("mimi")}
              onKeyDown={(e) => e.key === "Enter" && setSelected("mimi")}
              className="fx-float cursor-pointer outline-none"
              style={{ animationDelay: "-2.2s" }}
            >
              <rect
                x="41"
                y="117"
                width="66"
                height="66"
                rx="18"
                fill={selected === "mimi" ? "var(--accent-soft)" : "transparent"}
                stroke={selected === "mimi" ? "var(--accent-fill)" : "var(--line)"}
                strokeWidth={selected === "mimi" ? 1.8 : 1}
                className="transition-all duration-300"
              />
              <image
                href="/assets/app-icon.webp"
                x="46"
                y="122"
                width="56"
                height="56"
                clipPath="url(#stage-mimi-clip)"
              />
              <text
                x="74"
                y="204"
                textAnchor="middle"
                fontSize="12"
                fontWeight={selected === "mimi" ? "700" : "500"}
                fill={selected === "mimi" ? "var(--ink)" : "var(--ink2)"}
              >
                咪咪 Mimi
              </text>
            </g>

            {/* 右节点：米娜 */}
            <g
              role="button"
              tabIndex={0}
              onClick={() => setSelected("mina")}
              onMouseEnter={() => setSelected("mina")}
              onKeyDown={(e) => e.key === "Enter" && setSelected("mina")}
              className="fx-float cursor-pointer outline-none"
              style={{ animationDelay: "-4.1s" }}
            >
              <rect
                x="333"
                y="117"
                width="66"
                height="66"
                rx="18"
                fill={selected === "mina" ? "var(--accent-soft)" : "transparent"}
                stroke={selected === "mina" ? "var(--accent-fill)" : "var(--line)"}
                strokeWidth={selected === "mina" ? 1.8 : 1}
                className="transition-all duration-300"
              />
              <image
                href="/assets/mina-icon.webp"
                x="338"
                y="122"
                width="56"
                height="56"
                clipPath="url(#stage-mina-clip)"
              />
              <text
                x="366"
                y="204"
                textAnchor="middle"
                fontSize="12"
                fontWeight={selected === "mina" ? "700" : "500"}
                fill={selected === "mina" ? "var(--ink)" : "var(--ink2)"}
              >
                米娜 MINA
              </text>
            </g>

            {/* 底节点：Midou UI */}
            <g
              role="button"
              tabIndex={0}
              onClick={() => setSelected("midou")}
              onMouseEnter={() => setSelected("midou")}
              onKeyDown={(e) => e.key === "Enter" && setSelected("midou")}
              className="fx-float cursor-pointer outline-none"
              style={{ animationDelay: "-5.5s" }}
            >
              <rect
                x="187"
                y="211"
                width="66"
                height="66"
                rx="18"
                fill={selected === "midou" ? "var(--accent-soft)" : "transparent"}
                stroke={selected === "midou" ? "var(--accent-fill)" : "var(--line)"}
                strokeWidth={selected === "midou" ? 1.8 : 1}
                className="transition-all duration-300"
              />
              <g transform="translate(192, 216) scale(1.75)">
                <rect width="32" height="32" rx="9" fill="url(#stage-midou-grad)" />
                <path
                  d="M9 21V11l4.5 6L18 11v10M21.5 11v10"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <text
                x="220"
                y="298"
                textAnchor="middle"
                fontSize="12"
                fontWeight={selected === "midou" ? "700" : "500"}
                fill={selected === "midou" ? "var(--ink)" : "var(--ink2)"}
              >
                Midou UI
              </text>
            </g>
          </svg>
        </div>

        {/* 底部实时遥测面板 */}
        <div className="relative mt-3 min-h-[82px] rounded-[16px] border border-line bg-well/80 p-3.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[13.5px] font-bold text-ink">{active.name}</span>
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                    {active.badge}
                  </span>
                </div>
                <span className="font-mono text-[10.5px] text-ink3">{active.meta}</span>
              </div>
              <div className="mt-1.5 flex items-end justify-between gap-3">
                <p className="text-[12px] leading-relaxed text-ink2">{active.desc}</p>
                {active.href ? (
                  <a
                    href={active.href}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink no-underline transition-colors hover:border-accent-line hover:text-accent"
                  >
                    进入
                    <Icon name="chevronRight" size={11} />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export function HeroStage() {
  const { accent, setAccent, resolvedMode } = useTheme();

  return (
    <section className="fx-hero-field relative overflow-x-clip">
      {/* 极细腻渐变消隐点阵网格 */}
      <div aria-hidden="true" className="fx-dot-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          >
            <Pill tone="accent" dot pulse>
              flashXLab · 本地 AI 套件
            </Pill>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
            className="mt-5 text-[42px] leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[62px]"
          >
            {VISION.title[0]}
            <br />
            <span className="fx-shimmer-title">{VISION.title[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_SMOOTH }}
            className="mt-5 max-w-xl text-[15px] leading-[1.7] text-ink2 sm:text-[16px]"
          >
            {VISION.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_SMOOTH }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#work" className="inline-flex">
                <Button variant="primary" icon="chevronDown">
                  探索作品
                </Button>
              </a>
            </Magnetic>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button variant="secondary" icon="external">
                GitHub
              </Button>
            </a>
          </motion.div>

          {/* 实时 7 色强调色切换条：点击即时驱动整站光场与拓扑 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_SMOOTH }}
            className="mt-9 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface/90 px-3.5 py-2 shadow-[var(--shadow-control)]"
          >
            <span className="text-[11.5px] font-medium text-ink3">试试切换主题色</span>
            <div role="radiogroup" aria-label="实时主题色" className="flex items-center gap-1.5">
              {ACCENT_OPTIONS.map((item) => {
                const isActive = accent === item.id;
                const swatch = resolvedMode === "dark" ? item.swatchDark : item.swatch;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => setAccent(item.id)}
                    className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="hero-accent-ring"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full border-[1.5px]"
                        style={{ borderColor: swatch }}
                      />
                    ) : null}
                    <span
                      className="h-3.5 w-3.5 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform hover:scale-110"
                      style={{ backgroundColor: swatch }}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE_SMOOTH }}
        >
          <ArchitectureStage />
        </motion.div>
      </div>
    </section>
  );
}
