// Contadores anónimos para el panel de administrador de Pliego.
// Solo se manda qué se usó (por ejemplo "uso: unir-pdf"), nunca archivos, textos, nombres ni correos.
// No hay identificador de la persona: la visita única del día se marca aquí, en este navegador.
const cola = [];
let timer;

const limpiar = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9._/-]/g, "").slice(0, 80);

function enviar() {
  clearTimeout(timer);
  if (!cola.length) return;
  const ev = cola.splice(0, 20);
  try {
    fetch("/api/m", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ ev }) }).catch(() => {});
  } catch { /* sin internet: se pierde, no importa */ }
  if (cola.length) timer = setTimeout(enviar, 1500);
}

/** Suma 1 (o n) al contador tipo/clave de hoy. */
export function track(tipo, clave, n = 1) {
  if (typeof window === "undefined" || location.pathname.startsWith("/pro/admin")) return;
  if (!/^https:/.test(location.protocol)) return; // no contar pruebas en el computador
  const c = limpiar(clave);
  if (!c) return;
  cola.push([tipo, c, Math.max(1, Math.min(1000, Math.round(n)))]);
  clearTimeout(timer);
  timer = setTimeout(enviar, 2500);
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", enviar);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") enviar(); });
}

// Páginas: se agrupan para que el panel sea fácil de leer.
function paginaDe(path) {
  if (path === "/") return "inicio";
  const p = path.replace(/\/+$/, "").split("/").filter(Boolean);
  return p.slice(0, 2).join("/");
}

/** Se llama en cada cambio de página. La primera del día en este navegador cuenta como visita. */
export function trackPage(path) {
  if (path.startsWith("/pro/admin")) return;
  track("pagina", paginaDe(path));
  const hoy = new Date(Date.now() - 5 * 3600_000).toISOString().slice(0, 10);
  let ultima = "";
  try { ultima = localStorage.getItem("pliego.visita") || ""; } catch { /* modo privado */ }
  if (ultima === hoy) return;
  try { localStorage.setItem("pliego.visita", hoy); } catch { /* modo privado */ }
  track("visita", "unica");
  track("dispositivo", /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "celular" : "computador");
  // De dónde llegó: solo el nombre del sitio (google.com, instagram.com), nunca la dirección completa.
  let origen = "directo";
  try {
    const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\.|^m\.|^l\./, "") : "";
    if (host && host !== location.hostname) origen = host;
  } catch { /* sin origen */ }
  track("origen", origen);
}
