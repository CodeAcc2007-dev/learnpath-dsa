import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import DsaCourse from "./dsa/DsaCourse";
import "./reset.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DsaCourse />
  </StrictMode>,
);
