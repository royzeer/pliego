// Códigos de regalo de Pliego Pro.
// Roycer los crea desde el panel /pro/admin con su clave de administrador (secreto ADMIN_SECRET en Cloudflare).
// Cada código sirve una sola vez y suma sus días al Pro de la cuenta que lo canjea, igual que un pago.
import { currentUser, publicUser } from "./cuentas.js";

const DAY = 86400_000;
const enc = new TextEncoder();
// Sin letras ni números que se confundan (0/O, 1/I/L).
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

let ready = false;
export async function ensureCodigos(env) {
  if (ready) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS codigos (codigo TEXT PRIMARY KEY, dias INTEGER NOT NULL, nota TEXT, creado INTEGER NOT NULL, usado_por TEXT, usado INTEGER)").run();
  ready = true;
}

const sha256 = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(String(s))));
export async function claveCorrecta(env, clave) {
  if (!env.ADMIN_SECRET || typeof clave !== "string" || !clave) return false;
  const [a, b] = await Promise.all([sha256(clave), sha256(env.ADMIN_SECRET)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function nuevoCodigo() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  const chars = [...bytes].map((b) => ALFABETO[b % ALFABETO.length]).join("");
  return `${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}
const normCodigo = (s) => {
  const c = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return c.length === 12 ? `${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8, 12)}` : "";
};

/** POST /api/admin/codigos { clave, dias, cantidad, nota } -> { codigos } */
export async function crearCodigos(env, body, json) {
  if (!env.ADMIN_SECRET) return json({ error: "Falta crear el secreto ADMIN_SECRET en Cloudflare." }, 503);
  if (!(await claveCorrecta(env, body?.clave))) return json({ error: "Clave de administrador incorrecta." }, 401);
  const dias = Math.floor(Number(body?.dias));
  const cantidad = Math.floor(Number(body?.cantidad) || 1);
  if (!(dias >= 1 && dias <= 3650)) return json({ error: "Los días deben ser entre 1 y 3650." }, 400);
  if (!(cantidad >= 1 && cantidad <= 50)) return json({ error: "Puedes crear entre 1 y 50 códigos a la vez." }, 400);
  const nota = String(body?.nota || "").slice(0, 100);
  await ensureCodigos(env);
  const codigos = Array.from({ length: cantidad }, nuevoCodigo);
  const ahora = Date.now();
  await env.DB.batch(codigos.map((c) => env.DB.prepare("INSERT INTO codigos (codigo, dias, nota, creado) VALUES (?, ?, ?, ?)").bind(c, dias, nota, ahora)));
  return json({ codigos, dias });
}

/** POST /api/admin/codigos/lista { clave } -> últimos códigos creados y si ya se usaron. */
export async function listarCodigos(env, body, json) {
  if (!env.ADMIN_SECRET) return json({ error: "Falta crear el secreto ADMIN_SECRET en Cloudflare." }, 503);
  if (!(await claveCorrecta(env, body?.clave))) return json({ error: "Clave de administrador incorrecta." }, 401);
  await ensureCodigos(env);
  const { results } = await env.DB.prepare(
    "SELECT c.codigo, c.dias, c.nota, c.creado, c.usado, u.correo AS usado_por FROM codigos c LEFT JOIN usuarios u ON u.id = c.usado_por ORDER BY c.creado DESC LIMIT 100",
  ).all();
  return json({ codigos: results || [] });
}

/** POST /api/cuenta/canjear { codigo } -> suma los días del código al Pro de la cuenta con sesión. */
export async function canjearCodigo(env, request, body, json) {
  const u = await currentUser(env, request);
  if (!u) return json({ error: "Inicia sesión o crea tu cuenta para usar el código." }, 401);
  const codigo = normCodigo(body?.codigo);
  if (!codigo) return json({ error: "Ese código no es válido. Revisa que esté completo." }, 400);
  await ensureCodigos(env);
  const fila = await env.DB.prepare("SELECT dias, usado_por FROM codigos WHERE codigo = ?").bind(codigo).first();
  if (!fila) return json({ error: "Ese código no existe. Revisa que esté bien escrito." }, 404);
  if (fila.usado_por) return json({ error: "Ese código ya fue usado." }, 409);
  const ahora = Date.now();
  // Solo un canje gana aunque lleguen dos a la vez.
  const marca = await env.DB.prepare("UPDATE codigos SET usado_por = ?, usado = ? WHERE codigo = ? AND usado_por IS NULL").bind(u.id, ahora, codigo).run();
  if (!marca.meta?.changes) return json({ error: "Ese código ya fue usado." }, 409);
  const hasta = Math.max(ahora, u.pro_hasta || 0) + fila.dias * DAY;
  await env.DB.prepare("UPDATE usuarios SET pro_plan = ?, pro_hasta = ? WHERE id = ?").bind("regalo", hasta, u.id).run();
  const nuevo = await env.DB.prepare("SELECT * FROM usuarios WHERE id = ?").bind(u.id).first();
  return json({ usuario: publicUser(nuevo), dias: fila.dias });
}
