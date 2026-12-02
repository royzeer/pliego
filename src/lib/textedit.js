// Editar el texto que ya trae un PDF.
// 1) Lee las páginas con pdf.js y agrupa el texto en renglones que se pueden tocar.
// 2) Al guardar, borra de verdad las letras del texto cambiado dentro de la página
//    (no solo lo tapa) y escribe el texto nuevo con la letra elegida.
import { loadPdfLib } from "./pdflib";
import { readBytes, pdfBlob, baseName } from "./files";
import { openPdf, closePdf } from "./render";

// ---------------------------------------------------------------- Letras
export const FONTS = [
  { id: "arimo", name: "Arimo (tipo Arial)" },
  { id: "carlito", name: "Carlito (tipo Calibri)" },
  { id: "tinos", name: "Tinos (tipo Times New Roman)" },
  { id: "cousine", name: "Cousine (tipo Courier)" },
  { id: "roboto", name: "Roboto" },
  { id: "open-sans", name: "Open Sans" },
  { id: "lato", name: "Lato" },
  { id: "montserrat", name: "Montserrat" },
  { id: "poppins", name: "Poppins" },
  { id: "merriweather", name: "Merriweather" },
  { id: "playfair-display", name: "Playfair Display" },
  { id: "dancing-script", name: "Dancing Script (a mano)", noItalic: true },
];

export const hasItalic = (family) => !FONTS.find((f) => f.id === family)?.noItalic;
export const fontKey = (family, bold, italic) => `${family}-${bold ? 700 : 400}-${italic && hasItalic(family) ? "italic" : "normal"}`;

/** Adivina la letra más parecida a la del PDF por su nombre. */
export function guessFont(name = "", generic = "") {
  const n = name.toLowerCase().replace(/^[a-z]{6}\+/, "");
  const bold = /bold|black|heavy|semibold|demi|,b\b|-b\b/.test(n);
  const italic = /italic|oblique|,i\b|-i\b/.test(n);
  let family = "arimo";
  if (/courier|mono|consol|cousine/.test(n)) family = "cousine";
  else if (/calibri|carlito/.test(n)) family = "carlito";
  else if (/roboto/.test(n)) family = "roboto";
  else if (/open ?sans/.test(n)) family = "open-sans";
  else if (/lato/.test(n)) family = "lato";
  else if (/montserrat/.test(n)) family = "montserrat";
  else if (/poppins/.test(n)) family = "poppins";
  else if (/merriweather/.test(n)) family = "merriweather";
  else if (/playfair/.test(n)) family = "playfair-display";
  else if (/dancing|script/.test(n)) family = "dancing-script";
  else if (/sans|arial|helvet|verdana|tahoma|segoe|trebuchet|aptos/.test(n)) family = "arimo";
  else if (/times|tinos|georgia|cambria|garamond|palatino|book|minion|serif/.test(n)) family = "tinos";
  else if (generic === "serif") family = "tinos";
  else if (generic === "monospace") family = "cousine";
  return { family, bold, italic };
}

let fontkitPromise;
const loadFontkit = () => (fontkitPromise ||= import("@cantoo/fontkit").then((m) => m.default || m));

const fontCache = new Map();
/** Descarga una letra (una sola vez) y la deja lista para la vista previa y para el PDF. */
export function loadFont(key) {
  if (!fontCache.has(key)) {
    const p = (async () => {
      const [buf, fontkit] = await Promise.all([fetch(`/fuentes/${key}.woff`).then((r) => {
        if (!r.ok) throw new Error("No pudimos descargar la letra. Revisa tu conexión.");
        return r.arrayBuffer();
      }), loadFontkit()]);
      const bytes = new Uint8Array(buf);
      const fk = fontkit.create(bytes);
      const css = `pliego-${key}`;
      if (typeof FontFace !== "undefined") {
        const face = new FontFace(css, buf.slice(0));
        await face.load();
        document.fonts.add(face);
      }
      // Métricas que usa el navegador para ubicar el renglón (hhea, o typo si la letra lo pide)
      const os2 = fk["OS/2"];
      const useTypo = os2 && (os2.fsSelection?.useTypoMetrics || (os2.fsSelection & 128));
      const upm = fk.unitsPerEm;
      const asc = (useTypo ? os2.typoAscender : fk.hhea?.ascent ?? fk.ascent) / upm;
      const desc = Math.abs(useTypo ? os2.typoDescender : fk.hhea?.descent ?? fk.descent) / upm;
      const width = (text, size) => (text ? (fk.layout(text).advanceWidth / upm) * size : 0);
      const missing = (text) => [...new Set([...text].filter((ch) => ch.trim() && !fk.hasGlyphForCodePoint(ch.codePointAt(0))))];
      return { key, bytes, css, asc, desc, width, missing };
    })();
    p.catch(() => fontCache.delete(key));
    fontCache.set(key, p);
  }
  return fontCache.get(key);
}

