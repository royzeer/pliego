// Panel de administrador de Pliego (pliego.lat/pro/admin).
// Todo pide la clave de administrador (secreto ADMIN_SECRET en Cloudflare).
// Muestra estadísticas anónimas (tabla metricas), cuentas, pagos y permite dar o quitar Pro.
import { claveCorrecta, ensureCodigos } from "./codigos.js";
import { ensureMetricas, diaBogota } from "./metricas.js";
import { normEmail } from "./cuentas.js";
import { analiticaCloudflare } from "./cloudflare.js";

const DAY = 86400_000;

// Límite de intentos fallidos de clave por IP (contra quien intente adivinarla).
const fallos = new Map();
const muchosFallos = (ip) => (fallos.get(ip) || []).filter((t) => Date.now() - t < 15 * 60_000).length >= 10;
const anotarFallo = (ip) => {
  const lista = (fallos.get(ip) || []).filter((t) => Date.now() - t < 15 * 60_000);
  lista.push(Date.now());
  fallos.set(ip, lista);
  if (fallos.size > 5000) fallos.clear();
};

/** Revisa la clave. Devuelve una respuesta de error, o null si está bien. */
export async function revisarAdmin(env, body, ip, json) {
  if (!env.ADMIN_SECRET) return json({ error: "Falta crear el secreto ADMIN_SECRET en Cloudflare." }, 503);
  if (muchosFallos(ip)) return json({ error: "Demasiados intentos con clave incorrecta. Espera 15 minutos." }, 429);
  if (!(await claveCorrecta(env, body?.clave))) {
    anotarFallo(ip);
    return json({ error: "Clave de administrador incorrecta." }, 401);
  }
  return null;
}

const top = (filas, tipo, limite = 15) =>
  filas.filter((f) => f.tipo === tipo).sort((a, b) => b.n - a.n).slice(0, limite).map((f) => ({ clave: f.clave, n: f.n }));

/** POST /api/admin/resumen { clave, rango } -> todas las cifras del panel. rango = días (1, 7, 30, 90). */
export async function resumen(env, body, json) {
  await Promise.all([ensureMetricas(env), ensureCodigos(env)]);
  const rango = [1, 7, 30, 90, 365].includes(Number(body?.rango)) ? Number(body.rango) : 30;
  const ahora = Date.now();
  const hoy = diaBogota(ahora);
  const desde = (dias) => diaBogota(ahora - (dias - 1) * DAY);
  const db = env.DB;

  const cfPromesa = analiticaCloudflare(env, rango);
  const [visitas, serie, filas, usuarios, planes, pagos, pagosRango, ultimosPagos, codigos] = await db.batch([
    db.prepare(`SELECT
        SUM(CASE WHEN dia = ?1 THEN n ELSE 0 END) AS hoy,
        SUM(CASE WHEN dia >= ?2 THEN n ELSE 0 END) AS d7,
        SUM(CASE WHEN dia >= ?3 THEN n ELSE 0 END) AS d30
      FROM metricas WHERE tipo = 'visita' AND dia >= ?3`).bind(hoy, desde(7), desde(30)),
    db.prepare(`SELECT dia,
        SUM(CASE WHEN tipo = 'visita' THEN n ELSE 0 END) AS visitas,
        SUM(CASE WHEN tipo = 'pagina' THEN n ELSE 0 END) AS paginas,
        SUM(CASE WHEN tipo = 'uso' THEN n ELSE 0 END) AS usos,
        SUM(CASE WHEN tipo = 'descarga' THEN n ELSE 0 END) AS descargas
      FROM metricas WHERE dia >= ? GROUP BY dia ORDER BY dia`).bind(desde(30)),
    db.prepare("SELECT tipo, clave, SUM(n) AS n FROM metricas WHERE dia >= ? AND tipo != 'visita' GROUP BY tipo, clave").bind(desde(rango)),
    db.prepare(`SELECT COUNT(*) AS total,
        SUM(CASE WHEN pro_hasta > ?1 THEN 1 ELSE 0 END) AS pro,
        SUM(CASE WHEN creado >= ?2 THEN 1 ELSE 0 END) AS nuevos7,
        SUM(CASE WHEN creado >= ?3 THEN 1 ELSE 0 END) AS nuevos30
      FROM usuarios`).bind(ahora, ahora - 7 * DAY, ahora - 30 * DAY),
    db.prepare("SELECT COALESCE(pro_plan, 'otro') AS plan, COUNT(*) AS n FROM usuarios WHERE pro_hasta > ? GROUP BY pro_plan").bind(ahora),
    db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(valor), 0) AS total FROM pagos"),
    db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(valor), 0) AS total FROM pagos WHERE aprobado >= ?").bind(ahora - rango * DAY),
    db.prepare("SELECT p.id, p.plan, p.valor, p.aprobado, u.correo FROM pagos p LEFT JOIN usuarios u ON u.id = p.usuario ORDER BY p.aprobado DESC LIMIT 20"),
    db.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN usado_por IS NOT NULL THEN 1 ELSE 0 END) AS usados FROM codigos"),
  ]);

  const f = filas.results || [];
  const suma = (tipo) => f.filter((x) => x.tipo === tipo).reduce((a, x) => a + x.n, 0);
  const v = visitas.results?.[0] || {};
  const u = usuarios.results?.[0] || {};
  const c = codigos.results?.[0] || {};
  return json({
    hoy,
    rango,
    visitas: { hoy: v.hoy || 0, d7: v.d7 || 0, d30: v.d30 || 0 },
    serie: serie.results || [],
    totales: { paginas: suma("pagina"), usos: suma("uso"), conversiones: suma("conversion"), descargas: suma("descarga"), ocr: suma("ocr"), ia: suma("ia") },
    herramientas: top(f, "uso"),
    conversiones: top(f, "conversion"),
    paginas: top(f, "pagina"),
    descargas: top(f, "descarga", 10),
    origenes: top(f, "origen", 10),
    dispositivos: top(f, "dispositivo", 5),
    ia: top(f, "ia", 10),
    usuarios: { total: u.total || 0, pro: u.pro || 0, nuevos7: u.nuevos7 || 0, nuevos30: u.nuevos30 || 0, planes: planes.results || [] },
    pagos: {
      total: pagos.results?.[0] || { n: 0, total: 0 },
      rango: pagosRango.results?.[0] || { n: 0, total: 0 },
      ultimos: ultimosPagos.results || [],
    },
    codigos: { total: c.total || 0, usados: c.usados || 0 },
    // Visitas de Cloudflare Web Analytics (null si falta el secreto CF_API_TOKEN).
    cf: await cfPromesa,
  });
}

