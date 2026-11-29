import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Página no encontrada — Pliego";
    // Que los buscadores no guarden esta página
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, follow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
  return (
    <div className="card" style={{ textAlign: "center", padding: 60, display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
      <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: "-0.04em" }} aria-hidden="true">404</div>
      <h1 style={{ fontSize: 24 }}>Esta página no existe</h1>
      <p className="muted" style={{ maxWidth: 440 }}>Puede que el enlace esté mal escrito o que la página haya cambiado de lugar. Busca la herramienta que necesitas o revisa las guías.</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        <Link to="/" className="btn btn-primary">Ir al inicio</Link>
        <Link to="/herramientas" className="btn">Ver herramientas</Link>
        <Link to="/guias" className="btn">Ver guías</Link>
      </div>
    </div>
  );
}