/** Distancia desde el borde de arriba del renglón (alto 1.2) hasta la línea base, en fracción del tamaño. */
export const baselineOffset = (f) => (1.2 - ((f?.asc ?? 0.9) + (f?.desc ?? 0.22))) / 2 + (f?.asc ?? 0.9);

// ---------------------------------------------------------------- Matrices
const mul = (A, B) => [
  A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3],
  A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3],
  A[4] * B[0] + A[5] * B[2] + B[4], A[4] * B[1] + A[5] * B[3] + B[5],
];
const apply = (M, x, y) => [x * M[0] + y * M[2] + M[4], x * M[1] + y * M[3] + M[5]];
const invert = (M) => {
  const det = M[0] * M[3] - M[1] * M[2];
  return [M[3] / det, -M[1] / det, -M[2] / det, M[0] / det, (M[2] * M[5] - M[3] * M[4]) / det, (M[1] * M[4] - M[0] * M[5]) / det];
};
const ID = [1, 0, 0, 1, 0, 0];

// ---------------------------------------------------------------- Lectura de páginas
/**
 * Abre el PDF y devuelve cada página con su imagen y los renglones de texto que se pueden editar.
 * Coordenadas "de vista": puntos desde arriba a la izquierda de la página tal como se ve.
 */
export async function loadTextPages(file, { maxPages, onProgress } = {}) {
  const doc = await openPdf(await readBytes(file));
  const total = doc.numPages;
  if (maxPages && total > maxPages) {
    await closePdf(doc);
    const err = new Error("pages");
    err.total = total;
    throw err;
  }
  const pages = [];
  for (let i = 1; i <= total; i++) {
    onProgress?.(i, total);
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    const scale = Math.min(2.2, 1300 / vp.width);
    const view = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(view.width);
    canvas.height = Math.floor(view.height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: view, canvas }).promise;
    const content = await page.getTextContent();
    const fontName = (id) => {
      try { return page.commonObjs.has(id) ? page.commonObjs.get(id)?.name || "" : ""; } catch { return ""; }
    };
    pages.push({
      url: canvas.toDataURL("image/jpeg", 0.86),
      w: vp.width, h: vp.height, vt: vp.transform,
      blocks: buildBlocks(content, vp.transform, i - 1, fontName),
    });
    canvas.width = canvas.height = 1;
  }
  await closePdf(doc);
  return pages;
}

