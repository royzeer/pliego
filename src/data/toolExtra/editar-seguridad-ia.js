// Texto propio de las herramientas para editar, proteger y usar IA.
export default {
  // ---------- Editar ----------
  "rotar-pdf": {
    about: [
      "Rotar PDF gira las páginas y guarda el giro dentro del archivo, para que el documento se abra derecho en cualquier programa. Puedes girar 90 grados a la derecha, 90 a la izquierda o 180 grados, en todas las páginas o solo en las que escribas, por ejemplo 2, 4-6.",
      "El giro no cambia la calidad ni el texto: la página es la misma, solo cambia su orientación. Es la solución cuando el escáner o el celular dejaron hojas de lado o de cabeza.",
    ],
    when: [
      "Escaneaste un documento y algunas hojas quedaron de lado.",
      "Un PDF tiene una tabla horizontal en medio de páginas verticales.",
      "Te enviaron un archivo que se abre de cabeza.",
      "Una plataforma te rechaza el documento por páginas giradas.",
    ],
    tips: [
      "Si solo están mal unas pocas páginas, escribe solo esos números para no girar las demás.",
      "Si cada página necesita un giro distinto, Ordenar PDF te deja girarlas una por una viéndolas.",
      "Girar en tu lector de PDF solo cambia la vista; aquí el giro queda guardado en el archivo.",
    ],
    faqs: [
      ["¿Se pierde calidad al rotar?", "No. Rotar solo cambia la orientación de la página."],
      ["¿Puedo rotar páginas distintas en direcciones distintas?", "Haz una pasada por cada giro, o usa Ordenar PDF para girar cada página a tu gusto."],
    ],
  },
  "numeros-de-pagina": {
    about: [
      "Esta herramienta escribe el número en cada página del PDF. Eliges la posición entre seis opciones, arriba o abajo y a la izquierda, al centro o a la derecha; el formato, simple (1, 2, 3) o con el total (1 de 10); y el número con el que empieza.",
      "Empezar en otro número es útil cuando el documento es la continuación de otro o cuando la portada no se cuenta. El número se agrega como texto encima de la página, sin cambiar el contenido que ya tiene.",
    ],
    when: [
      "Te piden foliar un documento para radicarlo.",
      "Vas a entregar un trabajo de la universidad con páginas numeradas.",
      "Uniste varios PDF y necesitas una numeración continua.",
      "Quieres que quien lea un documento largo pueda citar una página.",
    ],
    tips: [
      "Si la portada no se numera, quítala, numera el resto empezando en 2 y vuelve a unirla.",
      "Elige una posición que no tape texto, como abajo al centro.",
      "Para agregar además un título o una fecha en cada página, usa Encabezado y pie.",
    ],
    faqs: [
      ["¿Qué es foliar?", "Es numerar cada hoja de un expediente. Algunas entidades lo piden para controlar que no falten páginas."],
      ["¿Puedo empezar en un número distinto de 1?", "Sí. Escribe el número de inicio que necesites."],
    ],
  },
  "marca-de-agua": {
    about: [
      "Marca de agua escribe un texto en diagonal sobre todas las páginas del PDF. Tú eliges el texto, el tamaño y la transparencia, para que se vea bien sin tapar el contenido. Es la forma más simple de dejar claro para qué sirve una copia.",
      "Escribir COPIA, SOLO PARA TRÁMITE o el nombre de la entidad sobre una copia de tu cédula o de un extracto hace más difícil que alguien la reutilice para otra cosa. Pliego nunca pone marcas de agua propias en tus documentos: esta herramienta solo agrega la que tú escribas.",
    ],
    when: [
      "Vas a enviar copia de tu cédula, un extracto o un certificado.",
      "Quieres marcar un documento como borrador antes de que sea final.",
      "Compartes un diseño o una propuesta y quieres proteger tu trabajo.",
      "Necesitas distinguir copias de originales.",
    ],
    tips: [
      "Escribe para qué y para quién es la copia, por ejemplo SOLO PARA BANCO XYZ, NOVIEMBRE 2026.",
      "Usa una transparencia media; muy oscura tapa datos y muy clara no se nota.",
      "Si además quieres que nadie quite la marca, ponle contraseña al PDF después.",
    ],
    faqs: [
      ["¿Se puede quitar la marca de agua después?", "Con programas de edición avanzados, a veces sí. Por eso es un elemento disuasivo, no una protección absoluta."],
      ["¿Pliego pone su propia marca de agua?", "No. Ningún documento que hagas en Pliego lleva marcas de agua, ni en el plan gratis."],
    ],
  },
  "recortar-pdf": {
    about: [
      "Recortar PDF quita márgenes de todas las páginas. Escribes cuántos milímetros cortar arriba, abajo, a la izquierda y a la derecha, y Pliego ajusta el área visible de cada página. El contenido que queda dentro no cambia.",
      "Es útil cuando un escaneo trae bordes negros o espacios grandes, cuando quieres que el texto se vea más grande en el celular o cuando necesitas quitar el encabezado o el pie de un formato.",
    ],
    when: [
      "Un escaneo tiene bordes oscuros alrededor de la hoja.",
      "Quieres leer un PDF en el celular sin tanto margen blanco.",
      "Necesitas quitar una franja con información que no corresponde.",
      "Vas a imprimir y quieres aprovechar mejor la hoja.",
    ],
    tips: [
      "Empieza con pocos milímetros y aumenta si hace falta; es fácil cortar de más.",
      "Una hoja carta mide 216 × 279 mm y una A4 mide 210 × 297 mm; úsalo como referencia.",
      "Recortar oculta el área cortada, pero no borra los datos. Para eliminar información sensible usa Censurar PDF.",
    ],
    faqs: [
      ["¿Se recortan todas las páginas igual?", "Sí. Los milímetros que escribas se aplican a todas las páginas."],
      ["¿Lo recortado se borra del archivo?", "No necesariamente. Si necesitas que un dato desaparezca de verdad, usa Censurar PDF."],
    ],
  },
  "editar-texto-pdf": {
    about: [
      "Editar texto de PDF te deja corregir lo que ya está escrito en el documento, no solo poner cosas encima. Al subir el archivo, Pliego lee cada renglón y lo marca en la página. Haces clic sobre el que quieres cambiar, el texto se vuelve editable en el mismo lugar y escribes la corrección: un nombre mal escrito, una fecha, un valor, una dirección o un número de cédula.",
      "Pliego intenta reconocer la letra original y te propone la más parecida entre 12 opciones: Arimo (igual de ancha que Arial), Carlito (igual de ancha que Calibri, la letra de Word), Tinos (igual de ancha que Times New Roman), Cousine (tipo Courier), Roboto, Open Sans, Lato, Montserrat, Poppins, Merriweather, Playfair Display y Dancing Script para un toque a mano. También toma el color del texto y el tamaño, así la corrección se ve como parte del documento.",
      "La diferencia con otros editores es lo que pasa al guardar: las letras que cambiaste se borran de verdad dentro del archivo, en vez de quedar tapadas con un recuadro blanco. Si el texto estaba sobre un fondo de color, el fondo se conserva. Y todo se hace en tu navegador: el PDF no se sube a ningún servidor y el resultado no lleva marcas de agua.",
    ],
    when: [
      "Te equivocaste en un dato de una cuenta de cobro, una cotización o una carta que ya tienes en PDF.",
      "Perdiste el archivo de Word y solo te quedó el PDF.",
      "Debes actualizar la fecha o el valor de un documento que usas cada mes.",
      "Quieres cambiar el nombre del cliente en una propuesta sin volver a diseñarla.",
      "Necesitas agregar un renglón de texto con la misma letra del documento.",
    ],
    tips: [
      "Activa Resaltar los textos para ver de un vistazo qué se puede editar.",
      "Si el texto nuevo es más largo que el original, baja un poco el tamaño o pásalo a dos renglones con Enter.",
      "Para mover un texto, arrastra el botón azul de flechas que aparece arriba a la izquierda.",
      "Si te equivocas, usa Deshacer o Ctrl+Z, o la X del texto para volver al original.",
      "Si el PDF es escaneado, primero pásalo por OCR PDF; una foto de una hoja no tiene texto que se pueda editar.",
    ],
    faqs: [
      ["¿Qué pasa si la letra no queda idéntica?", "Pliego elige la más parecida. Si el PDF usa una letra especial, prueba las 12 opciones de la lista; Carlito y Arimo coinciden en ancho con Calibri y Arial, las más comunes en documentos de Word."],
      ["¿Puedo editar un PDF escaneado?", "Un escaneo es una imagen, así que no tiene texto para editar. Pásalo por OCR PDF o agrega texto nuevo encima."],
      ["¿Tiene límite?", `El plan gratis edita PDF de hasta 100 MB y 50 páginas, sin límite de usos. Pliego Pro permite hasta 500 MB y 500 páginas.`],
    ],
  },
  "editar-pdf": {
    about: [
      "Editar PDF te deja poner elementos nuevos sobre cualquier página: textos con el tamaño y el color que elijas, imágenes como un logo o un sello, y recuadros de color para tapar algo. Haces clic en la página, agregas el elemento, lo arrastras a su lugar y ajustas su tamaño.",
      "Es la herramienta para llenar formatos que no tienen campos, corregir un dato puntual o agregar una nota. El contenido original no se modifica: los elementos nuevos quedan encima, como si escribieras sobre la hoja impresa.",
    ],
    when: [
      "Te mandaron un formato en PDF sin campos para llenar.",
      "Necesitas corregir una fecha o un nombre en un documento.",
      "Quieres agregar tu logo o un sello a una cotización.",
      "Debes poner una nota o una aclaración sobre una página.",
    ],
    tips: [
      "Para cambiar un texto que ya trae el PDF, usa Editar texto de PDF: lo corriges ahí mismo y el texto viejo se borra de verdad.",
      "Haz zoom en la página para ubicar los elementos con precisión.",
      "Si el PDF sí tiene campos, Formularios PDF es más rápido y queda más limpio.",
      "Un recuadro tapa visualmente, pero el texto de abajo sigue en el archivo. Para datos sensibles usa Censurar PDF.",
    ],
    faqs: [
      ["¿Puedo firmar con esta herramienta?", "Para firmas usa Firmar PDF, que te deja dibujar o escribir la firma y ponerla en su lugar."],
    ],
  },
  "formularios-pdf": {
    about: [
      "Muchos formularios oficiales y de empresas vienen como PDF con campos: cuadros para escribir, casillas para marcar y listas para elegir. Formularios PDF lee esos campos y te los muestra en una lista ordenada, con su nombre, para que los llenes sin tener que hacer clic sobre la página.",
      "Al guardar, los datos quedan dentro del formulario. Si marcas Aplanar, los campos se convierten en texto fijo y ya no se pueden modificar, que es lo que suelen pedir las entidades cuando el formulario ya está completo.",
    ],
    when: [
      "Descargaste un formulario de una entidad o de tu EPS y debes llenarlo.",
      "Tu lector de PDF del celular no deja escribir en los campos.",
      "Quieres llenar el formulario rápido, en una lista, sin buscar cada cuadro.",
      "Vas a enviar un formulario y no quieres que lo cambien.",
    ],
    tips: [
      "Si un campo tiene un nombre poco claro, mira la página para ver dónde queda.",
      "Aplana solo la versión final; guarda una copia sin aplanar por si debes corregir.",
      "Si el formulario necesita firma, fírmalo después con Firmar PDF.",
    ],
    faqs: [
      ["¿Por qué no aparecen campos?", "Porque el PDF no los tiene: es un documento normal que se ve como formulario. En ese caso usa Editar PDF para escribir encima."],
      ["¿Qué significa aplanar?", "Convertir los campos en parte fija de la página. Así el formulario se ve igual en todos lados y nadie puede cambiar las respuestas."],
    ],
  },
  "encabezado-pie": {
    about: [
      "Encabezado y pie agrega una línea de texto arriba, abajo o en los dos lugares de cada página. Puedes usar comodines: {n} se cambia por el número de la página, {total} por el número total de páginas y {fecha} por la fecha de hoy. Así, Página {n} de {total} se escribe solo en cada hoja.",
      "Eliges la alineación y el tamaño de letra, y el texto se agrega sin tocar el contenido. Es ideal para poner el nombre de la institución, el título de un trabajo, un número de radicado o la palabra Confidencial en todo el documento.",
    ],
    when: [
      "Necesitas poner el nombre de la universidad y el título en cada página de un trabajo.",
      "Un documento debe llevar el número de radicado en todas las hojas.",
      "Quieres marcar un informe como confidencial en cada página.",
      "Vas a numerar las páginas y además poner un texto fijo.",
    ],
    tips: [
      "Usa un tamaño de letra pequeño, entre 8 y 10, para que no compita con el contenido.",
      "Revisa que el texto no se monte sobre el contenido; si pasa, recorta márgenes o reduce el tamaño.",
      "Combina {n} y {total} en el pie para que quien lea sepa si falta alguna página.",
    ],
    faqs: [
      ["¿Puedo poner solo el pie de página?", "Sí. Deja vacío el encabezado y escribe solo el pie."],
      ["¿La fecha se actualiza sola?", "La fecha se escribe el día en que creas el PDF y queda fija en el archivo."],
    ],
  },

  // ---------- Seguridad ----------
  "proteger-pdf": {
    about: [
      "Proteger PDF cifra tu documento con AES-256, el mismo tipo de cifrado que usan bancos y gobiernos. Sin la contraseña, el archivo no se puede abrir: el contenido queda revuelto y no se puede leer con ningún programa. Además se bloquea copiar y editar el contenido.",
      "La contraseña la escribes tú y nunca sale de tu dispositivo, porque el cifrado se hace en tu navegador. Por lo mismo, nadie puede recuperarla si la olvidas, ni siquiera Pliego.",
    ],
    when: [
      "Vas a enviar por correo un documento con datos personales o financieros.",
      "Guardas en la nube copias de tu cédula, extractos o contratos.",
      "Compartes un documento confidencial de trabajo.",
      "Quieres que solo una persona específica pueda abrir el archivo.",
    ],
    tips: [
      "Usa una contraseña de al menos 8 caracteres, con letras y números, y que no sea tu cédula o tu fecha de nacimiento.",
      "Envía la contraseña por un canal distinto al archivo, por ejemplo el archivo por correo y la clave por llamada.",
      "Guarda la contraseña en un lugar seguro. Si la pierdes, el archivo queda inservible.",
      "No protejas documentos que vas a subir a plataformas: muchas rechazan archivos con contraseña.",
    ],
    faqs: [
      ["¿Qué tan seguro es AES-256?", "Es uno de los cifrados más fuertes que existen. La debilidad real suele ser una contraseña corta o fácil de adivinar."],
    ],
  },
  "desbloquear-pdf": {
    about: [
      "Desbloquear PDF abre un archivo protegido con la contraseña que tú escribes y guarda una copia sin cifrado. Desde ese momento el documento se abre sin pedir clave y se puede subir a plataformas, unir, comprimir o editar con las demás herramientas.",
      "La herramienta no adivina ni rompe contraseñas: necesitas conocer la clave. Los extractos bancarios y algunos certificados suelen venir protegidos con un dato del titular, como el número de cédula; el banco o la entidad te dice cuál es.",
    ],
    when: [
      "Tu banco te envía los extractos con contraseña y debes subirlos a una plataforma.",
      "Una plataforma rechaza el archivo porque está protegido.",
      "Quieres unir un PDF protegido con otros documentos.",
      "Te cansaste de escribir la clave cada vez que abres un documento tuyo.",
    ],
    tips: [
      "Revisa el correo con el que llegó el archivo: casi siempre dice cuál es la contraseña.",
      "Después de desbloquear, guarda la copia en un lugar seguro, porque ya no está protegida.",
      "Si vas a compartir la copia desbloqueada, considera ponerle una marca de agua.",
    ],
    faqs: [
      ["¿Puede quitar la contraseña si no la conozco?", "No. Debes conocer la contraseña. Usa la herramienta solo con documentos que te pertenecen o que tienes derecho a abrir."],
      ["¿La contraseña se envía a algún lado?", "No. El archivo se abre en tu navegador y la contraseña no sale de tu dispositivo."],
    ],
  },
  "firmar-pdf": {
    about: [
      "Firmar PDF te deja crear tu firma de tres formas: dibujarla con el dedo o el mouse, escribir tu nombre con una letra de firma o subir una foto de tu firma en papel. Luego haces clic en la página, la pones, la arrastras al lugar exacto y ajustas el tamaño.",
      "También puedes agregar la fecha del día. Todo pasa en tu navegador, así que tu firma no queda guardada en ningún servidor. Si tienes Pliego Pro, puedes guardar tus firmas en tu cuenta para no volver a dibujarlas.",
    ],
    when: [
      "Te mandaron un contrato o una carta para firmar y devolver.",
      "Necesitas firmar una cuenta de cobro antes de enviarla.",
      "Debes firmar un formulario y no tienes impresora.",
      "Firmas documentos seguido y quieres hacerlo desde el celular.",
    ],
    tips: [
      "Para una firma más natural, súbele una foto de tu firma hecha con lapicero negro en papel blanco.",
      "Ubica la firma sobre la línea y no encima del texto.",
      "Después de firmar, puedes proteger el PDF para que nadie copie tu firma fácilmente.",
    ],
    faqs: [
      ["¿Puedo firmar varias páginas?", "Sí. Puedes poner la firma en todas las páginas que necesites antes de guardar."],
    ],
  },
  "censurar-pdf": {
    about: [
      "Censurar PDF tapa información sensible de forma definitiva. Puedes arrastrar sobre la página para cubrir zonas, o buscar un texto, como un número de cuenta, y taparlo en todas las páginas donde aparezca. Las zonas cubiertas quedan en negro.",
      "La diferencia con poner un recuadro negro en un editor es que aquí lo que está debajo desaparece. Las páginas censuradas se vuelven a crear como imagen, así el texto tapado ya no existe en el archivo y nadie lo puede copiar ni recuperar. Las páginas sin cambios se conservan igual.",
    ],
    when: [
      "Vas a compartir un extracto y no quieres mostrar el número de cuenta completo.",
      "Publicas un documento que tiene nombres o cédulas de terceros.",
      "Envías un contrato de ejemplo y quieres ocultar valores y datos personales.",
      "Necesitas entregar un documento sin datos de salud o de menores.",
    ],
    tips: [
      "Usa la búsqueda de texto para encontrar todas las veces que aparece un dato.",
      "Revisa también encabezados, pies de página y anexos, donde se suelen escapar datos.",
      "Después de censurar, quita los metadatos para que no quede el nombre del autor.",
      "Guarda el original en un lugar seguro: la censura no se puede deshacer en la copia.",
    ],
    faqs: [
      ["¿Funciona en PDF escaneados?", "Sí, tapando zonas con el mouse o el dedo. La búsqueda de texto solo funciona si el PDF tiene texto; para escaneos, pásalo primero por OCR."],
    ],
  },
  "comparar-pdf": {
    about: [
      "Comparar PDF lee el texto de dos versiones de un documento y te muestra las diferencias página por página. Lo que se agregó aparece en verde y lo que se quitó, en rojo, así ves de un vistazo si cambió una cláusula, un valor o una fecha.",
      "Es muy útil antes de firmar: si te mandan la versión final de un contrato, puedes confirmar que solo cambió lo que acordaron. La comparación se hace en tu navegador, sin subir los documentos.",
    ],
    when: [
      "Te enviaron la versión corregida de un contrato y quieres ver qué cambió.",
      "Recibiste dos cotizaciones parecidas y quieres compararlas.",
      "Un profesor o un jefe te devolvió un documento corregido.",
      "Necesitas confirmar que dos copias de un documento son iguales.",
    ],
    tips: [
      "Sube primero la versión original y después la nueva, para que los colores tengan sentido.",
      "Si las páginas cambiaron de lugar, revisa también las páginas vecinas.",
      "Para escaneos, pasa los dos archivos por OCR antes de comparar.",
    ],
    faqs: [
      ["¿Detecta cambios en imágenes o firmas?", "No. Compara el texto del documento. Cambios en imágenes, colores o diseño no se detectan."],
      ["¿Funciona con documentos largos?", "Sí. Compara página por página, así que puedes revisar cada parte por separado."],
    ],
  },

  // ---------- IA ----------
  "resumir-pdf": {
    about: [
      "Resumir con IA lee el texto de tu PDF y te entrega un resumen corto con las ideas principales y una lista de puntos clave, incluyendo fechas, valores y nombres importantes. Sirve para entender rápido de qué trata un documento antes de leerlo completo, o para repasar.",
      "El archivo no se sube. Pliego saca el texto en tu dispositivo y solo ese texto se envía a la inteligencia artificial de Cloudflare, que genera el resumen. Ni el texto ni el resumen se guardan. El resultado lo puedes copiar o descargar en Word.",
    ],
    when: [
      "Tienes una lectura larga para clase y poco tiempo.",
      "Recibiste un contrato o un informe y quieres saber lo esencial.",
      "Necesitas preparar una presentación sobre un documento.",
      "Quieres repasar un tema antes de un examen.",
    ],
    tips: [
      "Funciona con PDF que tienen texto; para escaneos usa primero OCR PDF.",
      "Usa el resumen como guía y lee las partes importantes en el original.",
      "Si necesitas un detalle específico, usa Pregúntale al PDF.",
    ],
    faqs: [
      ["¿El resumen puede tener errores?", "Sí. La IA puede omitir o malinterpretar algo. Verifica en el documento los datos que vayas a usar."],
      ["¿En qué idioma sale el resumen?", "En español, aunque el documento esté en otro idioma."],
    ],
  },
  "traducir-pdf": {
    about: [
      "Traducir PDF saca el texto de tu documento, lo divide en partes y las traduce una por una con inteligencia artificial, conservando el orden de las páginas. Puedes traducir a español, inglés, portugués, francés, italiano o alemán. Al final descargas la traducción en un documento de Word para revisarla y corregirla.",
      "Solo el texto se envía a la IA de Cloudflare, nunca el archivo, y no se guarda. El diseño gráfico del PDF, como columnas, imágenes y colores, no se conserva: obtienes el texto traducido y organizado.",
    ],
    when: [
      "Tienes un artículo o una lectura en inglés y quieres entenderla en español.",
      "Necesitas una versión en inglés de un documento para un trámite en el exterior.",
      "Te llegó un manual o un contrato en otro idioma.",
      "Quieres un borrador de traducción para revisar después.",
    ],
    tips: [
      "Para documentos oficiales que exigen traducción oficial, usa la herramienta solo como borrador.",
      "Revisa nombres propios, cifras y términos técnicos en la traducción.",
      "Si solo necesitas entender una parte, extrae esas páginas antes para que sea más rápido.",
    ],
    faqs: [
      ["¿Sirve como traducción oficial?", "No. Una traducción oficial la hace un traductor certificado. Esta es una traducción automática para entender o revisar."],
      ["¿Hay límite?", "El plan gratis traduce documentos de hasta 20 páginas, sin límite de usos."],
    ],
  },
  "chat-pdf": {
    about: [
      "Pregúntale al PDF te deja conversar con un documento. Subes el archivo, escribes una pregunta como cuál es la fecha límite o cuánto hay que pagar, y la inteligencia artificial responde usando lo que dice el documento. Puedes seguir preguntando todo lo que necesites, o tocar una de las preguntas sugeridas.",
      "El texto se saca en tu dispositivo y solo ese texto, junto con tu pregunta, se envía a la IA de Cloudflare. No se guarda nada. Le pedimos a la IA que responda solo con base en el documento y que diga cuando algo no aparece.",
    ],
    when: [
      "Tienes un pliego de condiciones o una convocatoria y buscas los requisitos.",
      "Quieres saber qué dice un contrato sobre un punto específico.",
      "Necesitas encontrar fechas o valores en un documento largo.",
      "Estudias para un examen y quieres preguntar sobre una lectura.",
    ],
    tips: [
      "Haz preguntas concretas: funcionan mejor que preguntas generales.",
      "Pide que te diga en qué parte del documento está la respuesta, para verificarla.",
      "Para un panorama general, primero usa Resumir con IA.",
    ],
    faqs: [
      ["¿Recuerda mis conversaciones?", "No. Cuando cierras la página, la conversación desaparece."],
      ["¿Funciona con documentos escaneados?", "Primero pásalos por OCR PDF para que tengan texto."],
    ],
  },
};
