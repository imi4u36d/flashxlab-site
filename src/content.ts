import type { IconName } from "midou-ui";

export const SITE = {
  name: "flashXLab",
  url: "https://flashxlab.com",
  github: "https://github.com/imi4u36d",
} as const;

export interface Feature {
  icon: IconName;
  title: string;
  body: string;
}

export const MIMI = {
  id: "mimi",
  name: "咪咪",
  latin: "Mimi",
  version: "v3.1.1",
  tagline:
    "Mac 上的本地大模型控制台。安装推理引擎、下载模型、对话，并把本机变成任何 AI 客户端都能接入的接口。模型与数据留在本机。",
  repo: "https://github.com/imi4u36d/mimi",
  download: "https://github.com/imi4u36d/mimi/releases/latest",
  icon: "/assets/app-icon.webp",
  shot: "/assets/overview.webp",
  shotAlt: "咪咪概览页：活跃会话、推理读数与本机接口",
  gateway: `curl http://127.0.0.1:9000/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "你的模型名", "messages": [{"role": "user", "content": "你好"}], "stream": true}'`,
  features: [
    {
      icon: "engines",
      title: "引擎共存",
      body: "Splash、oMLX、MTPLX、MLX-Serve 四个运行时平级共存，应用内安装与更新，端口自动分配。",
    },
    {
      icon: "models",
      title: "模型广场",
      body: "从 Hugging Face、HF-Mirror 或 ModelScope 搜索仓库，GGUF 按量化选择；下载中心支持暂停与断点续传。",
    },
    {
      icon: "chat",
      title: "对话与画廊",
      body: "流式输出、思考块、图片输入与视频生成；作品自动进画廊，文件留在本机目录。",
    },
    {
      icon: "link",
      title: "本机网关",
      body: "OpenAI 与 Claude 两种格式共用 127.0.0.1:9000 一个端口，任何 AI 客户端都能接入；接口只监听本机回环。",
    },
    {
      icon: "terminal",
      title: "CLI 与 MCP",
      body: "mimi 命令行与 stdio MCP 服务器，把状态、指标、引擎启停交给 Claude Code、Codex 这类 agent。",
    },
    {
      icon: "shield",
      title: "数据留在本机",
      body: "引擎、模型与会话都在本机；删除应用不会删除它们。",
    },
  ] satisfies Feature[],
} as const;

export const MINA = {
  id: "mina",
  name: "米娜",
  latin: "MINA",
  version: "v0.2.2",
  tagline:
    "由模型提供商驱动的桌面对话 Agent。连接云端模型，或连接独立运行的本机 MIMI / Ollama / LM Studio，在同一个窗口里完成流式对话、图像与视频生成、语音回复。",
  repo: "https://github.com/imi4u36d/mina",
  icon: "/assets/mina-icon.webp",
  portrait: "/assets/mina-chibi.webp",
  portraitAlt: "米娜娘——MINA 的官方看板形象",
  note: "MINA 不附带推理引擎，也不在本地下载模型权重；仓库不预设公开安装包，可从源码构建（make install）。",
  features: [
    {
      icon: "globe",
      title: "多模型提供商",
      body: "OpenAI 兼容与 Anthropic 两种协议；内置本机 MIMI、OpenAI、Anthropic、DeepSeek、OpenRouter、Gemini、Ollama、LM Studio、硅基流动与自定义模板。",
    },
    {
      icon: "chat",
      title: "对话体验",
      body: "流式输出、思考块与 Markdown；支持图片输入与截图粘贴；历史可搜索、置顶并归属工作区。",
    },
    {
      icon: "image",
      title: "生成能力",
      body: "模型可通过工具调用生成图片、视频与语音，结果直接出现在对话里。",
    },
    {
      icon: "microphone",
      title: "身份与声音",
      body: "内置官方身份米娜娘；可配置 System Prompt、参考形象照与音色，语音回复按句合成、连续播放。",
    },
    {
      icon: "code",
      title: "omp 编码 Agent",
      body: "对话可切换到 code 引擎，由 omp 以 ACP 子进程运行，权限请求在对话内处理。",
    },
    {
      icon: "link",
      title: "与咪咪搭档",
      body: "选择「本机 MIMI」模板即可接入咪咪网关，对话、语音、图像与视频走同一个地址。",
    },
  ] satisfies Feature[],
} as const;

export const MIDOU = {
  id: "midou-ui",
  name: "Midou UI",
  version: "v0.4.0",
  tagline:
    "面向本地 AI 引擎与桌面工具的多主题、物理动效、AI-First React 19 + Tailwind v4 组件库。咪咪与米娜共用它的同一套视觉语言。",
  repo: "https://github.com/imi4u36d/midou-ui",
  npm: "https://www.npmjs.com/package/midou-ui",
  install: "npm install midou-ui motion",
  stats: [
    { value: 7, label: "套 WCAG 校准主题色" },
    { value: 77, label: "枚双色语义图标" },
    { value: 6, label: "条统一物理弹簧曲线" },
    { value: 21, label: "个组件族" },
  ],
  features: [
    {
      icon: "brain",
      title: "AI-First 交付",
      body: "npm 包内直接分发 llms.txt、llms-full.txt、registry.json、SKILL.md 与 Cursor Rules，AI 编码助手一次读取即可准确组合组件。",
    },
    {
      icon: "palette",
      title: "七套主题色",
      body: "ember / cobalt / emerald / violet / rose / cyan / graphite；日间、夜间与跟随系统，支持局部嵌套与品牌色覆盖。",
    },
    {
      icon: "bolt",
      title: "物理弹簧动效",
      body: "基于 motion 的六条统一弹簧曲线：共享元素滑块、聚光卡片、流光边框与流式打字，完整尊重 prefers-reduced-motion。",
    },
    {
      icon: "gauge",
      title: "零图表依赖",
      body: "自带纯 SVG 动效图表：AreaChart、BarChart、DonutChart、RadialGauge、MiniRing 与 HeatmapChart。",
    },
    {
      icon: "compose",
      title: "对话组件族",
      body: "Composer、SendButton、ReasoningPicker、ThinkingIndicator 与 ResourceMeter，为 AI 产品打磨的输入与状态原语。",
    },
    {
      icon: "fileText",
      title: "开箱即用样式",
      body: "midou-ui/style.css 含全部设计令牌与组件类，无需再配 Tailwind；peer 依赖只有 react / react-dom。",
    },
  ] satisfies Feature[],
} as const;