function buildBlocks(content, vt, pageIndex, fontName) {
  const items = [];
  for (const it of content.items) {
    if (typeof it.str !== "string" || !it.str.length) continue;
    const [a, b, c, d, e, f] = it.transform;
    const dir = [vt[0] * a + vt[2] * b, vt[1] * a + vt[3] * b];
    const up = [vt[0] * c + vt[2] * d, vt[1] * c + vt[3] * d];
    // Solo texto derecho, de izquierda a derecha, tal como se ve en pantalla
    if (!(dir[0] > 0 && Math.abs(dir[1]) < dir[0] * 0.02 && up[1] < 0 && Math.abs(up[0]) < -up[1] * 0.02)) continue;
    const [x, y] = apply(vt, e, f);
    const size = -up[1];
    if (size < 1 || it.width <= 0) continue;
    const style = content.styles?.[it.fontName] || {};
    items.push({ str: it.str, x, base: y, w: it.width, size, font: fontName(it.fontName), generic: style.fontFamily || "" });
  }
  items.sort((p, q) => (Math.abs(p.base - q.base) > Math.min(p.size, q.size) * 0.25 ? p.base - q.base : p.x - q.x));
  const blocks = [];
  let cur = null;
  for (const it of items) {
    const blank = !it.str.trim();
    const gap = cur ? it.x - (cur.x + cur.w) : 0;
    const same = cur && Math.abs(it.base - cur.base) < cur.size * 0.25 && Math.abs(it.size - cur.size) < cur.size * 0.3 && gap > -cur.size * 0.3 && gap < cur.size * 0.55;
    if (same) {
      if (gap > cur.size * 0.18 && !cur.text.endsWith(" ") && !it.str.startsWith(" ")) cur.text += " ";
      cur.text += it.str;
      cur.w = Math.max(cur.w, it.x + it.w - cur.x);
      if (!cur.font && !blank) { cur.font = it.font; cur.generic = it.generic; }
      continue;
    }
    if (blank) { cur = null; continue; }
    cur = { text: it.str, x: it.x, base: it.base, w: it.w, size: it.size, font: it.font, generic: it.generic };
    blocks.push(cur);
  }
  return blocks
    .map((b, k) => ({ ...b, text: b.text.replace(/\s+$/, "").replace(/^\s+/, ""), id: `b${pageIndex}_${k}`, page: pageIndex, guess: guessFont(b.font, b.generic) }))
    .filter((b) => b.text);
}

/** Saca el color del fondo y del texto de un renglón mirando la imagen de la página. */
export function sampleColors(img, page, box) {
  const s = img.naturalWidth / page.w;
  const x0 = Math.max(0, Math.floor((box.x - 1) * s)), y0 = Math.max(0, Math.floor((box.base - box.size * 0.95) * s));
  const x1 = Math.min(img.naturalWidth, Math.ceil((box.x + box.w + 1) * s)), y1 = Math.min(img.naturalHeight, Math.ceil((box.base + box.size * 0.3) * s));
  const w = x1 - x0, h = y1 - y0;
  if (w < 2 || h < 2) return { bg: "#ffffff", fg: "#000000" };
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, x0, y0, w, h, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  // Fondo: el color más repetido en el borde del recuadro
  const counts = new Map();
  const at = (x, y) => (y * w + x) * 4;
  const vote = (x, y) => {
    const k = at(x, y);
    const key = ((d[k] >> 4) << 8) | ((d[k + 1] >> 4) << 4) | (d[k + 2] >> 4);
    const v = counts.get(key) || [0, 0, 0, 0];
    v[0]++; v[1] += d[k]; v[2] += d[k + 1]; v[3] += d[k + 2];
    counts.set(key, v);
  };
  for (let x = 0; x < w; x++) { vote(x, 0); vote(x, h - 1); }
  for (let y = 0; y < h; y++) { vote(0, y); vote(w - 1, y); }
  const best = [...counts.values()].sort((p, q) => q[0] - p[0])[0];
  const bg = [best[1] / best[0], best[2] / best[0], best[3] / best[0]];
  // Texto: los píxeles más lejanos al fondo
  let max = 0;
  const dist = (k) => Math.abs(d[k] - bg[0]) + Math.abs(d[k + 1] - bg[1]) + Math.abs(d[k + 2] - bg[2]);
  for (let k = 0; k < d.length; k += 4) max = Math.max(max, dist(k));
  let fg = [0, 0, 0];
  if (max > 60) {
    const sum = [0, 0, 0, 0];
    for (let k = 0; k < d.length; k += 4) if (dist(k) > max * 0.8) { sum[0]++; sum[1] += d[k]; sum[2] += d[k + 1]; sum[3] += d[k + 2]; }
    fg = [sum[1] / sum[0], sum[2] / sum[0], sum[3] / sum[0]];
  }
  const hex = (c3) => "#" + c3.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  if (fg.every((v) => v < 45)) fg = [0, 0, 0];
  return { bg: hex(bg), fg: hex(fg) };
}

// ---------------------------------------------------------------- Lectura del contenido de la página
const WS = new Set([0, 9, 10, 12, 13, 32]);
const DELIM = new Set([40, 41, 60, 62, 91, 93, 123, 125, 47, 37]);
const isNum = /^[+-]?(\d+\.?\d*|\.\d+)$/;

