import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./site.css";
import "midou-ui/style.css";
import { Shell } from "./components/Shell";
import { MidouPage } from "./pages/MidouPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="midou-ui">
      <MidouPage />
    </Shell>
  </StrictMode>,
);