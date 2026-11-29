// Estadísticas anónimas de Pliego para el panel de administrador.
// Solo se guardan contadores por día: cuántas visitas, qué herramienta se usó, qué conversión,
// cuántas descargas, de qué sitio llegaron (solo el nombre del sitio) y si era celular o computador.
// No se guardan archivos, textos, correos, IP ni ningún identificador de la persona.

// Tipos de contador permitidos. Cualquier otro se descarta.
const TIPOS = new Set(["visita", "pagina", "uso", "conversion", "descarga", "ocr", "ia", "origen", "dispositivo"]);
const CLAVE = /^[a-z0-9][a-z0-9._/-]{0,79}$/;
const MAX_EVENTOS = 20;

let ready = false;
export async function ensureMetricas(env) {
  if (ready) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS metricas (dia TEXT NOT NULL, tipo TEXT NOT NULL, clave TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, tipo, clave))").run();
  ready = true;
}

/** Fecha de hoy en Colombia (UTC-5), como 2026-11-29. */
export const diaBogota = (ms = Date.now()) => new Date(ms - 5 * 3600_000).toISOString().slice(0, 10);

const sumar = (env, dia, tipo, clave, n) =>
  env.DB.prepare("INSERT INTO metricas (dia, tipo, clave, n) VALUES (?, ?, ?, ?) ON CONFLICT (dia, tipo, clave) DO UPDATE SET n = n + excluded.n").bind(dia, tipo, clave, n);

/** Suma un contador desde el servidor (por ejemplo, cada uso de la IA). Nunca falla hacia afuera. */
export async function contar(env, tipo, clave, n = 1) {
  if (!env.DB) return;
  try {
    await ensureMetricas(env);
    await sumar(env, diaBogota(), tipo, clave, n).run();
  } catch { /* las estadísticas nunca deben romper una herramienta */ }
}

/** POST /api/m { ev: [[tipo, clave, n], ...] } -> contadores anónimos que manda el navegador. */
export async function recibirMetricas(env, body, json) {
  const lista = Array.isArray(body?.ev) ? body.ev.slice(0, MAX_EVENTOS) : [];
  const suma = new Map();
  for (const e of lista) {
    if (!Array.isArray(e)) continue;
    const [tipo, clave] = e;
    const n = Math.floor(Number(e[2] ?? 1));
    if (!TIPOS.has(tipo) || typeof clave !== "string" || !CLAVE.test(clave) || !(n >= 1 && n <= 1000)) continue;
    const k = `${tipo}\u0000${clave}`;
    suma.set(k, (suma.get(k) || 0) + n);
  }
  if (!suma.size) return json({ ok: true });
  await ensureMetricas(env);
  const dia = diaBogota();
  await env.DB.batch([...suma].map(([k, n]) => {
    const [tipo, clave] = k.split("\u0000");
    return sumar(env, dia, tipo, clave, n);
  }));
  return json({ ok: true });
}