function parseContent(b, onOp) {
  const n = b.length;
  let i = 0;
  const skip = () => {
    for (;;) {
      while (i < n && WS.has(b[i])) i++;
      if (b[i] === 37) { while (i < n && b[i] !== 10 && b[i] !== 13) i++; continue; }
      return;
    }
  };
  const word = () => { const s = i; while (i < n && !WS.has(b[i]) && !DELIM.has(b[i])) i++; return String.fromCharCode(...b.subarray(s, i)); };
  const literal = () => {
    const out = [];
    let depth = 1;
    i++;
    while (i < n) {
      const c = b[i];
      if (c === 92) {
        i++;
        const e = b[i];
        const map = { 110: 10, 114: 13, 116: 9, 98: 8, 102: 12, 40: 40, 41: 41, 92: 92 };
        if (e >= 48 && e <= 55) {
          let v = 0, k = 0;
          while (k < 3 && b[i] >= 48 && b[i] <= 55) { v = v * 8 + (b[i] - 48); i++; k++; }
          out.push(v & 255);
          continue;
        }
        if (e === 13) { i++; if (b[i] === 10) i++; continue; }
        if (e === 10) { i++; continue; }
        out.push(map[e] ?? e);
        i++;
        continue;
      }
      if (c === 40) depth++;
      if (c === 41 && --depth === 0) { i++; break; }
      out.push(c);
      i++;
    }
    return { t: "str", v: Uint8Array.from(out) };
  };
  const hexStr = () => {
    i++;
    let h = "";
    while (i < n && b[i] !== 62) { const c = b[i++]; if (!WS.has(c)) h += String.fromCharCode(c); }
    i++;
    if (h.length % 2) h += "0";
    const v = new Uint8Array(h.length / 2);
    for (let k = 0; k < v.length; k++) v[k] = parseInt(h.substr(k * 2, 2), 16) || 0;
    return { t: "str", v };
  };
  // Lee un objeto; devuelve null si lo siguiente es un operador
  const obj = () => {
    skip();
    if (i >= n) return { t: "eof" };
    const c = b[i];
    if (c === 40) return literal();
    if (c === 60) {
      if (b[i + 1] === 60) {
        i += 2;
        for (;;) { const o = obj(); if (o.t === "eof" || o.t === "end>>") break; }
        return { t: "dict" };
      }
      return hexStr();
    }
    if (c === 62 && b[i + 1] === 62) { i += 2; return { t: "end>>" }; }
    if (c === 91) {
      i++;
      const v = [];
      for (;;) { const o = obj(); if (o.t === "eof" || o.t === "end]") break; v.push(o); }
      return { t: "arr", v };
    }
    if (c === 93) { i++; return { t: "end]" }; }
    if (c === 123 || c === 125 || c === 41 || c === 62) { i++; return { t: "junk" }; }
    if (c === 47) { i++; return { t: "name", v: word() }; }
    const s = i;
    const w = word();
    if (!w) { i++; return { t: "junk" }; }
    if (isNum.test(w)) return { t: "num", v: parseFloat(w) };
    if (w === "true" || w === "false" || w === "null") return { t: "val" };
    return { t: "op", v: w, s };
  };

  let ops = [];
  let start = -1;
  for (;;) {
    skip();
    const s = i;
    const o = obj();
    if (o.t === "eof") break;
    if (o.t !== "op") { if (start < 0) start = s; ops.push(o); continue; }
    if (o.v === "BI") {
      // Imagen dentro del contenido: saltar sus datos binarios hasta EI
      for (;;) { const k = obj(); if (k.t === "eof" || (k.t === "op" && k.v === "ID")) break; }
      i++;
      while (i < n - 1 && !(b[i] === 69 && b[i + 1] === 73 && WS.has(b[i - 1]) && (i + 2 >= n || WS.has(b[i + 2]) || DELIM.has(b[i + 2])))) i++;
      i = Math.min(n, i + 2);
    } else {
      onOp(o.v, ops, start < 0 ? o.s : start, i);
    }
    ops = [];
    start = -1;
  }
}

