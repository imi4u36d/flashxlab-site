import { Icon, SpotlightCard, StaggerItem, StaggerList } from "midou-ui";

import { MIDOU, MIMI, MINA } from "../content";
import { MidouMark } from "./marks";

interface CardData {
  href: string;
  name: string;
  latin?: string;
  version: string;
  blurb: string;
  mark: React.ReactNode;
}

const CARDS: CardData[] = [
  {
    href: `#${MIMI.id}`,
    name: MIMI.name,
    latin: MIMI.latin,
    version: MIMI.version,
    blurb: "Mac 上的本地大模型控制台：四个推理引擎平级共存，模型广场、对话与本机网关一站配齐。",
    mark: (
      <img
        src={MIMI.icon}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-[10px]"
      />
    ),
  },
  {
    href: `#${MINA.id}`,
    name: MINA.name,
    latin: MINA.latin,
    version: MINA.version,
    blurb: "模型提供商驱动的桌面对话 Agent：云端与本机模型接入同一个窗口，对话、生图与语音样样来得。",
    mark: (
      <img
        src={MINA.icon}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-[10px]"
      />
    ),
  },
  {
    href: `#${MIDOU.id}`,
    name: MIDOU.name,
    version: MIDOU.version,
    blurb: "面向本地 AI 工具的 AI-First React 组件库：七套主题色、物理弹簧动效与零依赖图表开箱即用。",
    mark: <MidouMark size={40} />,
  },
];

export function ProjectGrid() {
  return (
    <section aria-label="项目一览" className="mx-auto max-w-6xl px-5 pb-6">
      <StaggerList className="grid gap-4 md:grid-cols-3">
        {CARDS.map((card) => (
          <StaggerItem key={card.href} className="h-full">
            <a href={card.href} className="block h-full no-underline">
              <SpotlightCard className="flex h-full flex-col p-5">
                <div className="flex items-center gap-3">
                  {card.mark}
                  <span className="text-[15px] font-bold text-ink">
                    {card.name}
                    {card.latin ? (
                      <span className="ml-1.5 font-mono text-xs font-medium text-ink3">
                        {card.latin}
                      </span>
                    ) : null}
                  </span>
                  <span className="ml-auto rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                    {card.version}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-ink2">{card.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-accent">
                  查看详情
                  <Icon name="chevronRight" size={13} />
                </span>
              </SpotlightCard>
            </a>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}