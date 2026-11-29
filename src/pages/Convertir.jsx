import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import { TopBar } from "../components/Layout";
import { AdSlot } from "../components/Parts";
import { pairCopy, parsePairSlug, pairPath, DEDICATED, FORMATS } from "../data/formats";
import { FormatBar, UniversalTool } from "../tools/Universal";
import NotFound from "./NotFound";

export default function Convertir() {
  const { par } = useParams();
  const pair = parsePairSlug(par);
  const copy = pair && pairCopy(...pair);
  useEffect(() => { if (copy) document.title = `${copy.title} — Pliego`; }, [copy]);
  if (!pair) return <NotFound />;
  const [from, to] = pair;
  // Si la combinación tiene su propia herramienta, se usa esa
  if (DEDICATED[`${from}-${to}`]) return <Navigate to={pairPath(from, to)} replace />;
  return (
    <>
      <div className="tool-header">
        <Link to="/herramientas/convertidor" className="icon-btn" aria-label="Volver al convertidor"><Icon name="IconArrowLeft" size={18} /></Link>
        <TopBar title={copy.title.replace(" gratis y sin límite", "")} subtitle="Gratis, sin registro y sin límite de usos" />
      </div>
      <FormatBar from={from} to={to} />
      <UniversalTool key={par} from={from} to={to} />
      <section className="guide">
        <article className="card guide-body">
          <h2>Para qué sirve convertir {FORMATS[from].name} a {FORMATS[to].name}</h2>
          {copy.why && <p>{copy.why}</p>}
          <p>{copy.intro}</p>
          {copy.uses.length > 0 && (<><h2>Cuándo te sirve</h2><ul>{copy.uses.map((s) => <li key={s}>{s}</li>)}</ul></>)}
          <h2>Cómo convertir paso a paso</h2>
          <ol>{copy.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          {copy.keep && (<><h2>Qué se conserva</h2><p>{copy.keep}</p></>)}
          {copy.tips.length > 0 && (<><h2>Consejos</h2><ul>{copy.tips.map((s) => <li key={s}>{s}</li>)}</ul></>)}
          <h2>Preguntas frecuentes</h2>
          <div className="faq">
            {copy.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </article>
        <AdSlot />
      </section>
    </>
  );
}
