import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "midou-ui/style.css";
import "./site.css";
import "./theme-overrides.css";
import { Shell } from "./components/Shell";
import { MimiPage } from "./pages/MimiPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="mimi">
      <MimiPage />
    </Shell>
  </StrictMode>,
);
