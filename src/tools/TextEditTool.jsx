import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Dropzone from "../components/Dropzone";
import Icon from "../components/Icon";
import { EngineNote, Result, Progress, ErrorBox } from "../components/Parts";
import useTask from "./useTask";
import { FONTS, hasItalic, fontKey, loadFont, loadTextPages, sampleColors, saveTextEdits, baselineOffset } from "../lib/textedit";
import { getLimits, isPro, pagesError } from "../lib/pro";
import { MB } from "../lib/files";
import { PRO_LIMITS } from "../data/tools";

let uid = 0;
const newId = () => `te${Date.now().toString(36)}${uid++}`;
const STYLE_KEYS = ["family", "bold", "italic", "underline", "size", "color", "align"];
const SWATCHES = ["#000000", "#1f2937", "#1d3f9e", "#b91c1c", "#15803d", "#ffffff"];

/** ¿La edición cambia algo respecto al original? */
const isChanged = (e) => {
  if (e.kind === "new") return !!e.text.trim();
  return e.text !== e.orig.text || e.x !== e.orig.x || e.base !== e.orig.base || STYLE_KEYS.some((k) => e[k] !== e.orig[k]);
};

export default function TextEditTool({ tool }) {
  const task = useTask(tool.id);
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState("");
  const [edits, setEdits] = useState([]);
  const [selected, setSelected] = useState(null);
  const [adding, setAdding] = useState(false);
  const [highlight, setHighlight] = useState(true);
  const [fonts, setFonts] = useState({});
  const [style, setStyle] = useState({ family: "arimo", bold: false, italic: false, underline: false, size: 12, color: "#000000", align: "left" });
  const [focusId, setFocusId] = useState(null);
  const history = useRef([]);
  const [canUndo, setCanUndo] = useState(false);
  const editsRef = useRef(edits);
  useEffect(() => { editsRef.current = edits; }, [edits]);
  const imgs = useRef([]);
  const pageRefs = useRef([]);

  const sel = edits.find((e) => e.id === selected);
  const cur = sel || style;

  // ---------- Letras: se descargan solo las que se usan
  const keys = useMemo(() => [...new Set([fontKey(style.family, style.bold, style.italic), ...edits.map((e) => fontKey(e.family, e.bold, e.italic))])], [edits, style]);
  useEffect(() => {
    keys.forEach((k) => {
      if (fonts[k]) return;
      loadFont(k).then((f) => setFonts((m) => (m[k] ? m : { ...m, [k]: f }))).catch((err) => task.setError(err.message));
    });
  }, [keys]); // eslint-disable-line react-hooks/exhaustive-deps
  const fontOf = (e) => fonts[fontKey(e.family, e.bold, e.italic)];

  // ---------- Historial para deshacer
  const snapshot = useCallback(() => {
    history.current.push(editsRef.current);
    if (history.current.length > 100) history.current.shift();
    setCanUndo(true);
  }, []);
  const undo = useCallback(() => {
    const prev = history.current.pop();
    setCanUndo(history.current.length > 0);
    if (prev) { setEdits(prev); setSelected((s) => (prev.some((e) => e.id === s) ? s : null)); }
  }, []);
  useEffect(() => {
    const onKey = (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z" && !ev.shiftKey && ev.target.tagName !== "TEXTAREA" && ev.target.tagName !== "INPUT") {
        ev.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);

  const patch = (id, p) => setEdits((l) => l.map((e) => (e.id === id ? { ...e, ...p } : e)));

  // ---------- Abrir PDF
  const open = async ([f]) => {
    task.reset();
    const { maxFileMB, convertPages } = getLimits();
    if (f.size > maxFileMB * MB) {
      task.setError(isPro()
        ? `"${f.name}" pesa más de ${maxFileMB} MB, el máximo por archivo.`
        : `"${f.name}" pesa más de ${maxFileMB} MB, el máximo por archivo del plan gratis. Con Pro puedes subir archivos de hasta ${PRO_LIMITS.maxFileMB} MB.`);
      return;
    }
    setFile(f); setPages([]); setEdits([]); setSelected(null); history.current = []; setCanUndo(false);
    try {
      setPages(await loadTextPages(f, { maxPages: convertPages, onProgress: (i, n) => setLoading(`Cargando página ${i} de ${n}…`) }));
    } catch (err) {
      if (err.message === "pages") task.setError(pagesError(isPro() ? "Pliego Pro edita" : "El plan gratis edita", convertPages, err.total, PRO_LIMITS.convertPages));
      else task.setError(/password/i.test(String(err?.name) + String(err?.message)) ? "Este PDF tiene contraseña. Primero quítala con Desbloquear PDF." : "No pudimos abrir este PDF. Prueba con Reparar PDF.");
      setFile(null);
    }
    setLoading("");
  };
  const reset = () => { task.reset(); setFile(null); setPages([]); setEdits([]); setSelected(null); history.current = []; setCanUndo(false); };

  // ---------- Editar un texto que ya está en el PDF
  const editBlock = (ev, b) => {
    ev.stopPropagation();
    ev.preventDefault();
    const existing = edits.find((e) => e.blockId === b.id);
    if (existing) { setSelected(existing.id); setFocusId(existing.id); return; }
    const img = imgs.current[b.page];
    const { bg, fg } = img ? sampleColors(img, pages[b.page], b) : { bg: "#ffffff", fg: "#000000" };
    const base = {
      family: b.guess.family, bold: b.guess.bold, italic: b.guess.italic && hasItalic(b.guess.family), underline: false,
      size: Math.round(b.size * 10) / 10, color: fg, align: "left", text: b.text, x: b.x, base: b.base,
    };
    const e = { id: newId(), kind: "orig", blockId: b.id, page: b.page, minW: b.w, cover: { x: b.x, base: b.base, w: b.w, size: b.size, bg }, ...base, orig: base };
    snapshot();
    setEdits((l) => [...l, e]);
    setSelected(e.id);
    setFocusId(e.id);
    setAdding(false);
  };

  // ---------- Clic en la página: agregar texto nuevo o quitar la selección
  const pageDown = (ev, i) => {
    if (ev.target !== ev.currentTarget && !ev.target.classList.contains("te-img")) return;
    if (!adding) { setSelected(null); return; }
    ev.preventDefault();
    const r = pageRefs.current[i].getBoundingClientRect();
    const pg = pages[i];
    const x = ((ev.clientX - r.left) / r.width) * pg.w;
    const y = ((ev.clientY - r.top) / r.height) * pg.h;
    const f = fonts[fontKey(style.family, style.bold, style.italic)];
    const e = { id: newId(), kind: "new", page: i, minW: 0, text: "Escribe aquí", ...style, x, base: y - 0.6 * style.size + baselineOffset(f) * style.size, isNew: true };
    snapshot();
    setEdits((l) => [...l, e]);
    setSelected(e.id);
    setFocusId(e.id);
    setAdding(false);
  };

  // ---------- Mover un texto
  const startMove = (ev, e) => {
    ev.stopPropagation();
    ev.preventDefault();
    snapshot();
    setSelected(e.id);
    const r = pageRefs.current[e.page].getBoundingClientRect();
    const pg = pages[e.page];
    const sx = ev.clientX, sy = ev.clientY, ox = e.x, ob = e.base;
    const move = (m) => patch(e.id, {
      x: Math.max(0, Math.min(pg.w - 4, ox + ((m.clientX - sx) / r.width) * pg.w)),
      base: Math.max(e.size * 0.8, Math.min(pg.h, ob + ((m.clientY - sy) / r.height) * pg.h)),
    });
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const remove = (e) => {
    snapshot();
    setEdits((l) => l.filter((x) => x.id !== e.id));
    setSelected(null);
  };

  // ---------- Barra de formato
  const setFmt = (p) => {
    if (p.family && !hasItalic(p.family)) p = { ...p, italic: false };
    setStyle((s) => ({ ...s, ...p, ...(p.family && !hasItalic(p.family) ? { italic: false } : {}) }));
    if (sel) { snapshot(); patch(sel.id, p); }
  };

  const changed = edits.filter(isChanged);
  const totalBlocks = pages.reduce((a, p) => a + p.blocks.length, 0);
  const selFont = sel && fontOf(sel);
  const missing = sel && selFont ? selFont.missing(sel.text) : [];

  const save = () => task.run([file], (prog) => saveTextEdits(file, pages, changed, prog));

  return (
    <div className="tool-layout">
      <div className="stack">
        {!file && <Dropzone accept="pdf" onFiles={open} />}
        {loading && <Progress text={loading} />}
        {pages.length > 0 && !task.result && (
          <>
            <div className="te-toolbar" role="toolbar" aria-label="Formato del texto">
              <button className={`chip te-add ${adding ? "active" : ""}`} onClick={() => setAdding((a) => !a)}>
                <Icon name="IconTextPlus" size={16} /> {adding ? "Toca la página" : "Agregar texto"}
              </button>
              <select className="select te-font" value={cur.family} onChange={(e) => setFmt({ family: e.target.value })} aria-label="Letra">
                {FONTS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
              </select>
              <div className="te-size">
                <button className="te-btn" onClick={() => setFmt({ size: Math.max(4, Math.round((cur.size - 1) * 10) / 10) })} aria-label="Letra más pequeña">−</button>
                <input className="te-size-input" type="number" min={4} max={200} step={0.5} value={cur.size}
                  onChange={(e) => { const v = parseFloat(e.target.value); if (v >= 1 && v <= 400) setFmt({ size: v }); }} aria-label="Tamaño" />
                <button className="te-btn" onClick={() => setFmt({ size: Math.min(400, Math.round((cur.size + 1) * 10) / 10) })} aria-label="Letra más grande">+</button>
              </div>
              <div className="te-group">
                <button className={`te-btn ${cur.bold ? "on" : ""}`} onClick={() => setFmt({ bold: !cur.bold })} aria-label="Negrita" aria-pressed={cur.bold}><Icon name="IconBold" size={17} /></button>
                <button className={`te-btn ${cur.italic ? "on" : ""}`} disabled={!hasItalic(cur.family)} onClick={() => setFmt({ italic: !cur.italic })} aria-label="Cursiva" aria-pressed={cur.italic}><Icon name="IconItalic" size={17} /></button>
                <button className={`te-btn ${cur.underline ? "on" : ""}`} onClick={() => setFmt({ underline: !cur.underline })} aria-label="Subrayado" aria-pressed={cur.underline}><Icon name="IconUnderline" size={17} /></button>
              </div>
              <div className="te-group">
                {["left", "center", "right"].map((a) => (
                  <button key={a} className={`te-btn ${cur.align === a ? "on" : ""}`} onClick={() => setFmt({ align: a })} aria-label={a === "left" ? "Alinear a la izquierda" : a === "center" ? "Centrar" : "Alinear a la derecha"}>
                    <Icon name={a === "left" ? "IconAlignLeft" : a === "center" ? "IconAlignCenter" : "IconAlignRight"} size={17} />
                  </button>
                ))}
              </div>
              <div className="te-group te-colors">
                {SWATCHES.map((c) => (
                  <button key={c} className={`te-swatch ${cur.color.toLowerCase() === c ? "on" : ""}`} style={{ background: c }} onClick={() => setFmt({ color: c })} aria-label={`Color ${c}`} />
                ))}
                <label className="te-swatch te-picker" aria-label="Otro color" style={{ background: cur.color }}>
                  <input type="color" value={cur.color} onChange={(e) => setFmt({ color: e.target.value })} />
                </label>
              </div>
              <div className="te-group">
                <button className="te-btn" onClick={undo} disabled={!canUndo} aria-label="Deshacer" title="Deshacer (Ctrl+Z)"><Icon name="IconArrowBackUp" size={17} /></button>
                {sel && <button className="te-btn" onClick={() => remove(sel)} aria-label={sel.kind === "orig" ? "Volver al texto original" : "Borrar este texto"} title={sel.kind === "orig" ? "Volver al original" : "Borrar"}><Icon name="IconTrash" size={17} /></button>}
              </div>
              {missing.length > 0 && <div className="small te-warn">Esta letra no tiene: {missing.join(" ")}. Elige otra letra o cambia esos caracteres.</div>}
            </div>

            {totalBlocks === 0 && (
              <div className="alert">Este PDF no tiene texto que se pueda editar (parece escaneado o es una imagen). Puedes agregar texto nuevo, o primero pasarlo por <a href="/herramientas/ocr-pdf" style={{ textDecoration: "underline" }}>OCR PDF</a>.</div>
            )}

            <div className={`editor-pages ${highlight ? "te-show" : ""}`}>
              {pages.map((pg, i) => (
                <div key={i} className="editor-page-wrap">
                  <div className="small muted" style={{ marginBottom: 6 }}>Página {i + 1}</div>
                  <div
                    ref={(el) => (pageRefs.current[i] = el)}
                    className={`te-page ${adding ? "adding" : ""}`}
                    style={{ aspectRatio: `${pg.w} / ${pg.h}` }}
                    onPointerDown={(ev) => pageDown(ev, i)}
                  >
                    <img className="te-img" ref={(el) => (imgs.current[i] = el)} src={pg.url} alt={`Página ${i + 1}`} draggable={false} />
                    {pg.blocks.filter((b) => !edits.some((e) => e.blockId === b.id)).map((b) => (
                      <div key={b.id} className="te-block" title="Clic para editar"
                        style={{ left: `${((b.x - 1) / pg.w) * 100}%`, top: `${((b.base - b.size * 0.92) / pg.h) * 100}%`, width: `${((b.w + 2) / pg.w) * 100}%`, height: `${((b.size * 1.22) / pg.h) * 100}%` }}
                        onPointerDown={(ev) => editBlock(ev, b)} />
                    ))}
                    {edits.filter((e) => e.page === i).map((e) => (
                      <EditBox key={e.id} e={e} pg={pg} font={fontOf(e)} selected={selected === e.id} focus={focusId === e.id}
                        onFocused={() => setFocusId(null)}
                        onSelect={() => { setSelected(e.id); setStyle((s) => ({ ...s, ...Object.fromEntries(STYLE_KEYS.map((k) => [k, e[k]])) })); }}
                        onText={(text) => patch(e.id, { text })} onStartTyping={snapshot}
                        onMove={(ev) => startMove(ev, e)} onRemove={() => remove(e)} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {task.progress && <Progress text={task.progress} />}
        {task.error && <ErrorBox message={task.error} />}
        {task.result && <Result result={task.result} inBytes={task.inBytes} onDownload={task.download} onReset={reset} />}
      </div>

      <aside className="panel">
        <h2 style={{ fontSize: 17 }}>Editar texto</h2>
        {pages.length > 0 ? (
          <>
            <p className="small muted">Haz clic sobre cualquier texto del PDF para cambiarlo ahí mismo. Con Agregar texto pones uno nuevo donde toques.</p>
            <ul className="small muted te-tips">
              <li>Arrastra el ícono de flechas para mover un texto.</li>
              <li>La barra de arriba cambia letra, tamaño, color, negrita, cursiva, subrayado y alineación.</li>
              <li>El texto que cambias se borra de verdad del archivo, no solo se tapa.</li>
            </ul>
            <label className="small" style={{ display: "flex", gap: 8, alignItems: "center", cursor: "pointer" }}>
              <input type="checkbox" checked={highlight} onChange={(e) => setHighlight(e.target.checked)} /> Resaltar los textos que se pueden editar
            </label>
            <p className="small faint">{changed.length ? `${changed.length} ${changed.length === 1 ? "cambio" : "cambios"} sin guardar` : "Aún no hay cambios"}</p>
          </>
        ) : <p className="small muted">Sube el PDF al que le quieres cambiar el texto. Funciona con PDF creados en Word, Excel, Canva y la mayoría de programas.</p>}
        {file && (
          <button className="btn btn-primary btn-lg" disabled={!changed.length || task.busy || !!task.result} onClick={save}>
            {task.busy ? "Guardando…" : "Guardar PDF"} {!task.busy && <Icon name="IconArrowUpRight" size={18} />}
          </button>
        )}
        <EngineNote engine="navegador" />
      </aside>
    </div>
  );
}

/** Un texto editable sobre la página. */
function EditBox({ e, pg, font, selected, focus, onFocused, onSelect, onText, onStartTyping, onMove, onRemove }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!focus || !ref.current) return;
    const t = ref.current;
    t.focus({ preventScroll: false });
    if (e.isNew) t.select();
    else t.setSelectionRange(t.value.length, t.value.length);
    onFocused();
  }, [focus]); // eslint-disable-line react-hooks/exhaustive-deps

  const lines = e.text.split("\n");
  const widths = font ? lines.map((l) => font.width(l, e.size)) : lines.map((l) => l.length * e.size * 0.52);
  const boxW = Math.max(e.minW || 0, ...widths, e.size * 0.6) + e.size * 0.15;
  const top = e.base - baselineOffset(font) * e.size;
  const pct = (v, total) => `${(v / total) * 100}%`;
  const deco = [e.underline && "underline"].filter(Boolean).join(" ") || "none";

  return (
    <>
      {e.cover && (
        <div className="te-cover" style={{ left: pct(e.cover.x - 0.6, pg.w), top: pct(e.cover.base - e.cover.size * 0.95, pg.h), width: pct(e.cover.w + 1.2, pg.w), height: pct(e.cover.size * 1.3, pg.h), background: e.cover.bg }} />
      )}
      <div className={`te-item ${selected ? "selected" : ""}`} style={{ left: pct(e.x, pg.w), top: pct(top, pg.h), width: pct(boxW, pg.w), height: pct(lines.length * e.size * 1.2, pg.h) }}>
        <textarea
          ref={ref}
          className="te-text"
          value={e.text}
          spellCheck={false}
          wrap="off"
          rows={lines.length}
          onPointerDown={(ev) => { ev.stopPropagation(); onSelect(); }}
          onFocus={() => { onSelect(); onStartTyping(); }}
          onChange={(ev) => onText(ev.target.value)}
          style={{
            fontFamily: font ? `"${font.css}"` : "Arial, sans-serif",
            fontSize: `${(e.size / pg.w) * 100}cqw`,
            color: e.color,
            textAlign: e.align,
            textDecoration: deco,
          }}
          aria-label="Texto"
        />
        {selected && (
          <>
            <button className="te-move" onPointerDown={onMove} aria-label="Mover texto" title="Arrastra para mover"><Icon name="IconArrowsMove" size={14} /></button>
            <button className="te-del" onPointerDown={(ev) => { ev.stopPropagation(); onRemove(); }} aria-label={e.kind === "orig" ? "Volver al original" : "Borrar"}><Icon name="IconX" size={13} /></button>
          </>
        )}
      </div>
    </>
  );
}
