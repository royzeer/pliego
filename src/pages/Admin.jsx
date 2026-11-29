import { useCallback, useEffect, useState } from "react";
import { TopBar } from "../components/Layout";
import { TOOLS } from "../data/tools";
import { FORMATS } from "../data/formats";
import { adminCreateCodes, adminListCodes, adminSummary, adminUsers, adminSetPro, formatDate, PLAN_NAMES } from "../lib/pro";

// Panel solo para el dueño de Pliego. La clave es el secreto ADMIN_SECRET guardado en Cloudflare.
// Se guarda solo mientras esta pestaña esté abierta (sessionStorage) y se borra al cerrarla o al salir.
const SKEY = "pliego.admin";
const readClave = () => { try { return sessionStorage.getItem(SKEY) || ""; } catch { return ""; } };
const saveClave = (c) => { try { c ? sessionStorage.setItem(SKEY, c) : sessionStorage.removeItem(SKEY); } catch { /* sin almacenamiento */ } };

const TOOL_NAMES = Object.fromEntries(TOOLS.map((t) => [t.id, t.name]));
const fmt = (n) => Number(n || 0).toLocaleString("es-CO");
const pesos = (n) => `$${fmt(n)}`;
const fecha = (ms) => (ms ? new Date(ms).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" }) : "");

function nombreHerramienta(id) {
  if (TOOL_NAMES[id]) return TOOL_NAMES[id];
  const m = /^convertir-(\w+)-(\w+)$/.exec(id);
  if (m) return `Convertir ${FORMATS[m[1]]?.name || m[1]} a ${FORMATS[m[2]]?.name || m[2]}`;
  return id;
}
function nombreConversion(k) {
  const [a, b] = k.split("-a-");
  return `${FORMATS[a]?.name || a} a ${FORMATS[b]?.name || b}`;
}
const NOMBRES_IA = { resumir: "Resumir", "resumir-partes": "Resumir (documento largo)", traducir: "Traducir", preguntar: "Pregúntale al PDF", otra: "Otra" };
const RANGOS = [[1, "Hoy"], [7, "7 días"], [30, "30 días"], [90, "90 días"]];
const TABS = [["resumen", "Resumen"], ["uso", "Uso"], ["cuentas", "Cuentas"], ["pagos", "Pagos"], ["codigos", "Códigos de regalo"]];

// ------------------------------------------------------------ piezas
function Cifra({ titulo, valor, nota }) {
  return (
    <div className="card" style={{ padding: 18 }}>
      <div className="small muted">{titulo}</div>
      <div className="stat-value" style={{ fontSize: 30 }}>{valor}</div>
      {nota && <div className="small muted" style={{ marginTop: 4 }}>{nota}</div>}
    </div>
  );
}

function Lista({ titulo, filas, nombre = (k) => k, vacio = "Todavía no hay datos." }) {
  const max = Math.max(1, ...filas.map((f) => f.n));
  return (
    <section className="card">
      <h2 style={{ fontSize: 17, marginBottom: 12 }}>{titulo}</h2>
      {filas.length === 0 && <p className="small muted">{vacio}</p>}
      <div className="stack" style={{ gap: 10 }}>
        {filas.map((f) => (
          <div key={f.clave}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 14 }}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{nombre(f.clave)}</span>
              <span className="muted">{fmt(f.n)}</span>
            </div>
            <div style={{ height: 6, background: "var(--surface-2)", borderRadius: 99, marginTop: 4 }}>
              <div style={{ width: `${(f.n / max) * 100}%`, height: "100%", background: "var(--text)", borderRadius: 99, opacity: 0.85 }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Grafica({ serie, campo, titulo, utc = false }) {
  // Últimos 30 días, con ceros en los días sin datos.
  const porDia = Object.fromEntries(serie.map((d) => [d.dia, d[campo] || 0]));
  const dias = Array.from({ length: 30 }, (_, i) => new Date(Date.now() - (utc ? 0 : 5 * 3600_000) - (29 - i) * 86400_000).toISOString().slice(0, 10));
  const valores = dias.map((d) => porDia[d] || 0);
  const max = Math.max(1, ...valores);
  return (
    <section className="card">
      <div className="card-head" style={{ marginBottom: 10 }}>
        <h2>{titulo}</h2>
        <span className="small muted">Máximo: {fmt(max)} en un día</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 120 }}>
        {valores.map((v, i) => (
          <div key={dias[i]} title={`${dias[i]}: ${fmt(v)}`} style={{ flex: 1, height: `${Math.max(2, (v / max) * 100)}%`, background: v ? "var(--text)" : "var(--surface-2)", opacity: i === 29 ? 1 : 0.7, borderRadius: 3 }} />
        ))}
      </div>
      <div className="small muted" style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
        <span>Hace 30 días</span><span>Hoy</span>
      </div>
    </section>
  );
}

const grid = (min = 160) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: 14 });

// ------------------------------------------------------------ pestañas
// Si Cloudflare Web Analytics está conectado, las visitas salen de ahí (tienen historial).
const conCf = (d) => (d.cf && !d.cf.error ? d.cf : null);
const nombreDispositivo = (k) => ({ celular: "Celular", mobile: "Celular", computador: "Computador", desktop: "Computador", tablet: "Tableta" }[k] || k);

function AvisoCf({ d }) {
  if (d.cf?.error) return <div className="alert alert-error">No se pudieron leer las visitas de Cloudflare ({d.cf.error}). Se muestran las de Pliego.</div>;
  if (!d.cf) return <div className="alert small">Las visitas salen del contador de Pliego, que empezó el 28 de noviembre de 2026. Para ver el historial completo, conecta Cloudflare Web Analytics con el secreto CF_API_TOKEN.</div>;
  return <p className="small muted">Visitas, páginas, orígenes y países: Cloudflare Web Analytics (días en hora UTC, máximo 30 días).</p>;
}

function Resumen({ d }) {
  const nombrePlan = (p) => PLAN_NAMES[p] || p;
  const cf = conCf(d);
  const v = cf ? cf.visitas : d.visitas;
  return (
    <>
      <AvisoCf d={d} />
      <div style={grid()}>
        <Cifra titulo="Visitas hoy" valor={fmt(v.hoy)} nota={cf ? "Según Cloudflare" : "Personas distintas"} />
        <Cifra titulo="Visitas 7 días" valor={fmt(v.d7)} />
        <Cifra titulo="Visitas 30 días" valor={fmt(v.d30)} />
        <Cifra titulo="Cuentas creadas" valor={fmt(d.usuarios.total)} nota={`${fmt(d.usuarios.nuevos7)} nuevas en 7 días`} />
        <Cifra titulo="Con Pro ahora" valor={fmt(d.usuarios.pro)} nota={d.usuarios.planes.map((p) => `${nombrePlan(p.plan)}: ${p.n}`).join(" · ") || "Nadie todavía"} />
        <Cifra titulo="Ingresos totales" valor={pesos(d.pagos.total.total)} nota={`${fmt(d.pagos.total.n)} pagos`} />
      </div>
      <Grafica serie={cf ? cf.serie : d.serie} campo="visitas" titulo="Visitas por día" utc={!!cf} />
      <div style={grid(150)}>
        <Cifra titulo="Páginas vistas" valor={fmt(cf ? cf.paginasVistas : d.totales.paginas)} nota="En el periodo elegido" />
        <Cifra titulo="Herramientas usadas" valor={fmt(d.totales.usos)} nota="Tareas terminadas" />
        <Cifra titulo="Descargas" valor={fmt(d.totales.descargas)} />
        <Cifra titulo="Conversiones" valor={fmt(d.totales.conversiones)} />
        <Cifra titulo="Usos de IA" valor={fmt(d.totales.ia)} />
        <Cifra titulo="Páginas con OCR" valor={fmt(d.totales.ocr)} />
      </div>
      <div style={grid(280)}>
        <Lista titulo="Herramientas más usadas" filas={d.herramientas.slice(0, 8)} nombre={nombreHerramienta} />
        <Lista titulo="De dónde llegan" filas={cf ? cf.origenes : d.origenes} nombre={(k) => (k === "directo" ? "Directo o sin dato" : k)} />
        {cf && <Lista titulo="Países" filas={cf.paises} />}
      </div>
    </>
  );
}

function Uso({ d }) {
  const cf = conCf(d);
  return (
    <>
      <Grafica serie={d.serie} campo="usos" titulo="Herramientas usadas por día" />
      <div style={grid(280)}>
        <Lista titulo="Herramientas más usadas" filas={d.herramientas} nombre={nombreHerramienta} />
        <Lista titulo="Conversiones más pedidas" filas={d.conversiones} nombre={nombreConversion} />
        <Lista titulo="Páginas más vistas" filas={cf ? cf.paginas : d.paginas} nombre={(k) => (cf ? k : k === "inicio" ? "Inicio" : `/${k}`)} />
        <Lista titulo="Descargas por tipo de archivo" filas={d.descargas} nombre={(k) => k.toUpperCase()} />
        <Lista titulo="Inteligencia artificial" filas={d.ia} nombre={(k) => NOMBRES_IA[k] || k} />
        <Lista titulo="Celular o computador" filas={cf ? cf.dispositivos : d.dispositivos} nombre={nombreDispositivo} />
      </div>
      <p className="small muted">OCR en el periodo: {fmt(d.totales.ocr)} páginas leídas.</p>
    </>
  );
}

function Cuentas({ clave, onCambio }) {
  const [buscar, setBuscar] = useState("");
  const [lista, setLista] = useState(null);
  const [correo, setCorreo] = useState("");
  const [dias, setDias] = useState("30");
  const [msg, setMsg] = useState({ t: "", ok: false });
  const [busy, setBusy] = useState(false);

  const cargar = useCallback(async (q = "") => {
    setBusy(true);
    try { setLista((await adminUsers(clave, q)).usuarios); } catch (e) { setMsg({ t: e.message, ok: false }); }
    setBusy(false);
  }, [clave]);
  useEffect(() => { cargar(); }, [cargar]);

  const cambiar = async (quitar) => {
    if (!correo.trim()) return;
    setBusy(true); setMsg({ t: "", ok: false });
    try {
      const r = await adminSetPro(clave, correo, Number(dias), quitar);
      setMsg({ t: quitar ? `Listo: ${r.correo} ya no tiene Pro.` : `Listo: ${r.correo} tiene Pro hasta el ${formatDate(r.pro_hasta)}.`, ok: true });
      cargar(buscar);
      onCambio?.();
    } catch (e) { setMsg({ t: e.message, ok: false }); }
    setBusy(false);
  };

  const ahora = Date.now();
  return (
    <>
      <section className="card">
        <h2 style={{ fontSize: 17, marginBottom: 4 }}>Dar o quitar Pro</h2>
        <p className="small muted" style={{ marginBottom: 12 }}>Los días se suman al Pro que la cuenta ya tenga. Quitar Pro lo termina de inmediato.</p>
        <div className="stack" style={{ gap: 10 }}>
          <input className="input" type="email" placeholder="Correo de la cuenta" value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <select className="input" value={dias} onChange={(e) => setDias(e.target.value)}>
            <option value="7">7 días</option>
            <option value="30">30 días (1 mes)</option>
            <option value="90">90 días (3 meses)</option>
            <option value="365">365 días (1 año)</option>
            <option value="3650">3650 días (10 años)</option>
          </select>
          {msg.t && <div className={`alert ${msg.ok ? "alert-ok" : "alert-error"}`}>{msg.t}</div>}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="btn btn-primary" disabled={busy || !correo.trim()} onClick={() => cambiar(false)}>Dar Pro</button>
            <button className="btn" disabled={busy || !correo.trim()} onClick={() => { if (window.confirm(`¿Quitar Pro a ${correo}?`)) cambiar(true); }}>Quitar Pro</button>
          </div>
        </div>
      </section>

      <section className="card">
        <form className="card-head" onSubmit={(e) => { e.preventDefault(); cargar(buscar); }} style={{ flexWrap: "wrap" }}>
          <h2>Cuentas</h2>
          <div style={{ display: "flex", gap: 8, flex: "1 1 240px", maxWidth: 420 }}>
            <input className="input" placeholder="Buscar por correo" value={buscar} onChange={(e) => setBuscar(e.target.value)} />
            <button className="btn" disabled={busy}>Buscar</button>
          </div>
        </form>
        {!lista && <p className="small muted">Cargando…</p>}
        {lista && lista.length === 0 && <p className="small muted">No hay cuentas{buscar ? " con ese correo" : " todavía"}.</p>}
        {lista && lista.length > 0 && (
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead><tr><th>Correo</th><th>Creada</th><th>Plan</th><th>Pagos</th><th></th></tr></thead>
              <tbody>
                {lista.map((u) => {
                  const pro = u.pro_hasta > ahora;
                  return (
                    <tr key={u.correo}>
                      <td style={{ wordBreak: "break-all" }}>{u.correo}</td>
                      <td className="muted" style={{ whiteSpace: "nowrap" }}>{fecha(u.creado)}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{pro ? `${PLAN_NAMES[u.pro_plan] || "Pro"} hasta ${fecha(u.pro_hasta)}` : <span className="muted">Gratis</span>}</td>
                      <td>{u.pagos}</td>
                      <td><button className="btn" style={{ height: 32, padding: "0 12px" }} onClick={() => { setCorreo(u.correo); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Elegir</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="small muted" style={{ marginTop: 10 }}>Se muestran las 50 más recientes. Usa la búsqueda para encontrar otras.</p>
      </section>
    </>
  );
}

function Pagos({ d }) {
  const rango = RANGOS.find(([n]) => n === d.rango)?.[1] || `${d.rango} días`;
  return (
    <>
      <div style={grid()}>
        <Cifra titulo={`Ingresos (${rango.toLowerCase()})`} valor={pesos(d.pagos.rango.total)} nota={`${fmt(d.pagos.rango.n)} pagos`} />
        <Cifra titulo="Ingresos totales" valor={pesos(d.pagos.total.total)} nota={`${fmt(d.pagos.total.n)} pagos desde el inicio`} />
        <Cifra titulo="Con Pro ahora" valor={fmt(d.usuarios.pro)} />
      </div>
      <section className="card">
        <h2 style={{ fontSize: 17, marginBottom: 12 }}>Últimos pagos de Mercado Pago</h2>
        {d.pagos.ultimos.length === 0 && <p className="small muted">Todavía no hay pagos aprobados.</p>}
        {d.pagos.ultimos.length > 0 && (
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead><tr><th>Fecha</th><th>Cuenta</th><th>Plan</th><th>Valor</th><th>N.º de pago</th></tr></thead>
              <tbody>
                {d.pagos.ultimos.map((p) => (
                  <tr key={p.id}>
                    <td style={{ whiteSpace: "nowrap" }}>{fecha(p.aprobado)}</td>
                    <td style={{ wordBreak: "break-all" }}>{p.correo || <span className="muted">Cuenta borrada</span>}</td>
                    <td>{PLAN_NAMES[p.plan] || p.plan}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{pesos(p.valor)}</td>
                    <td className="muted">{p.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="small muted" style={{ marginTop: 10 }}>El detalle completo de cada pago y las comisiones están en tu panel de Mercado Pago.</p>
      </section>
    </>
  );
}

function Codigos({ clave, resumen }) {
  const [dias, setDias] = useState("365");
  const [cantidad, setCantidad] = useState("1");
  const [nota, setNota] = useState("");
  const [nuevos, setNuevos] = useState([]);
  const [lista, setLista] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const verLista = useCallback(async () => {
    try { setLista((await adminListCodes(clave)).codigos); } catch (err) { setMsg(err.message); }
  }, [clave]);
  useEffect(() => { verLista(); }, [verLista]);

  const crear = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(""); setNuevos([]);
    try {
      const d = await adminCreateCodes(clave, Number(dias), Number(cantidad), nota);
      setNuevos(d.codigos);
      verLista();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };
  const copiar = (t) => navigator.clipboard?.writeText(t).catch(() => {});

  return (
    <>
      <section className="card">
        <h2 style={{ fontSize: 17, marginBottom: 4 }}>Crear códigos de regalo</h2>
        <p className="small muted" style={{ marginBottom: 12 }}>Creados: {fmt(resumen?.codigos.total)} · Usados: {fmt(resumen?.codigos.usados)}</p>
        <form onSubmit={crear} className="stack" style={{ gap: 12 }}>
          <div className="field">
            <label>Días de Pro que regala cada código</label>
            <select className="input" value={dias} onChange={(e) => setDias(e.target.value)}>
              <option value="30">30 días (1 mes)</option>
              <option value="90">90 días (3 meses)</option>
              <option value="365">365 días (1 año)</option>
              <option value="1825">1825 días (5 años)</option>
              <option value="3650">3650 días (10 años)</option>
            </select>
          </div>
          <div className="field">
            <label>Cuántos códigos</label>
            <input className="input" type="number" min="1" max="50" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          </div>
          <div className="field">
            <label>Nota para ti (opcional, por ejemplo para quién es)</label>
            <input className="input" value={nota} maxLength={100} onChange={(e) => setNota(e.target.value)} />
          </div>
          {msg && <div className="alert alert-error">{msg}</div>}
          <div><button className="btn btn-primary" disabled={busy}>Crear códigos</button></div>
        </form>
      </section>

      {nuevos.length > 0 && (
        <section className="card">
          <h2 style={{ fontSize: 17, marginBottom: 8 }}>Códigos nuevos</h2>
          <p className="small muted" style={{ marginBottom: 10 }}>Cada uno sirve una sola vez. La persona lo escribe en Mi cuenta, en pliego.lat/cuenta.</p>
          <div className="stack" style={{ gap: 8 }}>
            {nuevos.map((c) => (
              <div key={c} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <code style={{ fontSize: 18, letterSpacing: 1 }}>{c}</code>
                <button className="btn" type="button" onClick={() => copiar(c)}>Copiar</button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="card">
        <h2 style={{ fontSize: 17, marginBottom: 8 }}>Códigos creados</h2>
        {!lista && <p className="small muted">Cargando…</p>}
        {lista && lista.length === 0 && <p className="small muted">Todavía no hay códigos.</p>}
        <div className="stack" style={{ gap: 6 }}>
          {(lista || []).map((c) => (
            <div key={c.codigo} className="small">
              <code>{c.codigo}</code> · {c.dias} días{c.nota ? ` · ${c.nota}` : ""} · {c.usado ? `usado por ${c.usado_por || "una cuenta borrada"} el ${formatDate(c.usado)}` : "sin usar"}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

// ------------------------------------------------------------ página
export default function Admin() {
  const [clave, setClave] = useState(readClave);
  const [escrita, setEscrita] = useState("");
  const [tab, setTab] = useState("resumen");
  const [rango, setRango] = useState(30);
  const [datos, setDatos] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = "Panel de administrador — Pliego";
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex, nofollow";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  const cargar = useCallback(async (c = clave, r = rango) => {
    if (!c) return;
    setBusy(true); setMsg("");
    try {
      setDatos(await adminSummary(c, r));
      setClave(c); saveClave(c);
    } catch (err) {
      setMsg(err.message);
      if (err.status === 401) { setClave(""); saveClave(""); setDatos(null); }
    }
    setBusy(false);
  }, [clave, rango]);

  useEffect(() => { if (clave) cargar(clave, rango); }, [rango]); // eslint-disable-line react-hooks/exhaustive-deps

  const salir = () => { saveClave(""); setClave(""); setDatos(null); setEscrita(""); };

  if (!clave || (!datos && msg)) {
    return (
      <>
        <TopBar title="Panel de administrador" subtitle="Solo para el administrador de Pliego" />
        <section className="card" style={{ maxWidth: 460 }}>
          <form onSubmit={(e) => { e.preventDefault(); cargar(escrita, rango); }} className="stack" style={{ gap: 12 }}>
            <div className="field">
              <label>Clave de administrador</label>
              <input className="input" type="password" value={escrita} onChange={(e) => setEscrita(e.target.value)} autoComplete="current-password" autoFocus />
            </div>
            {msg && <div className="alert alert-error">{msg}</div>}
            <div><button className="btn btn-primary" disabled={busy || !escrita}>{busy ? "Entrando…" : "Entrar"}</button></div>
            <p className="small muted">La clave se recuerda solo mientras esta pestaña esté abierta.</p>
          </form>
        </section>
      </>
    );
  }

  return (
    <>
      <TopBar title="Panel de administrador" subtitle={datos ? `Datos al ${formatDate(Date.parse(`${datos.hoy}T12:00:00`))}` : "Cargando…"} />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <div className="chips">
          {TABS.map(([id, t]) => <button key={id} className={`chip${tab === id ? " active" : ""}`} onClick={() => setTab(id)}>{t}</button>)}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn" onClick={() => cargar()} disabled={busy}>{busy ? "Actualizando…" : "Actualizar"}</button>
          <button className="btn" onClick={salir}>Salir</button>
        </div>
      </div>
      {(tab === "uso" || tab === "pagos" || tab === "resumen") && (
        <div className="segment" style={{ maxWidth: 420 }}>
          {RANGOS.map(([n, t]) => <button key={n} className={rango === n ? "active" : ""} onClick={() => setRango(n)}>{t}</button>)}
        </div>
      )}
      {msg && <div className="alert alert-error">{msg}</div>}
      {!datos && <div className="card muted">Cargando…</div>}
      {datos && tab === "resumen" && <Resumen d={datos} />}
      {datos && tab === "uso" && <Uso d={datos} />}
      {tab === "cuentas" && <Cuentas clave={clave} onCambio={() => cargar()} />}
      {datos && tab === "pagos" && <Pagos d={datos} />}
      {tab === "codigos" && <Codigos clave={clave} resumen={datos} />}
      <p className="small muted">Las estadísticas son anónimas: solo contadores por día, sin archivos, correos ni datos de quien visita. Empiezan a contarse desde que se publicó este panel.</p>
    </>
  );
}
