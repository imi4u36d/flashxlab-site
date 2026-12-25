import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "midou-ui/style.css";
import "./site.css";
import "./theme-overrides.css";
import { Shell } from "./components/Shell";
import { MidouPage } from "./pages/MidouPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="midou-ui">
      <MidouPage />
    </Shell>
  </StrictMode>,
);
