import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./site.css";
import "midou-ui/style.css";
import { Shell } from "./components/Shell";
import { MimiPage } from "./pages/MimiPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="mimi">
      <MimiPage />
    </Shell>
  </StrictMode>,
);