import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { GlassFilter } from "./components/ui";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <GlassFilter />
  </StrictMode>,
);
