// Visitas de pliego.lat desde Cloudflare Web Analytics (API GraphQL de Cloudflare).
// Necesita el secreto CF_API_TOKEN: un token de Cloudflare con permiso "Account Analytics: Read".
// Opcional: CF_ACCOUNT_ID. Si no está, se averigua con el mismo token.
// Estos datos los mide Cloudflare sin cookies; aquí solo se leen cifras agregadas.

const API = "https://api.cloudflare.com/client/v4";
const HOST = /(^|\.)pliego\.lat$/;
const DAY = 86400_000;
let cuenta = "";
const cache = new Map(); // rango -> { t, datos }

async function cf(env, path, init) {
  const res = await fetch(API + path, { ...init, headers: { authorization: `Bearer ${env.CF_API_TOKEN}`, "content-type": "application/json" } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && !data.errors) throw new Error(`Cloudflare respondió ${res.status}`);
  return data;
}

async function idCuenta(env) {
  if (env.CF_ACCOUNT_ID) return env.CF_ACCOUNT_ID;
  if (cuenta) return cuenta;
  const d = await cf(env, "/accounts?per_page=5");
  cuenta = d.result?.[0]?.id || "";
  if (!cuenta) throw new Error("El token de Cloudflare no tiene acceso a la cuenta.");
  return cuenta;
}

const QUERY = `query Pliego($cuenta: string!, $desde30: Date!, $desde: Date!) {
  viewer {
    accounts(filter: { accountTag: $cuenta }) {
      dias: rumPageloadEventsAdaptiveGroups(filter: { date_geq: $desde30 }, limit: 5000) {
        count
        sum { visits }
        dimensions { date requestHost }
      }
      origenes: rumPageloadEventsAdaptiveGroups(filter: { date_geq: $desde }, limit: 2000) {
        sum { visits }
        dimensions { requestHost refererHost }
      }
      dispositivos: rumPageloadEventsAdaptiveGroups(filter: { date_geq: $desde }, limit: 100) {
        sum { visits }
        dimensions { requestHost deviceType }
      }
      paises: rumPageloadEventsAdaptiveGroups(filter: { date_geq: $desde }, limit: 500) {
        sum { visits }
        dimensions { requestHost countryName }
      }
      paginas: rumPageloadEventsAdaptiveGroups(filter: { date_geq: $desde }, limit: 1000) {
        count
        dimensions { requestHost requestPath }
      }
    }
  }
}`;

const agrupar = (filas, campo, valor, limite) => {
  const m = new Map();
  for (const f of filas) {
    if (!HOST.test(f.dimensions.requestHost || "")) continue;
    const k = f.dimensions[campo] || "";
    m.set(k, (m.get(k) || 0) + valor(f));
  }
  return [...m].map(([clave, n]) => ({ clave, n })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, limite);
};

/** Cifras de Cloudflare Web Analytics para el panel, o { error } si no se pudieron leer. */
export async function analiticaCloudflare(env, rango) {
  if (!env.CF_API_TOKEN) return null;
  const guardado = cache.get(rango);
  if (guardado && Date.now() - guardado.t < 5 * 60_000) return guardado.datos;
  try {
    const ahora = Date.now();
    const dia = (ms) => new Date(ms).toISOString().slice(0, 10); // Cloudflare usa días en hora UTC
    const hoy = dia(ahora);
    const vars = { cuenta: await idCuenta(env), desde30: dia(ahora - 29 * DAY), desde: dia(ahora - (Math.min(rango, 30) - 1) * DAY) };
    const r = await cf(env, "/graphql", { method: "POST", body: JSON.stringify({ query: QUERY, variables: vars }) });
    if (r.errors?.length) throw new Error(r.errors[0].message || "Error de Cloudflare");
    const a = r.data?.viewer?.accounts?.[0];
    if (!a) throw new Error("No llegaron datos de Cloudflare.");

    const porDia = new Map();
    for (const f of a.dias) {
      if (!HOST.test(f.dimensions.requestHost || "")) continue;
      const d = porDia.get(f.dimensions.date) || { dia: f.dimensions.date, visitas: 0, paginas: 0 };
      d.visitas += f.sum.visits;
      d.paginas += f.count;
      porDia.set(f.dimensions.date, d);
    }
    const serie = [...porDia.values()].sort((x, y) => (x.dia < y.dia ? -1 : 1));
    const sumaDesde = (desde) => serie.filter((d) => d.dia >= desde).reduce((s, d) => s + d.visitas, 0);
    const datos = {
      visitas: { hoy: sumaDesde(hoy), d7: sumaDesde(dia(ahora - 6 * DAY)), d30: sumaDesde(vars.desde30) },
      paginasVistas: serie.filter((d) => d.dia >= vars.desde).reduce((s, d) => s + d.paginas, 0),
      serie,
      origenes: agrupar(a.origenes, "refererHost", (f) => f.sum.visits, 10).map((x) => ({ ...x, clave: x.clave.replace(/^www\./, "") || "directo" })),
      dispositivos: agrupar(a.dispositivos, "deviceType", (f) => f.sum.visits, 5),
      paises: agrupar(a.paises, "countryName", (f) => f.sum.visits, 10),
      paginas: agrupar(a.paginas, "requestPath", (f) => f.count, 15),
    };
    // Las visitas desde el mismo sitio no son "origen": se quitan.
    datos.origenes = datos.origenes.filter((x) => !HOST.test(x.clave));
    cache.set(rango, { t: Date.now(), datos });
    return datos;
  } catch (err) {
    return { error: String(err?.message || err).slice(0, 200) };
  }
}
