import { useState, type ReactNode } from "react";

import { MidouProvider, Toaster, type ThemeMode } from "midou-ui";

import { Footer } from "./Footer";
import { Nav, type PageId } from "./Nav";

// 主题选择持久化：midou-ui 的 MidouProvider 不存 localStorage，
// 深色外观系统下每次重开标签都会回退到 system，顶栏切换形同失效。
const MODE_KEY = "flashxlab:theme-mode";

function readSavedMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(MODE_KEY);
    return saved === "light" || saved === "dark" || saved === "system" ? saved : "system";
  } catch {
    return "system";
  }
}

export function Shell({ page, children }: { page: PageId; children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readSavedMode);
  const setMode = (next: ThemeMode) => {
    setModeState(next);
    try {
      localStorage.setItem(MODE_KEY, next);
    } catch {
      // 隐私模式下写不进 localStorage：保持当次会话内生效即可。
    }
  };

  return (
    <MidouProvider mode={mode} onModeChange={setMode} defaultAccent="ember">
      <Nav page={page} />
      <main>{children}</main>
      <Footer />
      <Toaster position="bottom-right" />
    </MidouProvider>
  );
}