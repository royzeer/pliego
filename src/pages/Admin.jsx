import { useEffect, useState } from "react";
import { TopBar } from "../components/Layout";
import { adminCreateCodes, adminListCodes, formatDate } from "../lib/pro";

// Página solo para el dueño de Pliego: crea códigos de regalo de Pro.
// La clave es el secreto ADMIN_SECRET guardado en Cloudflare. No se guarda en el navegador.
export default function Admin() {
  const [clave, setClave] = useState("");
  const [dias, setDias] = useState("365");
  const [cantidad, setCantidad] = useState("1");
  const [nota, setNota] = useState("");
  const [nuevos, setNuevos] = useState([]);
  const [lista, setLista] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = "Códigos de regalo — Pliego";
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  const crear = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(""); setNuevos([]);
    try {
      const d = await adminCreateCodes(clave, Number(dias), Number(cantidad), nota);
      setNuevos(d.codigos);
      setLista(null);
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const verLista = async () => {
    setBusy(true); setMsg("");
    try { setLista((await adminListCodes(clave)).codigos); } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const copiar = (t) => navigator.clipboard?.writeText(t).catch(() => {});

  return (
    <>
      <TopBar title="Códigos de regalo" subtitle="Solo para el administrador de Pliego" />
      <section className="card">
        <form onSubmit={crear} className="stack" style={{ gap: 12 }}>
          <div className="field">
            <label>Clave de administrador</label>
            <input className="input" type="password" value={clave} onChange={(e) => setClave(e.target.value)} autoComplete="off" />
          </div>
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
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="btn btn-primary" disabled={busy || !clave}>Crear códigos</button>
            <button type="button" className="btn" disabled={busy || !clave} onClick={verLista}>Ver códigos creados</button>
          </div>
        </form>
      </section>

      {nuevos.length > 0 && (
        <section className="card">
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>Códigos nuevos</h2>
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

      {lista && (
        <section className="card">
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>Códigos creados</h2>
          {lista.length === 0 && <p className="muted">Todavía no hay códigos.</p>}
          <div className="stack" style={{ gap: 6 }}>
            {lista.map((c) => (
              <div key={c.codigo} className="small">
                <code>{c.codigo}</code> · {c.dias} días{c.nota ? ` · ${c.nota}` : ""} · {c.usado ? `usado por ${c.usado_por || "una cuenta borrada"} el ${formatDate(c.usado)}` : "sin usar"}
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
