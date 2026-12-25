import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

import { MidouProvider, Toaster, type AccentTheme, type ThemeMode } from "midou-ui";

import {
  applyDocumentTheme,
  readSavedAccent,
  readSavedMode,
  resolveThemeMode,
  saveAccent,
  saveMode,
} from "../theme";
import { Footer } from "./Footer";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Nav, type PageId } from "./Nav";

export function Shell({ page, children }: { page: PageId; children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readSavedMode);
  const [accent, setAccentState] = useState<AccentTheme>(readSavedAccent);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    saveMode(next);
    applyDocumentTheme(resolveThemeMode(next), accent);
  };

  const setAccent = (next: AccentTheme) => {
    setAccentState(next);
    saveAccent(next);
    applyDocumentTheme(resolveThemeMode(mode), next);
  };

  useEffect(() => {
    const sync = () => applyDocumentTheme(resolveThemeMode(mode), accent);
    sync();

    if (mode !== "system") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [mode, accent]);

  return (
    <MidouProvider
      mode={mode}
      onModeChange={setMode}
      accent={accent}
      onAccentChange={setAccent}
    >
      <MotionConfig reducedMotion="user">
        <div id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
          <ScrollProgressBar />
          <Nav page={page} />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="bottom-right" />
        </div>
      </MotionConfig>
    </MidouProvider>
  );
}
