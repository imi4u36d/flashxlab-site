import type { ReactNode } from "react";

import { MidouProvider, Toaster } from "midou-ui";

import { Footer } from "./Footer";
import { Nav, type PageId } from "./Nav";

export function Shell({ page, children }: { page: PageId; children: ReactNode }) {
  return (
    <MidouProvider defaultAccent="ember" defaultMode="system">
      <Nav page={page} />
      <main>{children}</main>
      <Footer />
      <Toaster position="bottom-right" />
    </MidouProvider>
  );
}