// ---------------------------------------------------------------- Borrar letras de verdad
const fmt = (v) => (Math.abs(v) < 1e-4 ? "0" : String(Math.round(v * 1000) / 1000));
const toHex = (codes, bpc) => "<" + codes.map((c) => c.toString(16).padStart(bpc * 2, "0")).join("") + ">";
const latin1 = (s) => Uint8Array.from(s, (ch) => ch.charCodeAt(0) & 255);

// Anchos de las 14 letras estándar del PDF, que muchos archivos usan sin incluir la tabla de anchos.
const WIN_ANSI_HIGH = "€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008dŽ\u008f\u0090‘’“”•–—˜™š›œ\u009džŸ";
function standardWidths(lib, baseFont) {
  const n = baseFont.replace(/^[A-Z]{6}\+/, "").replace(/[\s_]/g, "");
  const bold = /bold|black|heavy/i.test(n), italic = /italic|oblique/i.test(n);
  let fam = null;
  if (/^(helvetica|arial)/i.test(n)) fam = ["Helvetica", "Helvetica-Bold", "Helvetica-Oblique", "Helvetica-BoldOblique"];
  else if (/^times/i.test(n)) fam = ["Times-Roman", "Times-Bold", "Times-Italic", "Times-BoldItalic"];
  else if (/^courier/i.test(n)) fam = ["Courier", "Courier-Bold", "Courier-Oblique", "Courier-BoldOblique"];
  if (!fam) return null;
  try {
    const emb = lib.StandardFontEmbedder.for(fam[(bold ? 1 : 0) + (italic ? 2 : 0)]);
    const cache = new Map();
    return (code) => {
      if (!cache.has(code)) {
        const ch = code >= 128 && code < 160 ? WIN_ANSI_HIGH[code - 128] : String.fromCharCode(code);
        let w = 0;
        try { w = emb.widthOfTextAtSize(ch, 1); } catch { w = 0.5; }
        cache.set(code, w);
      }
      return cache.get(code);
    };
  } catch { return null; }
}

function fontInfoFactory(lib, resources) {
  const { PDFName, PDFDict, PDFArray, PDFNumber } = lib;
  const cache = new Map();
  const num = (o, def) => (o instanceof PDFNumber ? o.asNumber() : def);
  const nameOf = (o) => (o instanceof PDFName ? o.decodeText?.() ?? o.toString().slice(1) : "");
  const fonts = resources?.lookup(PDFName.of("Font"));
  return (name) => {
    if (cache.has(name)) return cache.get(name);
    let info = null;
    try {
      const fd = fonts instanceof PDFDict ? fonts.lookup(PDFName.of(name)) : null;
      if (fd instanceof PDFDict) {
        const sub = nameOf(fd.lookup(PDFName.of("Subtype")));
        if (sub === "Type0") {
          const enc = nameOf(fd.lookup(PDFName.of("Encoding")));
          const bpc = /^Identity-H$|UCS2-H$|UTF16-H$/.test(enc) ? 2 : null;
          const desc = fd.lookup(PDFName.of("DescendantFonts"));
          const df = desc instanceof PDFArray ? desc.lookup(0) : null;
          const dw = df instanceof PDFDict ? num(df.lookup(PDFName.of("DW")), 1000) : 1000;
          const W = df instanceof PDFDict ? df.lookup(PDFName.of("W")) : null;
          const map = new Map();
          if (W instanceof PDFArray) {
            for (let k = 0; k < W.size();) {
              const first = num(W.lookup(k), 0);
              const next = W.lookup(k + 1);
              if (next instanceof PDFArray) {
                for (let j = 0; j < next.size(); j++) map.set(first + j, num(next.lookup(j), dw));
                k += 2;
              } else {
                const last = num(next, first), w = num(W.lookup(k + 2), dw);
                for (let c = first; c <= last && c - first < 70000; c++) map.set(c, w);
                k += 3;
              }
            }
          }
          info = bpc ? { bpc, width: (c) => (map.get(c) ?? dw) / 1000 } : null;
        } else {
          const widths = fd.lookup(PDFName.of("Widths"));
          if (widths instanceof PDFArray) {
            const first = num(fd.lookup(PDFName.of("FirstChar")), 0);
            const descr = fd.lookup(PDFName.of("FontDescriptor"));
            const missing = descr instanceof PDFDict ? num(descr.lookup(PDFName.of("MissingWidth")), 0) : 0;
            let scale = 0.001;
            if (sub === "Type3") {
              const fm = fd.lookup(PDFName.of("FontMatrix"));
              scale = fm instanceof PDFArray ? num(fm.lookup(0), 0.001) : 0.001;
            }
            const list = [];
            for (let k = 0; k < widths.size(); k++) list.push(num(widths.lookup(k), missing));
            info = { bpc: 1, width: (c) => (list[c - first] ?? missing) * scale };
          } else {
            info = { bpc: 1, width: standardWidths(lib, nameOf(fd.lookup(PDFName.of("BaseFont")))) };
          }
        }
      }
    } catch { info = null; }
    cache.set(name, info);
    return info;
  };
}

