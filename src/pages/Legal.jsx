import { useEffect } from "react";
import { Link } from "react-router-dom";
import { TopBar } from "../components/Layout";
import { SITE, PAGES, SCREENSHOTS, SCREENSHOT_SIZE } from "../data/site";
import { LEGAL, splitLinks } from "../data/legal";

const usePage = (path) => {
  const page = PAGES.find((p) => p.path === path);
  useEffect(() => { document.title = page.title; }, [page]);
  return page;
};

/** Texto con enlaces [texto](url): los internos usan Link, los externos se abren aparte. */
function Rich({ text }) {
  return splitLinks(text).map((part, i) => {
    if (!part.href) return <span key={i}>{part.text}</span>;
    if (part.href.startsWith("/")) return <Link key={i} to={part.href}>{part.text}</Link>;
    return <a key={i} href={part.href} target="_blank" rel="noreferrer">{part.text}</a>;
  });
}

function Gallery() {
  return (
    <div className="shots">
      {SCREENSHOTS.map((s) => (
        <figure key={s.src}>
          <img src={s.src} alt={s.alt} title={s.title} width={SCREENSHOT_SIZE.width} height={SCREENSHOT_SIZE.height} loading="lazy" />
          <figcaption>{s.tool ? <Link to={`/herramientas/${s.tool}`}>{s.title}</Link> : s.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Sections({ sections }) {
  return sections.map((s) => (
    <section key={s.h}>
      <h2>{s.h}</h2>
      {(s.p || []).map((p) => <p key={p}><Rich text={p} /></p>)}
      {s.list && <ul>{s.list.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>}
      {s.mail && (
        <p style={{ margin: "18px 0" }}>
          <a className="btn btn-primary" href={`mailto:${SITE.email}?subject=Contacto%20desde%20Pliego`}>Escribir a {SITE.email}</a>
        </p>
      )}
      {s.gallery && <Gallery />}
    </section>
  ));
}

function LegalPage({ path, id, subtitle }) {
  const page = usePage(path);
  const data = LEGAL[id];
  return (
    <>
      <TopBar title={page.h1} subtitle={subtitle || data.subtitle} />
      <article className="card doc" style={{ maxWidth: 860 }}>
        <Sections sections={data.sections} />
      </article>
    </>
  );
}

export const Acerca = () => <LegalPage path="/acerca" id="acerca" />;
export const Contacto = () => <LegalPage path="/contacto" id="contacto" />;
export const Privacidad = () => <LegalPage path="/privacidad" id="privacidad" subtitle={`Última actualización: ${SITE.updated}`} />;
export const Terminos = () => <LegalPage path="/terminos" id="terminos" subtitle={`Última actualización: ${SITE.updated}`} />;
