import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "midou-ui/style.css";
import "./site.css";
import "./theme-overrides.css";
import { Shell } from "./components/Shell";
import { Home } from "./pages/Home";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="home">
      <Home />
    </Shell>
  </StrictMode>,
);
