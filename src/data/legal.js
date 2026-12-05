// Texto de las páginas Acerca de, Contacto, Privacidad y Términos.
// Se usa en la app (src/pages/Legal.jsx) y al generar las páginas para Google (scripts/prerender.mjs),
// así Google lee el texto completo sin ejecutar JavaScript.
// Los enlaces se escriben así: [texto](/ruta) o [texto](https://sitio).
import { SITE, BRAND } from "./site.js";
import { FREE_LIMITS, PRO_LIMITS, TOOLS } from "./tools.js";

const browserTools = TOOLS.filter((t) => t.engine === "navegador").length;

export const LEGAL = {
  acerca: {
    subtitle: "Qué es Pliego, para quién es y cómo trata tus archivos",
    sections: [
      {
        h: "Qué es Pliego",
        p: [
          `Pliego es una página de herramientas para trabajar con documentos PDF desde el navegador, sin instalar programas. Tiene ${TOOLS.length} herramientas para unir, dividir, comprimir, convertir, ordenar, firmar, proteger y editar archivos, y otras pensadas para los trámites del día a día en Colombia, como la cédula por ambas caras, comprimir a un peso exacto, armar el paquete de una hoja de vida, hacer una cuenta de cobro o un derecho de petición.`,
          "Funciona en el celular y en el computador, en cualquier navegador moderno, y se puede instalar como app para usarla sin internet. Todas las herramientas son gratis y sin límite de usos.",
        ],
      },
      {
        h: "Para quién es",
        p: ["Pliego está hecho para personas que necesitan resolver algo con un documento y no quieren complicarse:"],
        list: [
          "Estudiantes que entregan trabajos, se inscriben a una universidad o suben documentos a una plataforma.",
          "Personas que buscan empleo y deben enviar la hoja de vida con sus soportes en un solo PDF.",
          "Independientes y contratistas que hacen cuentas de cobro cada mes.",
          "Cualquier persona que hace trámites en bancos, EPS, entidades públicas o empresas.",
          "Papelerías y pequeños negocios que arreglan documentos para sus clientes.",
        ],
      },
      {
        h: "Por qué existe",
        p: [
          "Casi todas las páginas de herramientas PDF ponen límites: dos o tres usos al día, obligación de registrarse, marcas de agua en el resultado o archivos que se suben a servidores que no sabes dónde están. Al mismo tiempo, los trámites cada vez piden más cosas en formato digital: un PDF de máximo 2 MB, la cédula por ambas caras en una hoja, todos los soportes en un solo archivo.",
          "Pliego nace para resolver eso: herramientas que funcionan sin límite de usos, sin marcas de agua y sin subir tus documentos, con instrucciones claras en español y pensadas para lo que de verdad piden las plataformas en Colombia.",
        ],
      },
      {
        h: "Cómo se tratan tus archivos",
        p: [
          `${browserTools} de las ${TOOLS.length} herramientas trabajan por completo dentro de tu navegador. Eso quiere decir que tu archivo se procesa en tu propio celular o computador y el resultado se descarga directo. El documento no se envía a ningún servidor, Pliego no lo puede ver y desaparece de la memoria cuando cierras la página.`,
          "Las tres herramientas de inteligencia artificial (Resumir, Traducir y Pregúntale al PDF) tampoco suben el archivo: Pliego saca el texto en tu dispositivo y solo ese texto se envía a la IA de Cloudflare para generar la respuesta. Ni el texto ni la respuesta se guardan.",
          "Crear una cuenta es opcional y solo se necesita para Pliego Pro. Los detalles están en la [política de privacidad](/privacidad).",
        ],
      },
      {
        h: "Cómo se mantiene Pliego",
        p: [
          `El plan Gratis muestra anuncios, que permiten mantener las herramientas sin costo. Quien quiera archivos más grandes y sin anuncios puede comprar Pliego Pro, con un pago único: archivos de hasta ${PRO_LIMITS.maxFileMB} MB en vez de ${FREE_LIMITS.maxFileMB} MB, documentos más largos y firmas guardadas. Los precios y límites están en [Planes](/planes).`,
        ],
      },
      { h: "Así se ve Pliego", gallery: true },
      {
        h: "Quién lo hace",
        p: [`Pliego lo crea y lo mantiene ${SITE.owner}, estudiante de Análisis y Desarrollo de Software. Si tienes una idea de herramienta o encontraste un error, [escríbenos](/contacto). También puedes seguir a Pliego en [Instagram](${BRAND.instagram}).`],
      },
      {
        h: "Aviso",
        p: ["Pliego no es una página oficial ni está vinculada a ninguna entidad del Estado. Las guías explican cómo preparar documentos, pero los requisitos de cada trámite los define cada entidad: verifícalos siempre en su página oficial."],
      },
    ],
  },

  contacto: {
    subtitle: "Escríbenos por correo",
    sections: [
      {
        h: "Correo de contacto",
        p: [
          `El canal de contacto de Pliego es el correo ${SITE.email}. Escríbenos para reportar un error, sugerir una herramienta nueva, preguntar por los planes, por un pago de Pliego Pro o por publicidad en Pliego.`,
        ],
        mail: true,
      },
      {
        h: "Si vas a reportar un error",
        p: ["Para que podamos revisarlo rápido, cuéntanos:"],
        list: [
          "Qué herramienta estabas usando.",
          "Desde qué dispositivo y navegador, por ejemplo un celular Android con Chrome o un iPhone con Safari.",
          "Qué pasó y qué mensaje apareció en pantalla, si salió alguno.",
        ],
      },
      {
        h: "Si tienes un problema con Pliego Pro",
        p: ["Escríbenos desde el correo de tu cuenta de Pliego e incluye el número de la operación de Mercado Pago. Con eso podemos revisar el pago y activar o corregir tu plan."],
      },
      {
        h: "Tus documentos",
        p: ["Nunca te vamos a pedir que nos envíes tus documentos, tu contraseña ni datos de tu tarjeta. Las herramientas funcionan en tu dispositivo, así que no necesitamos tus archivos para ayudarte. Si un error ocurre con un archivo específico, basta con que nos describas el tipo de archivo, cuántas páginas tiene y cuánto pesa."],
      },
      {
        h: "Otras formas de encontrarnos",
        p: [`Pliego también está en [Instagram](${BRAND.instagram}). Antes de escribir, puede que tu duda ya esté resuelta en las [guías](/guias) o en las preguntas frecuentes de cada herramienta.`],
      },
    ],
  },

  privacidad: {
    sections: [
      { h: "1. Responsable", p: [`${SITE.name} (${SITE.url}) es operado por ${SITE.owner}, ${SITE.city}. Contacto: ${SITE.email}.`] },
      {
        h: "2. Cómo se procesan tus archivos",
        p: [
          "Las herramientas marcadas como \"Se procesa en tu dispositivo\" trabajan dentro de tu navegador, con programas que se descargan a tu celular o computador cuando abres la herramienta. Tus archivos no se envían, no se guardan y no se pueden ver desde nuestros servidores. Cuando cierras la página, desaparecen de la memoria del navegador.",
          "Algunas herramientas descargan componentes adicionales la primera vez que las usas, por ejemplo los datos de idioma del OCR o el convertidor a PDF/A. Esa descarga trae programas a tu dispositivo; tu archivo no viaja en ella.",
          "Las herramientas de inteligencia artificial (Resumir, Traducir y Pregúntale al PDF) tampoco suben tu archivo: Pliego saca el texto en tu dispositivo y solo ese texto, junto con tu pregunta si la hay, se envía a Workers AI de Cloudflare para generar la respuesta. Pliego no guarda ese texto ni las respuestas.",
        ],
      },
      {
        h: "3. Datos que se guardan en tu navegador",
        p: ["Pliego guarda en el almacenamiento local de tu navegador (localStorage) datos que nunca salen de tu dispositivo: el tema claro u oscuro, las herramientas que usaste hace poco, estadísticas de uso como el número de archivos procesados, los datos que escribes en las plantillas para no volver a escribirlos y una copia de los datos de tu cuenta (correo y plan) y, si tienes Pro, tus firmas y tus clientes guardados. Puedes borrarlos cuando quieras desde la configuración de tu navegador."],
      },
      {
        h: "4. Publicidad y cookies",
        p: [
          "Pliego muestra o mostrará anuncios de Google AdSense en el plan gratis para mantener las herramientas gratuitas. Pliego Pro no muestra anuncios. Google, como proveedor externo, y sus socios publicitarios usan cookies y tecnologías similares para mostrar anuncios según tus visitas a este y otros sitios web.",
          "El uso de cookies de publicidad permite a Google y a sus socios mostrarte anuncios basados en tus visitas a Pliego y a otros sitios de internet. Estas cookies no leen tus archivos: los PDF que usas en Pliego se procesan en tu dispositivo, como se explica en el punto 2.",
          "Puedes desactivar la publicidad personalizada en la [configuración de anuncios de Google](https://adssettings.google.com) y conocer cómo usa Google los datos de los sitios que muestran sus anuncios en [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites). También puedes desactivar las cookies de otros proveedores de publicidad en [www.aboutads.info](https://www.aboutads.info/choices), o borrar y bloquear las cookies desde la configuración de tu navegador.",
          "Además, Pliego usa una cookie propia y necesaria solo si inicias sesión en tu cuenta. Esa cookie sirve para mantener tu sesión y no se usa para publicidad.",
        ],
      },
      {
        h: "5. Tu cuenta",
        p: [
          "Crear una cuenta es opcional y solo se necesita para Pliego Pro. Si creas una, guardamos tu correo, la fecha en que la creaste, tu plan y, si tienes Pro, tus firmas y clientes guardados. Tu contraseña se cifra en tu propio dispositivo antes de enviarse y en nuestra base de datos solo queda una huella cifrada que no permite recuperarla.",
          "Usamos tu correo solo para tu cuenta: entrar, restablecer la contraseña y temas de tus pagos. Puedes borrar tu cuenta cuando quieras desde [Mi cuenta](/cuenta).",
        ],
      },
      {
        h: "6. Estadísticas de visitas",
        p: [
          "Para saber qué mejorar, Pliego cuenta de forma anónima cuántas visitas recibe cada día, qué páginas y herramientas se usan, qué conversiones se piden, cuántas descargas se hacen, cuántas páginas pasan por OCR y cuántas veces se usa la IA. También cuenta si la visita llegó desde otro sitio (solo el nombre del sitio, por ejemplo google.com) y si fue desde celular o computador.",
          "Son solo contadores por día, como \"Unir PDF: 25 usos\". No guardamos tus archivos, su contenido, sus nombres, tu dirección IP, tu correo ni ningún dato que te identifique, y no se usan cookies para esto. Para no contar dos veces la misma visita en un día, tu navegador guarda solo la fecha de tu última visita en su almacenamiento local.",
          "También usamos las estadísticas de Cloudflare Web Analytics, que son agregadas, no usan cookies y no incluyen el contenido de tus archivos.",
        ],
      },
      {
        h: "7. Pagos",
        p: [
          "Los pagos de Pliego Pro se hacen en Mercado Pago. Tus datos de pago (tarjeta, cuenta bancaria, correo) los recibe y trata Mercado Pago según su propia política de privacidad; Pliego no los ve ni los guarda.",
          "Para activar Pro, el servidor de Pliego consulta a Mercado Pago si el pago fue aprobado y guarda el número de la operación, el plan, el valor y la fecha, ligados a tu cuenta.",
        ],
      },
      {
        h: "8. Servicios de terceros",
        p: ["Para funcionar, Pliego usa estos servicios. Cada uno tiene su propia política de privacidad:"],
        list: [
          "Cloudflare: aloja la página, la base de datos de cuentas, la IA y las estadísticas agregadas.",
          "Google AdSense: anuncios en el plan gratis.",
          "Google Fonts: las letras de la página.",
          "Mercado Pago: pagos de Pliego Pro.",
          "Resend: envío del correo para restablecer la contraseña.",
          "jsDelivr: descarga de los datos de idioma que usa el OCR.",
        ],
      },
      {
        h: "9. Tus derechos",
        p: [`De acuerdo con la Ley 1581 de 2012 de Colombia, puedes conocer, actualizar, rectificar y pedir que se borren tus datos personales, y revocar la autorización que diste para tratarlos, escribiendo a ${SITE.email}. También puedes borrar tu cuenta tú mismo desde Mi cuenta. Si no recibes respuesta, puedes acudir a la Superintendencia de Industria y Comercio.`],
      },
      { h: "10. Menores de edad", p: ["Pliego no está dirigido a menores de 13 años ni recopila intencionalmente sus datos."] },
      { h: "11. Cambios", p: ["Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización."] },
    ],
  },

  terminos: {
    sections: [
      { h: "1. Aceptación", p: [`Al usar ${SITE.name} (${SITE.url}) aceptas estos términos. Si no estás de acuerdo con ellos, no uses el servicio.`] },
      { h: "2. Uso del servicio", p: ["Pliego ofrece herramientas para trabajar con archivos PDF, documentos de oficina e imágenes. Puedes usarlas gratis y sin límite de usos, con los límites por archivo que indica cada herramienta y la página de [Planes](/planes)."] },
      { h: "3. Tus archivos son tuyos", p: ["Los documentos que procesas siguen siendo tuyos: Pliego no reclama ningún derecho sobre ellos y, en la mayoría de herramientas, ni siquiera los recibe. Eres responsable de los documentos que procesas y de tener derecho a usarlos."] },
      {
        h: "4. Uso permitido",
        p: ["No uses Pliego para:"],
        list: [
          "Falsificar, alterar o adulterar documentos públicos o privados.",
          "Quitar contraseñas o protecciones de archivos que no te pertenecen o que no tienes autorización para abrir.",
          "Procesar contenido ilegal o que vulnere derechos de otras personas.",
          "Intentar dañar, sobrecargar o acceder sin permiso a los servidores de Pliego.",
        ],
      },
      { h: "5. Sin garantías", p: ["Las herramientas se ofrecen \"tal como están\". Hacemos lo posible para que funcionen bien, pero revisa siempre el resultado antes de enviarlo y guarda una copia de tus archivos originales. Pliego no responde por daños causados por el uso del resultado, por la pérdida de archivos o por rechazos en plataformas de terceros."] },
      { h: "6. Trámites", p: ["Pliego no es una página oficial ni está vinculada a ninguna entidad del Estado. Los requisitos de cada trámite los define cada entidad; verifícalos en su página oficial."] },
      { h: "7. Calculadoras, plantillas e inteligencia artificial", p: ["Las calculadoras y plantillas son guías de referencia y no reemplazan la asesoría de un abogado o contador. Las respuestas, resúmenes y traducciones hechos con inteligencia artificial pueden tener errores; verifica los datos importantes en el documento original."] },
      { h: "8. Publicidad", p: ["El plan gratis puede mostrar anuncios de terceros. Pliego no es responsable del contenido de los sitios a los que llevan esos anuncios. Pliego Pro no muestra anuncios."] },
      {
        h: "9. Pliego Pro",
        p: [
          "Pliego Pro cuesta $9.900 por 30 días o $99.000 por 365 días, en pesos colombianos. Es un pago único hecho en Mercado Pago: no es una suscripción y no se renueva solo. Pro empieza el día en que Mercado Pago aprueba el pago.",
          "Para comprar Pro necesitas una cuenta de Pliego. Pro queda ligado a esa cuenta: lo usas entrando con tu correo en tus propios dispositivos. La cuenta es personal; no compartas tu contraseña. Si compras otro plan antes de que se venza, los días se suman.",
          "Pro sube los límites por archivo, quita los anuncios y guarda tus firmas y clientes en tu cuenta. Los límites exactos están en la página de Planes.",
          `Si tienes un problema con tu pago o con Pro, escríbenos a ${SITE.email} con el número de la operación de Mercado Pago y lo revisamos.`,
        ],
      },
      { h: "10. Propiedad de Pliego", p: ["El nombre, el logo, el diseño, los textos y el código de Pliego pertenecen a su creador. Puedes enlazar a Pliego y compartir sus guías citando la fuente, pero no copiar el sitio ni presentarlo como propio."] },
      { h: "11. Cambios", p: ["Podemos actualizar estos términos. La versión vigente siempre estará en esta página, con su fecha de actualización."] },
      { h: "12. Contacto", p: [`Preguntas sobre estos términos: ${SITE.email}.`] },
    ],
  },
};

/** Parte un texto con enlaces [texto](url) en trozos { text } y { text, href }. */
export function splitLinks(text) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
