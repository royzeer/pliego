import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./app.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Registra el service worker para poder instalar Pliego como app y usarlo sin internet.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
    // En la app instalada, baja las librerías de PDF cuando el navegador esté libre
    // para que las herramientas funcionen sin internet aunque aún no se hayan usado.
    if (window.matchMedia("(display-mode: standalone)").matches) {
      const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 3000));
      idle(() => import("./lib/pdflib").then((m) => m.preloadPdfTools()));
    }
  });
}
