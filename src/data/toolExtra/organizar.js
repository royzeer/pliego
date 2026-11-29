// Texto propio de las herramientas para organizar páginas.
export default {
  "unir-pdf": {
    about: [
      "Unir PDF toma los archivos que subes y copia sus páginas, una tras otra, en un documento nuevo. No convierte ni comprime nada en el camino: cada página conserva su texto seleccionable, sus imágenes y su tamaño de hoja original, así que el resultado se ve exactamente igual que los archivos sueltos.",
      "Antes de unir ves la lista de archivos con su nombre y su peso, y la ordenas arrastrando o con las flechas. El primero de la lista será el comienzo del documento. Como todo pasa en tu navegador, puedes unir contratos, extractos o documentos personales sin subirlos a ninguna parte.",
    ],
    when: [
      "Una plataforma solo acepta un archivo y tú tienes varios soportes.",
      "Quieres mandar por correo o WhatsApp un solo PDF en vez de cinco.",
      "Armas un trabajo con portada, contenido y anexos hechos por separado.",
      "Escaneaste un documento en varias tandas y cada tanda quedó en un archivo.",
    ],
    tips: [
      "Nombra los archivos con números antes de subirlos (01, 02, 03) para ordenarlos más rápido.",
      "Si un archivo tiene contraseña, quítala primero con Desbloquear PDF.",
      "Para mover páginas sueltas después de unir, usa Ordenar PDF.",
      "Si el archivo final pesa demasiado, comprímelo al final y no cada parte por separado.",
    ],
    faqs: [
      ["¿Se pierde calidad al unir?", "No. Las páginas se copian tal como están, sin volver a comprimirlas."],
      ["¿Puedo unir fotos con PDF?", "Unir PDF solo recibe PDF. Para mezclar fotos y PDF usa Paquete de documentos o convierte primero las fotos con Imagen a PDF."],
    ],
  },
  "dividir-pdf": {
    about: [
      "Dividir PDF corta un documento en varios archivos más pequeños. En el modo Por rangos tú escribes qué páginas van juntas, por ejemplo 1-3, 4-6 y 7, y cada rango se vuelve un PDF. En el modo Cada página, cada hoja queda como un archivo propio.",
      "Las páginas no se modifican: se copian al archivo nuevo con su calidad original. Cuando salen varios archivos, Pliego los empaca en un ZIP para que descargues todo de una vez, con nombres numerados que dicen qué parte es cada uno.",
    ],
    when: [
      "Escaneaste varios documentos en una sola pasada y cada uno debe ir aparte.",
      "Una plataforma pide cada soporte en un campo distinto.",
      "El PDF es muy pesado para enviarlo completo por correo.",
      "Solo necesitas entregar algunos capítulos de un informe largo.",
    ],
    tips: [
      "Abre el PDF antes y anota en qué página empieza cada documento.",
      "Si solo necesitas un pedazo, Extraer páginas es más rápido que dividir todo.",
      "En el celular, el ZIP se abre desde la app Archivos o el administrador de descargas.",
      "Revisa que los rangos no se crucen; si una página aparece en dos rangos, quedará en los dos archivos.",
    ],
    faqs: [
      ["¿Hay límite de páginas?", "El límite del plan gratis es por peso del archivo, no por número de páginas, y puedes dividir las veces que quieras."],
      ["¿Puedo dividir un PDF con contraseña?", "Primero quítale la contraseña con Desbloquear PDF y luego divídelo."],
    ],
  },
  "eliminar-paginas": {
    about: [
      "Esta herramienta crea una copia de tu PDF sin las páginas que le indiques. Escribes los números separados por comas y usas guion para los rangos, por ejemplo 2, 5-7. Las demás páginas quedan intactas y en el mismo orden.",
      "Es la forma más directa de limpiar un documento antes de enviarlo: hojas en blanco que dejó el escáner, portadas repetidas, términos y condiciones que nadie pidió o anexos que no corresponden al trámite. El archivo original no se toca; descargas una versión nueva.",
    ],
    when: [
      "El escáner dejó hojas en blanco entre las páginas.",
      "Te pidieron un documento sin los anexos o sin la portada.",
      "Un PDF descargado trae páginas de publicidad o instrucciones que no necesitas.",
      "Quieres reducir el peso quitando páginas que sobran.",
    ],
    tips: [
      "Si no sabes los números de página, abre Ordenar PDF: ahí ves miniaturas y quitas con un clic.",
      "El Revisor antes de subir te dice qué páginas parecen estar en blanco.",
      "Guarda el original por si después necesitas alguna de las páginas que quitaste.",
    ],
    faqs: [
      ["¿Puedo quitar varias páginas sueltas a la vez?", "Sí. Escribe todas separadas por comas, por ejemplo 1, 4, 9-12."],
      ["¿Cambia el orden de las páginas que quedan?", "No. Las páginas que quedan conservan su orden original."],
    ],
  },
  "extraer-paginas": {
    about: [
      "Extraer páginas hace lo contrario de eliminar: en vez de decir qué sobra, dices qué quieres conservar. Pliego toma solo esas páginas y arma un PDF nuevo con ellas. Si marcas Una página por archivo, cada página sale en su propio PDF dentro de un ZIP.",
      "Las páginas extraídas conservan su texto, sus imágenes y su tamaño. Es útil cuando de un documento de cincuenta páginas solo necesitas el certificado de la página doce o la tabla de la treinta.",
    ],
    when: [
      "De un extracto anual solo necesitas los últimos tres meses.",
      "Te piden solo la página firmada de un contrato.",
      "Quieres compartir un capítulo de un libro o una sección de un informe.",
      "Necesitas sacar el certificado que viene dentro de un PDF más grande.",
    ],
    tips: [
      "El orden en que escribes las páginas no cambia el resultado: salen en el orden del documento.",
      "Si necesitas otro orden, extrae primero y después usa Ordenar PDF.",
      "Para sacar varias partes distintas en archivos separados, usa Dividir PDF por rangos.",
    ],
    faqs: [
      ["¿Cuál es la diferencia con Dividir PDF?", "Extraer saca solo las páginas que eliges en un archivo. Dividir reparte todo el documento en varias partes."],
      ["¿El archivo original cambia?", "No. Se crea un PDF nuevo y el original queda igual en tu dispositivo."],
      ["¿Sirve en el celular?", "Sí. Funciona en el navegador del celular igual que en el computador."],
    ],
  },
  "ordenar-pdf": {
    about: [
      "Ordenar PDF muestra cada página de tu documento como una miniatura, como si las tuvieras sobre una mesa. Puedes arrastrarlas a otra posición, girarlas de a una y quitar las que no sirven. Lo que ves en pantalla es lo que queda en el archivo al guardar.",
      "Es la herramienta más visual para organizar: no tienes que recordar números de página ni escribir rangos. Funciona bien con escaneos desordenados, documentos que llegaron con hojas al revés o trabajos en los que una sección quedó en el lugar equivocado.",
    ],
    when: [
      "Escaneaste hojas sueltas y quedaron en desorden.",
      "Algunas páginas salieron de cabeza o de lado.",
      "Quieres revisar visualmente un documento y quitar lo que sobra.",
      "Uniste varios PDF y necesitas mover algunas páginas.",
    ],
    tips: [
      "Espera a que carguen todas las miniaturas antes de empezar a mover páginas.",
      "En documentos muy largos, elimina primero lo que sobra para que haya menos páginas que mover.",
      "Arrastrar páginas es más cómodo en el computador, con el mouse. Si estás en el celular y no logras moverlas, usa Eliminar páginas o Extraer páginas con los números.",
    ],
    faqs: [
      ["¿Se pierde calidad al guardar?", "No. Las páginas se copian tal como estaban; solo cambia su orden o su giro."],
      ["¿Puedo deshacer un cambio?", "Mientras no guardes, puedes volver a mover las páginas. Si te equivocaste mucho, sube el archivo de nuevo."],
    ],
  },
  "intercalar-pdf": {
    about: [
      "Muchas impresoras con escáner solo leen una cara de la hoja. Lo normal es escanear todas las caras, voltear el paquete y escanear los reversos. El resultado son dos PDF: uno con las páginas 1, 3, 5 y otro con 2, 4, 6. Esta herramienta los combina alternando una página de cada archivo.",
      "Como al voltear el paquete los reversos suelen quedar en orden inverso, la opción de orden inverso viene marcada. Si escaneaste los reversos en el mismo orden que las caras, solo la desmarcas. El documento final queda con las páginas en su orden natural.",
    ],
    when: [
      "Tu escáner no escanea por las dos caras a la vez.",
      "Escaneaste un contrato o un libro por caras y luego por reversos.",
      "Recibiste dos archivos separados de alguien que escaneó así.",
      "Fotocopiaste un documento a doble cara y lo quieres digital en orden.",
    ],
    tips: [
      "Antes de intercalar, confirma que los dos PDF tengan la misma cantidad de páginas.",
      "Si el resultado sale cruzado, prueba de nuevo cambiando la opción de orden inverso.",
      "Si quedan reversos en blanco, quítalos después con Eliminar páginas.",
    ],
    faqs: [
      ["¿Qué pasa si un archivo tiene más páginas que el otro?", "Las páginas que sobran se agregan al final, así no se pierde ninguna."],
      ["¿Se pierde calidad?", "No. Las páginas se copian tal como vienen del escáner."],
    ],
  },
  "varias-por-hoja": {
    about: [
      "Esta herramienta reduce varias páginas y las acomoda en una sola hoja: dos páginas lado a lado o cuatro en cuadrícula. El resultado es un PDF nuevo listo para imprimir, que usa la mitad o la cuarta parte del papel.",
      "Es muy práctico para estudiantes y oficinas: diapositivas de clase, lecturas, guías de estudio o borradores que necesitas en papel pero que no requieren letra grande. Eliges el tamaño de hoja y Pliego organiza las páginas en orden de lectura.",
    ],
    when: [
      "Vas a imprimir las diapositivas de una clase.",
      "Quieres imprimir una lectura larga gastando menos papel y tinta.",
      "Necesitas un borrador en papel para corregir a mano.",
      "Quieres llevar un resumen compacto de un documento.",
    ],
    tips: [
      "Dos por hoja funciona bien con texto normal; cuatro por hoja es mejor para diapositivas con letra grande.",
      "Imprime una hoja de prueba para confirmar que la letra se lee bien.",
      "Combínalo con la impresión a doble cara de tu impresora y ahorrarás todavía más papel.",
    ],
    faqs: [
      ["¿Las páginas pierden calidad?", "No. Solo se reducen de tamaño; el contenido se conserva tal como es."],
      ["¿Puedo elegir el tamaño de hoja?", "Sí. Puedes elegir el tamaño de hoja de salida antes de crear el PDF."],
    ],
  },
  "escanear-pdf": {
    about: [
      "En el celular, Escanear a PDF abre la cámara para que tomes una foto por cada hoja. En el computador puedes elegir fotos que ya tengas. Al final ordenas las imágenes y Pliego las convierte en un PDF de varias páginas, listo para enviar.",
      "Las fotos se procesan en tu propio teléfono, sin subirlas a internet. Es la salida rápida cuando no hay un escáner cerca y alguien te pide un documento firmado, un recibo o una constancia en PDF.",
    ],
    when: [
      "Te piden un documento en PDF y no tienes escáner.",
      "Firmaste algo en papel y lo necesitas digital ya.",
      "Quieres guardar recibos, facturas o constancias en el celular.",
      "Necesitas enviar apuntes o tareas hechas a mano.",
    ],
    tips: [
      "Busca buena luz natural y evita que tu sombra quede sobre la hoja.",
      "Pon la hoja sobre una superficie de otro color para que se vean los bordes.",
      "Toma la foto desde arriba, con el celular paralelo a la hoja, para que no salga torcida.",
      "Si el PDF queda pesado, pásalo después por Comprimir PDF.",
    ],
    faqs: [
      ["¿El texto del escaneo se puede copiar?", "No directamente, porque cada página es una foto. Si necesitas copiar o buscar texto, pásalo después por OCR PDF."],
      ["¿Necesito instalar una app?", "No. Funciona en el navegador del celular. Si quieres, puedes instalar Pliego como app desde la página Instalar."],
    ],
  },
};