/**
 * Quita del contenido de la página las letras que caen dentro de los recuadros (coordenadas de vista).
 * Las letras borradas se reemplazan por un espacio del mismo ancho, así lo demás no se mueve.
 * Devuelve, por cada recuadro, si se borró algo.
 */
function removeText(lib, doc, page, vt, targets) {
  const { PDFName, PDFArray, PDFRawStream, decodePDFRawStream } = lib;
  const hits = targets.map(() => false);
  const contents = page.node.Contents();
  if (!contents) return hits;
  const streams = contents instanceof PDFArray ? Array.from({ length: contents.size() }, (_, k) => contents.lookup(k)) : [contents];
  const parts = [];
  for (const s of streams) {
    if (!(s instanceof PDFRawStream)) return hits;
    parts.push(decodePDFRawStream(s).decode());
  }
  const len = parts.reduce((a, p) => a + p.length + 1, 0);
  const bytes = new Uint8Array(len);
  let off = 0;
  for (const p of parts) { bytes.set(p, off); off += p.length; bytes[off++] = 10; }

  const fontInfo = fontInfoFactory(lib, page.node.Resources());
  const inside = (vx, vy) => {
    for (let k = 0; k < targets.length; k++) {
      const t = targets[k];
      if (vx >= t.x - 0.5 && vx <= t.x + t.w + 0.5 && vy >= t.base - t.size * 0.85 && vy <= t.base + t.size * 0.35) return k;
    }
    return -1;
  };

  let gs = { ctm: ID, Tc: 0, Tw: 0, Th: 1, TL: 0, font: null, size: 0, rise: 0, Tr: 0 };
  const stack = [];
  let Tm = ID, Tlm = ID;
  const out = [];
  let last = 0;
  let changed = false;
  const nums = (ops) => ops.map((o) => (o.t === "num" ? o.v : 0));
  const nextLine = () => { Tlm = mul([1, 0, 0, 1, 0, -gs.TL], Tlm); Tm = Tlm; };
  const toView = (x, y) => { const [ux, uy] = apply(mul(Tm, gs.ctm), x, y); return apply(vt, ux, uy); };

  // Recorre las letras de un texto; devuelve las partes nuevas o null si no se tocó nada
  const show = (elements) => {
    const info = gs.font ? fontInfo(gs.font) : null;
    if (!info || !info.width || !gs.size || !gs.Th) {
      const [vx, vy] = toView(0, gs.rise);
      const k = inside(vx, vy);
      return k >= 0 ? { whole: true, k } : null;
    }
    const res = [];
    let any = false;
    for (const el of elements) {
      if (el.t === "num") {
        res.push({ n: el.v });
        Tm = mul([1, 0, 0, 1, (-el.v / 1000) * gs.size * gs.Th, 0], Tm);
        continue;
      }
      if (el.t !== "str") continue;
      const v = el.v;
      for (let p = 0; p + info.bpc <= v.length; p += info.bpc) {
        const code = info.bpc === 2 ? (v[p] << 8) | v[p + 1] : v[p];
        const tx = (info.width(code) * gs.size + gs.Tc + (info.bpc === 1 && code === 32 ? gs.Tw : 0)) * gs.Th;
        const [vx, vy] = toView(tx / 2, gs.rise);
        const k = inside(vx, vy);
        if (k >= 0) { hits[k] = true; any = true; }
        res.push({ code, hide: k >= 0, tx });
        Tm = mul([1, 0, 0, 1, tx, 0], Tm);
      }
    }
    return any ? { res, bpc: info.bpc } : null;
  };

  const rebuild = ({ res, bpc }) => {
    const arr = [];
    let codes = [];
    let pending = 0;
    const flushCodes = () => { if (codes.length) { arr.push(toHex(codes, bpc)); codes = []; } };
    const flushNum = () => { if (pending) { arr.push(fmt(pending)); pending = 0; } };
    for (const r of res) {
      if (r.n !== undefined) { flushCodes(); pending += r.n; continue; }
      if (r.hide) { flushCodes(); pending += (-r.tx / (gs.size * gs.Th)) * 1000; continue; }
      flushNum();
      codes.push(r.code);
    }
    flushCodes();
    flushNum();
    return `[${arr.join(" ")}] TJ`;
  };

  parseContent(bytes, (op, ops, start, end) => {
    const v = nums(ops);
    let repl = null;
    switch (op) {
      case "q": stack.push(gs); gs = { ...gs }; break;
      case "Q": if (stack.length) gs = stack.pop(); break;
      case "cm": if (v.length === 6) gs.ctm = mul(v, gs.ctm); break;
      case "BT": Tm = Tlm = ID; break;
      case "Tc": gs.Tc = v[0] || 0; break;
      case "Tw": gs.Tw = v[0] || 0; break;
      case "Tz": gs.Th = (v[0] ?? 100) / 100; break;
      case "TL": gs.TL = v[0] || 0; break;
      case "Ts": gs.rise = v[0] || 0; break;
      case "Tr": gs.Tr = v[0] || 0; break;
      case "Tf": gs.font = ops[0]?.t === "name" ? ops[0].v : null; gs.size = v[1] || 0; break;
      case "Td": Tlm = mul([1, 0, 0, 1, v[0] || 0, v[1] || 0], Tlm); Tm = Tlm; break;
      case "TD": gs.TL = -(v[1] || 0); Tlm = mul([1, 0, 0, 1, v[0] || 0, v[1] || 0], Tlm); Tm = Tlm; break;
      case "Tm": if (v.length === 6) { Tlm = v; Tm = v; } break;
      case "T*": nextLine(); break;
      case "Tj": case "TJ": case "'": case '"': {
        let prefix = "";
        let els = ops;
        if (op === "'") { nextLine(); prefix = "T* "; }
        if (op === '"') { gs.Tw = v[0] || 0; gs.Tc = v[1] || 0; nextLine(); prefix = `${fmt(gs.Tw)} Tw ${fmt(gs.Tc)} Tc T* `; els = ops.slice(2); }
        if (op === "TJ") els = ops[0]?.t === "arr" ? ops[0].v : [];
        const before = Tm;
        const r = show(els);
        if (r?.whole) {
          hits[r.k] = true;
          Tm = before;
          repl = `3 Tr ${String.fromCharCode(...bytes.subarray(start, end))} ${fmt(gs.Tr)} Tr`;
        } else if (r) {
          repl = prefix + rebuild(r);
        }
        break;
      }
      default: break;
    }
    if (repl !== null) {
      out.push(bytes.subarray(last, start), latin1(` ${repl} `));
      last = end;
      changed = true;
    }
  });
  if (!changed) return hits;
  out.push(bytes.subarray(last));
  const total = out.reduce((a, p) => a + p.length, 0);
  const merged = new Uint8Array(total);
  let o = 0;
  for (const p of out) { merged.set(p, o); o += p.length; }
  const stream = doc.context.flateStream(merged);
  page.node.set(PDFName.of("Contents"), doc.context.register(stream));
  return hits;
}

