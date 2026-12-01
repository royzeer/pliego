// Carga pdf-lib solo cuando de verdad se va a procesar un PDF.
// Antes se importaba directo y el navegador bajaba ~700 KB apenas se abría
// cualquier herramienta, aunque la persona no hubiera subido ningún archivo.
//
// Estas variables se llenan al llamar loadPdfLib(). Como son exportaciones "vivas"
// de ES modules, los archivos que las importan ven el valor real después de cargar.
export let PDFDocument, StandardFonts, rgb, degrees;
export let PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup;

let loading;

export function loadPdfLib() {
  loading ||= import("@cantoo/pdf-lib").then((m) => {
    ({ PDFDocument, StandardFonts, rgb, degrees, PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup } = m);
    return m;
  });
  return loading;
}

/**
 * Descarga pdf-lib y pdf.js en segundo plano, sin bloquear la página.
 * Se usa en la app instalada para que queden guardadas y funcione sin internet.
 */
export function preloadPdfTools() {
  return Promise.all([loadPdfLib(), import("pdfjs-dist")]).catch(() => {});
}
