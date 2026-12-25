import {
  AnimatedNumber,
  Button,
  Icon,
  Magnetic,
  Pill,
  Reveal,
  SpotlightCard,
  StaggerItem,
  StaggerList,
  Tag,
} from "midou-ui";

import { CHAIN, HOME_STATS, MIDOU, MIMI, MINA, SITE, VISION } from "../content";
import { MidouMark } from "../components/marks";

const WORK = [MIMI, MINA, MIDOU] as const;

// 首页星座图：flashXLab 在顶，三个作品环绕；连线描边入场、节点轻浮沉。
function Constellation() {
  const edges = [
    { d: "M196 84 L104 148", delay: "0.1s" },
    { d: "M244 84 L336 148", delay: "0.25s" },
    { d: "M96 204 L196 268", delay: "0.55s" },
    { d: "M344 204 L244 268", delay: "0.7s" },
  ];
  return (
    <svg viewBox="0 0 440 340" className="w-full max-w-[440px]" aria-hidden="true">
      <circle cx="220" cy="52" r="46" fill="var(--accent-soft)" opacity="0.45" />
      {edges.map((edge) => (
        <path
          key={edge.d}
          d={edge.d}
          pathLength={1}
          className="fx-draw"
          style={{ animationDelay: edge.delay }}
          stroke="var(--accent-line)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      ))}
      <g className="fx-float">
        <g transform="translate(188,20)">
          <rect width="64" height="64" rx="18" fill="url(#fx-hero-mark)" />
          <path d="M35 9 16 36h12l-3 19 23-29H36z" fill="#fff" />
        </g>
        <defs>
          <linearGradient id="fx-hero-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fb923c" />
            <stop offset="1" stopColor="#c2410c" />
          </linearGradient>
        </defs>
      </g>
      <g className="fx-float" style={{ animationDelay: "-2s" }}>
        <image href="/assets/app-icon.webp" x="68" y="148" width="56" height="56" />
        <text x="96" y="228" textAnchor="middle" fontSize="12" fill="currentColor">
          咪咪
        </text>
      </g>
      <g className="fx-float" style={{ animationDelay: "-4s" }}>
        <image href="/assets/mina-icon.webp" x="316" y="148" width="56" height="56" />
        <text x="344" y="228" textAnchor="middle" fontSize="12" fill="currentColor">
          米娜
        </text>
      </g>
      <g className="fx-float" style={{ animationDelay: "-6s" }}>
        <g transform="translate(192,260) scale(1.75)">
          <rect width="32" height="32" rx="9" fill="url(#fx-hero-mark)" />
          <path
            d="M9 21V11l4.5 6L18 11v10M21.5 11v10"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <text x="220" y="322" textAnchor="middle" fontSize="12" fill="currentColor">
          Midou UI
        </text>
      </g>
    </svg>
  );
}

export function Home() {
  return (
    <>
      <section className="light-field">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <Pill tone="accent" dot pulse>
                flashXLab 出品
              </Pill>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[40px] leading-[1.12] font-bold tracking-tight text-ink sm:text-6xl">
                {VISION.title[0]}
                <br />
                {VISION.title[1]}
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink2 sm:text-base">
                {VISION.lead}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a href="#work" className="inline-flex">
                    <Button variant="primary" icon="chevronDown">
                      看看我们的作品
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
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex justify-center">
            <Constellation />
          </Reveal>
        </div>
      </section>

      <section id="vision" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-col items-start gap-3">
              <Pill tone="accent">{VISION.kicker}</Pill>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                我们相信的三件事
              </h2>
            </div>
          </Reveal>
          <StaggerList className="mt-8 grid gap-4 md:grid-cols-3">
            {VISION.principles.map((principle) => (
              <StaggerItem key={principle.title}>
                <SpotlightCard className="flex h-full flex-col p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-accent-soft text-accent">
                    <Icon name={principle.icon} size={17} />
                  </span>
                  <div className="mt-4 text-[15px] font-bold text-ink">{principle.title}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink2">{principle.body}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      <section id="work" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-col items-start gap-3">
              <Pill tone="accent">我们的工作</Pill>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                三款作品，一条链路
              </h2>
              <p className="max-w-2xl text-[14px] leading-relaxed text-ink2">
                Midou UI 从咪咪沉淀、反哺两个应用；米娜再通过咪咪的网关接入本机模型——组件、引擎与对话是同一条链路。
              </p>
            </div>
          </Reveal>

          <StaggerList className="mt-8 grid gap-4 md:grid-cols-3">
            {WORK.map((project) => (
              <StaggerItem key={project.id} className="h-full">
                <a href={project.href} className="block h-full no-underline">
                  <SpotlightCard className="flex h-full flex-col p-6">
                    <div className="flex items-center gap-3">
                      {"icon" in project ? (
                        <img
                          src={project.icon}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-[11px]"
                        />
                      ) : (
                        <MidouMark size={44} />
                      )}
                      <span className="text-[16px] font-bold text-ink">
                        {project.name}
                        {"latin" in project && project.latin ? (
                          <span className="ml-1.5 font-mono text-xs font-medium text-ink3">
                            {project.latin}
                          </span>
                        ) : null}
                      </span>
                      <span className="ml-auto rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                        {project.version}
                      </span>
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed text-ink2">{project.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.highlights.map((highlight) => (
                        <Tag key={highlight}>{highlight}</Tag>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 text-[12.5px] font-medium text-accent">
                      进入项目页
                      <Icon name="chevronRight" size={13} />
                    </span>
                  </SpotlightCard>
                </a>
              </StaggerItem>
            ))}
          </StaggerList>

          <StaggerList className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {HOME_STATS.map((stat) => (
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

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {CHAIN.map((node, index) => (
                <span key={node.name} className="flex items-center gap-3">
                  {index > 0 ? <Icon name="chevronRight" size={16} className="text-ink3" /> : null}
                  <a
                    href={node.href}
                    className="flex items-center gap-2 rounded-[12px] border border-line bg-surface px-3.5 py-2 text-ink no-underline transition-colors hover:border-accent-line"
                  >
                    <Icon name={node.icon} size={15} className="text-accent" />
                    <span className="text-[13px] font-semibold">{node.name}</span>
                    <span className="text-[11.5px] text-ink3">{node.role}</span>
                  </a>
                </span>
              ))}
            </div>
            <p className="mt-3 text-center text-[11.5px] text-ink3">
              米娜通过咪咪的网关接入本机模型；两个应用共用 Midou UI 的令牌与动效。
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}