// ---------------------------------------------------------------- Guardar
const hexToRgb = (rgb, hex = "#000000") => {
  const n = parseInt(hex.replace("#", ""), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

/**
 * edits: [{ kind: 'orig'|'new', page, text, family, bold, italic, underline, size, color, align, x, base, minW, cover }]
 * cover (solo 'orig'): { x, base, w, size, bg } = renglón original que se borra.
 */
export async function saveTextEdits(file, pages, edits, onProgress) {
  const lib = await loadPdfLib();
  const fontkit = await loadFontkit();
  let doc;
  try {
    doc = await lib.PDFDocument.load(await readBytes(file), { updateMetadata: false });
  } catch (err) {
    if (/encrypt/i.test(String(err?.message))) throw new Error("Este PDF tiene contraseña. Primero quítala con Desbloquear PDF.");
    throw new Error("No pudimos leer este PDF. Prueba con Reparar PDF.");
  }
  doc.registerFontkit(fontkit);
  const pdfPages = doc.getPages();
  const embedded = new Map();
  const getFont = async (key) => {
    if (!embedded.has(key)) {
      const f = await loadFont(key);
      embedded.set(key, { f, pdf: await doc.embedFont(f.bytes, { subset: true }) });
    }
    return embedded.get(key);
  };

  const byPage = new Map();
  for (const e of edits) {
    if (!byPage.has(e.page)) byPage.set(e.page, []);
    byPage.get(e.page).push(e);
  }
  let done = 0;
  for (const [p, list] of byPage) {
    onProgress?.(++done, byPage.size, `Guardando página ${p + 1}…`);
    const page = pdfPages[p];
    const meta = pages[p];
    if (!page || !meta) continue;
    const inv = invert(meta.vt);
    const toUser = (x, y) => apply(inv, x, y);
    // Ángulo del texto derecho en pantalla, medido en el espacio del PDF
    const [ux0, uy0] = toUser(0, 0);
    const [ux1, uy1] = toUser(1, 0);
    const angle = (Math.atan2(uy1 - uy0, ux1 - ux0) * 180) / Math.PI;
    const rotate = lib.degrees(angle);

    // 1) Borrar el texto original que se cambió
    const origs = list.filter((e) => e.kind === "orig");
    if (origs.length) {
      const targets = origs.map((e) => e.cover);
      const hits = removeText(lib, doc, page, meta.vt, targets);
      // Si no se pudo borrar (texto dentro de un grupo especial), se tapa con el color del fondo
      targets.forEach((t, k) => {
        if (hits[k]) return;
        const [x, y] = toUser(t.x - 0.5, t.base + t.size * 0.3);
        page.drawRectangle({ x, y, width: t.w + 1, height: t.size * 1.25, rotate, color: hexToRgb(lib.rgb, t.bg || "#ffffff") });
      });
    }

    // 2) Escribir el texto nuevo
    for (const e of list) {
      const text = String(e.text || "");
      if (!text.trim()) continue;
      const { f, pdf } = await getFont(fontKey(e.family, e.bold, e.italic));
      const miss = f.missing(text);
      if (miss.length) throw new Error(`La letra elegida no tiene estos caracteres: ${miss.join(" ")}. Cámbialos o elige otra letra.`);
      const size = Number(e.size) || 12;
      const color = hexToRgb(lib.rgb, e.color);
      const lines = text.split("\n");
      const widths = lines.map((l) => pdf.widthOfTextAtSize(l, size));
      const boxW = Math.max(e.minW || 0, ...widths);
      lines.forEach((line, k) => {
        if (!line) return;
        const lw = widths[k];
        const dx = e.align === "center" ? (boxW - lw) / 2 : e.align === "right" ? boxW - lw : 0;
        const vy = e.base + k * size * 1.2;
        const [x, y] = toUser(e.x + dx, vy);
        page.drawText(line, { x, y, size, font: pdf, color, rotate });
        if (e.underline) {
          const uy = vy + size * 0.13;
          const [sx, sy] = toUser(e.x + dx, uy);
          const [ex, ey] = toUser(e.x + dx + lw, uy);
          page.drawLine({ start: { x: sx, y: sy }, end: { x: ex, y: ey }, thickness: Math.max(0.5, size * 0.06), color });
        }
      });
    }
  }
  return { blob: pdfBlob(await doc.save()), name: `${baseName(file.name)}_editado.pdf` };
}
