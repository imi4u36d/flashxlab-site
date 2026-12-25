import { MidouProvider, Toaster } from "midou-ui";

import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { ProjectGrid } from "./components/ProjectGrid";
import { MimiSection } from "./sections/MimiSection";
import { MidouSection } from "./sections/MidouSection";
import { MinaSection } from "./sections/MinaSection";

export function App() {
  return (
    <MidouProvider defaultAccent="ember" defaultMode="system">
      <Nav />
      <main>
        <Hero />
        <ProjectGrid />
        <MimiSection />
        <MinaSection />
        <MidouSection />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </MidouProvider>
  );
}