/** POST /api/admin/usuarios { clave, buscar } -> últimas 50 cuentas (o las que coinciden con el correo). */
export async function usuarios(env, body, json) {
  const buscar = normEmail(body?.buscar).slice(0, 100);
  const like = `%${buscar.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
  const { results } = await env.DB.prepare(
    `SELECT u.correo, u.creado, u.pro_plan, u.pro_hasta,
       (SELECT COUNT(*) FROM pagos p WHERE p.usuario = u.id) AS pagos
     FROM usuarios u ${buscar ? "WHERE u.correo LIKE ? ESCAPE '\\'" : ""} ORDER BY u.creado DESC LIMIT 50`,
  ).bind(...(buscar ? [like] : [])).all();
  return json({ usuarios: results || [] });
}

/** POST /api/admin/pro { clave, correo, dias, quitar } -> da días de Pro a una cuenta o se lo quita. */
export async function cambiarPro(env, body, json) {
  const correo = normEmail(body?.correo);
  if (!correo) return json({ error: "Escribe el correo de la cuenta." }, 400);
  const u = await env.DB.prepare("SELECT id, pro_hasta FROM usuarios WHERE correo = ?").bind(correo).first();
  if (!u) return json({ error: "No hay ninguna cuenta con ese correo." }, 404);
  if (body?.quitar) {
    await env.DB.prepare("UPDATE usuarios SET pro_plan = NULL, pro_hasta = NULL WHERE id = ?").bind(u.id).run();
    return json({ ok: true, correo, pro_hasta: null });
  }
  const dias = Math.floor(Number(body?.dias));
  if (!(dias >= 1 && dias <= 3650)) return json({ error: "Los días deben ser entre 1 y 3650." }, 400);
  const hasta = Math.max(Date.now(), u.pro_hasta || 0) + dias * DAY;
  await env.DB.prepare("UPDATE usuarios SET pro_plan = ?, pro_hasta = ? WHERE id = ?").bind("regalo", hasta, u.id).run();
  return json({ ok: true, correo, pro_hasta: hasta });
}
