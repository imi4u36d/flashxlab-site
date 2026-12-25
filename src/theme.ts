import type { AccentTheme, ThemeMode } from "midou-ui";

export const MODE_KEY = "flashxlab:theme-mode";
export const ACCENT_KEY = "flashxlab:theme-accent";

export const THEME_COLORS = {
  light: "#fbfbfc",
  dark: "#0b0b0e",
} as const;

export interface AccentOption {
  id: AccentTheme;
  label: string;
  swatch: string;
  swatchDark: string;
}

export const ACCENT_OPTIONS: readonly AccentOption[] = [
  { id: "ember", label: "琥珀", swatch: "#ea580c", swatchDark: "#fb923c" },
  { id: "cobalt", label: "钴蓝", swatch: "#2563eb", swatchDark: "#60a5fa" },
  { id: "emerald", label: "翡翠", swatch: "#059669", swatchDark: "#34d399" },
  { id: "violet", label: "靛紫", swatch: "#7c3aed", swatchDark: "#a78bfa" },
  { id: "rose", label: "玫瑰", swatch: "#e11d48", swatchDark: "#fb7185" },
  { id: "cyan", label: "冰青", swatch: "#0891b2", swatchDark: "#22d3ee" },
  { id: "graphite", label: "石墨", swatch: "#27272a", swatchDark: "#e4e4e7" },
] as const;

const VALID_MODES = new Set<ThemeMode>(["light", "dark", "system"]);
const VALID_ACCENTS = new Set<AccentTheme>(ACCENT_OPTIONS.map((a) => a.id));

export function readSavedMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(MODE_KEY);
    return saved && VALID_MODES.has(saved as ThemeMode) ? (saved as ThemeMode) : "system";
  } catch {
    return "system";
  }
}

export function saveMode(mode: ThemeMode) {
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {
    // 隐私模式或禁用存储时仅维持当前会话。
  }
}

export function readSavedAccent(): AccentTheme {
  try {
    const saved = localStorage.getItem(ACCENT_KEY);
    return saved && VALID_ACCENTS.has(saved as AccentTheme) ? (saved as AccentTheme) : "ember";
  } catch {
    return "ember";
  }
}

export function saveAccent(accent: AccentTheme) {
  try {
    localStorage.setItem(ACCENT_KEY, accent);
  } catch {
    // 隐私模式或禁用存储时仅维持当前会话。
  }
}

export function resolveThemeMode(mode: ThemeMode): "light" | "dark" {
  if (mode === "light" || mode === "dark") return mode;
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function upsertMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]:not([media])`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * 同步 Safari / WebKit 及其他浏览器的根级主题状态：
 * - 显式切换 html.light / html.dark 与 data-theme
 * - 同步 html / body 的 inline color-scheme 与 background-color
 * - 动态重写无 media 的 meta[name="color-scheme"] 与 meta[name="theme-color"]，
 *   彻底避免系统处于夜间模式、网页切回日间时 Safari 顶部/边缘与合成层残留灰色暗幕。
 */
export function applyDocumentTheme(resolved: "light" | "dark", accent?: AccentTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const bg = THEME_COLORS[resolved];

  root.classList.toggle("dark", resolved === "dark");
  root.classList.toggle("light", resolved === "light");
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
  root.style.backgroundColor = bg;

  if (accent) {
    root.dataset.accent = accent;
  }

  if (document.body) {
    document.body.style.colorScheme = resolved;
    document.body.style.backgroundColor = bg;
  }

  document.head
    .querySelectorAll('meta[name="theme-color"][media]')
    .forEach((node) => node.remove());

  upsertMeta("color-scheme", resolved);
  upsertMeta("theme-color", bg);
}
