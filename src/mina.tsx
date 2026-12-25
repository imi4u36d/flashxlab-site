import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./site.css";
import "midou-ui/style.css";
import { Shell } from "./components/Shell";
import { MinaPage } from "./pages/MinaPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="mina">
      <MinaPage />
    </Shell>
  </StrictMode>,
);