import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/globals.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are prerendered to HTML at build time (scripts/prerender.mjs), so the browser hydrates that HTML.
// Sections that mount on scroll differ from the prerendered copy on purpose; React re-renders just those, quietly.
if (root.hasChildNodes()) hydrateRoot(root, app, { onRecoverableError: () => undefined });
else createRoot(root).render(app);
