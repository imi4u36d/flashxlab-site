import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// 引入顺序：site.css（Tailwind utility + token 桥接）在前，midou-ui 在后，
// 让库的主题变量在级联中胜出（与 mimi / mina 应用一致）。
import "./site.css";
import "midou-ui/style.css";
import { Shell } from "./components/Shell";
import { Home } from "./pages/Home";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell page="home">
      <Home />
    </Shell>
  </StrictMode>,
);