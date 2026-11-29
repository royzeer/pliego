// Guías generales sobre PDF (no son la guía principal de una herramienta: van en EXTRA_GUIDES).
export default [
  {
    slug: "como-comprimir-un-pdf-sin-perder-calidad",
    tool: "comprimir-pdf",
    extra: true,
    title: "Cómo comprimir un PDF sin perder calidad",
    description: "Por qué pesa tanto un PDF, qué se pierde al comprimirlo y cómo elegir el nivel correcto para que se siga leyendo bien. Guía práctica con ejemplos.",
    intro: [
      "Comprimir un PDF parece simple: subes el archivo y descargas uno más liviano. Pero si alguna vez recibiste un documento comprimido en el que no se leían las firmas o los números pequeños, sabes que no siempre sale bien. La clave está en entender qué hace pesado a un PDF y qué se sacrifica al reducirlo.",
      "En esta guía te explicamos, sin tecnicismos, cómo reducir el peso de un PDF manteniendo una calidad que sirva para lo que lo necesitas: enviarlo por correo, subirlo a una plataforma o guardarlo en el celular.",
    ],
    when: [
      "El PDF supera el límite de tamaño de un correo o de una plataforma.",
      "Escaneaste documentos y cada página pesa varios megas.",
      "Quieres compartir un documento por WhatsApp sin que tarde en descargar.",
      "Necesitas liberar espacio en tu celular o en la nube.",
    ],
    steps: [
      "Abre el PDF original y fíjate qué tiene: si es texto escrito en computador o páginas escaneadas y fotos.",
      "Abre Comprimir PDF en Pliego y sube el archivo.",
      "Elige Equilibrado como primer intento.",
      "Descarga el resultado y ábrelo. Haz zoom en la letra más pequeña, en las firmas y en los sellos.",
      "Si se ve bien y todavía pesa mucho, repite desde el original con Menor peso. Si se ve borroso, prueba con Mejor calidad.",
    ],
    sections: [
      {
        h: "Qué hace que un PDF pese tanto",
        p: [
          "Un PDF puede guardar dos tipos de contenido. El primero es texto real, como el de un documento que exportaste desde Word: ocupa muy poco espacio, porque el archivo solo guarda las letras y la fuente. El segundo son imágenes: fotos, logos y, sobre todo, páginas escaneadas. Una página escaneada es una foto de la hoja completa, y si se escaneó en alta resolución puede pesar uno o dos megas por sí sola.",
          "Por eso un contrato de 30 páginas exportado desde Word puede pesar 300 KB, mientras que el mismo contrato impreso, firmado y escaneado puede pesar 30 MB. Cuando un PDF pesa demasiado, casi siempre la causa son las imágenes.",
        ],
      },
      {
        h: "Qué significa perder calidad",
        p: [
          "Comprimir un PDF con imágenes consiste en reducir dos cosas: la resolución, es decir, cuántos puntos tiene cada imagen, y la compresión de cada imagen, que elimina detalles que el ojo casi no nota. Si se reduce demasiado, aparecen los problemas: letras con bordes borrosos, firmas que se ven como manchas y números pequeños que se confunden.",
          "Comprimir sin perder calidad, en la práctica, significa reducir el peso hasta el punto en que el documento sigue viéndose bien para su uso. Un documento que se va a leer en pantalla no necesita la misma resolución que uno que se va a imprimir en gran tamaño.",
        ],
      },
      {
        h: "Cómo elegir el nivel de compresión",
        list: [
          "Mejor calidad: para documentos con letra pequeña, planos, tablas densas o que se van a imprimir.",
          "Equilibrado: para la mayoría de trámites, hojas de vida, certificados y documentos para leer en pantalla.",
          "Menor peso: cuando el límite de tamaño es estricto y el documento tiene letra grande y clara.",
          "Comprimir a peso exacto: cuando la plataforma te da un límite en MB y quieres la mejor calidad posible dentro de ese límite.",
        ],
      },
      {
        h: "Lo que debes saber antes de comprimir con Pliego",
        p: [
          "Para lograr reducciones grandes, Pliego vuelve a dibujar cada página y la guarda como una imagen optimizada. El resultado se ve igual al original, pero el texto deja de ser seleccionable. Si necesitas copiar texto del documento después, guarda también el original. Si el archivo ya estaba bien optimizado y no se puede reducir, Pliego te devuelve el original en lugar de entregarte uno más pesado.",
          "Todo el proceso se hace en tu navegador. Tu archivo no se sube a ningún servidor, algo importante cuando comprimes documentos con datos personales.",
        ],
      },
    ],
    tips: [
      "Comprime siempre desde el archivo original. Comprimir un archivo ya comprimido acumula pérdida de nitidez.",
      "Si vas a unir varios documentos, únelos primero y comprime al final.",
      "Al escanear, una resolución de 150 a 200 puntos por pulgada suele ser suficiente para trámites y genera archivos más livianos desde el principio.",
      "Revisa siempre el resultado antes de enviarlo, sobre todo firmas, sellos y números de cédula.",
    ],
    faqs: [
      ["¿Se puede comprimir un PDF sin que pierda nada?", "Un PDF de solo texto ya es liviano y casi no se puede reducir. Cuando el peso viene de imágenes, siempre se pierde algo de detalle; el objetivo es que esa pérdida no se note para el uso que le vas a dar."],
      ["¿Por qué mi PDF comprimido no deja copiar el texto?", "Porque Pliego guarda cada página como imagen optimizada para reducir el peso. Si necesitas el texto, usa el original o pasa el comprimido por OCR PDF."],
      ["¿Cuánto debe pesar un PDF para enviarlo por correo?", "La mayoría de servicios de correo aceptan adjuntos de unos 20 a 25 MB, pero un archivo de menos de 5 MB llega más rápido y no llena el buzón de quien lo recibe."],
    ],
  },
  {
    slug: "diferencia-entre-pdf-y-word",
    tool: "pdf-a-word",
    extra: true,
    title: "Diferencia entre PDF y Word: cuándo usar cada uno",
    description: "PDF y Word sirven para cosas distintas. Te explicamos en qué se diferencian, cuándo conviene cada formato y cómo pasar de uno a otro sin perder tu trabajo.",
    intro: [
      "Casi todos los días alguien pregunta lo mismo: me piden el documento en PDF, pero lo tengo en Word, ¿da igual? La respuesta corta es no. Word y PDF pueden mostrar el mismo contenido, pero están pensados para momentos diferentes de la vida de un documento.",
      "Entender la diferencia te ayuda a enviar el formato correcto en cada trámite, a evitar que tu hoja de vida se vea desordenada en el computador de otra persona y a saber cuándo conviene convertir.",
    ],
    when: [
      "No sabes si enviar tu hoja de vida en Word o en PDF.",
      "Te mandaron un PDF y necesitas cambiarle algo.",
      "Una plataforma solo acepta un formato y tienes el otro.",
      "Quieres que tu documento se vea igual en cualquier dispositivo.",
    ],
    steps: [
      "Pregúntate si el documento todavía se va a modificar o si ya está terminado.",
      "Si está en construcción o alguien más lo va a editar, trabájalo en Word.",
      "Si ya está listo para enviar, imprimir o radicar, conviértelo a PDF.",
      "Si recibiste un PDF que debes modificar, conviértelo a Word en modo Editable, haz los cambios y vuelve a guardarlo como PDF.",
    ],
    sections: [
      {
        h: "Word es para escribir y editar",
        p: [
          "Un archivo de Word, con extensión .docx, es un documento vivo. Guarda el texto, los estilos de títulos, las tablas, los comentarios y el control de cambios, y está pensado para que lo sigas modificando. El problema es que su apariencia depende del programa y del equipo que lo abre: si la otra persona no tiene la misma fuente o usa otra versión de Word, o lo abre en Google Docs o en el celular, los saltos de página, las tablas y las imágenes pueden moverse.",
          "Por eso Word es ideal mientras escribes, mientras otras personas revisan y comentan, o cuando te piden expresamente un documento editable, como un formato que la entidad va a completar.",
        ],
      },
      {
        h: "PDF es para entregar y conservar",
        p: [
          "PDF significa formato de documento portátil. Fue creado para que un documento se vea exactamente igual en cualquier equipo, sistema o impresora. Al guardar como PDF, la ubicación de cada letra, imagen y tabla queda fija, y las fuentes viajan dentro del archivo.",
          "Por eso las entidades, las empresas y las plataformas suelen pedir PDF: lo que tú envías es lo mismo que ellas ven, y es más difícil que alguien modifique el contenido por error. Un PDF también es la mejor opción para imprimir, para firmar y para archivar.",
        ],
      },
      {
        h: "Comparación rápida",
        list: [
          "Edición: Word es fácil de editar; PDF está pensado para no cambiarse.",
          "Apariencia: Word puede verse distinto según el equipo; PDF se ve igual en todos lados.",
          "Trámites: la mayoría de plataformas piden PDF.",
          "Colaboración: Word permite comentarios y control de cambios con más facilidad.",
          "Peso: depende del contenido; un PDF con escaneos puede pesar mucho más que un Word con texto.",
        ],
      },
      {
        h: "Cómo pasar de un formato a otro",
        p: [
          "De Word a PDF, lo más directo es usar Guardar como PDF en Word o Google Docs. Si estás en el celular o no tienes Office, Word a PDF de Pliego convierte el .docx en tu navegador. De PDF a Word, Pliego ofrece dos modos: Editable, que reconstruye el texto con sus títulos y párrafos para que lo puedas modificar, e Igual al original, que pone cada página como imagen dentro de un Word cuando solo necesitas el formato.",
          "Ten en cuenta que pasar de PDF a Word nunca es perfecto: el PDF guarda posiciones, no la estructura del documento, así que conviene revisar saltos de línea, tablas e imágenes después de convertir.",
        ],
      },
    ],
    tips: [
      "Envía la hoja de vida en PDF, salvo que la empresa pida otro formato.",
      "Guarda siempre el Word original de tus documentos: es tu versión editable.",
      "Nombra los archivos con claridad, por ejemplo Apellido_Nombre_HojaDeVida.pdf.",
      "Si un PDF escaneado debe pasar a Word, primero aplícale OCR para que tenga texto.",
    ],
    faqs: [
      ["¿Qué formato pide una hoja de vida?", "La mayoría de empresas y plataformas de empleo prefieren PDF, porque se ve igual en cualquier equipo. Usa Word solo si te lo piden."],
      ["¿Un PDF se puede editar?", "Se puede, pero no es tan cómodo como Word. Puedes agregar texto encima con Editar PDF o convertirlo a Word para cambios más grandes."],
      ["¿Pierdo calidad al convertir de Word a PDF?", "No en el texto. Revisa solo que las tablas y las imágenes hayan quedado en su lugar."],
    ],
  },
  {
    slug: "como-proteger-un-pdf-con-contrasena-y-compartirlo-seguro",
    tool: "proteger-pdf",
    extra: true,
    title: "Cómo proteger un PDF con contraseña y compartirlo de forma segura",
    description: "Qué hace realmente la contraseña de un PDF, cómo elegir una clave fuerte, cómo enviarla sin arriesgar el documento y cuándo no conviene proteger un archivo.",
    intro: [
      "Ponerle contraseña a un PDF es una de las formas más sencillas de proteger documentos con datos personales, como extractos bancarios, contratos, historias clínicas o copias de la cédula. Pero una contraseña solo protege si se usa bien: una clave débil o enviada en el mismo correo que el archivo deja el documento casi igual de expuesto.",
      "En esta guía te explicamos qué hace la protección de un PDF, cómo crear una contraseña que sirva y cómo compartirla de manera segura.",
    ],
    when: [
      "Vas a enviar por correo documentos con datos financieros o de salud.",
      "Guardas copias de tus documentos en la nube o en una memoria USB.",
      "Compartes información confidencial de tu trabajo.",
      "Quieres que solo una persona específica pueda abrir un archivo.",
    ],
    steps: [
      "Abre Proteger PDF en Pliego y sube el documento.",
      "Escribe una contraseña fuerte, de al menos 8 caracteres, con letras y números.",
      "Haz clic en Proteger PDF y descarga el archivo protegido.",
      "Ábrelo para confirmar que pide la contraseña.",
      "Envía el archivo por un canal y la contraseña por otro diferente.",
    ],
    sections: [
      {
        h: "Qué hace la contraseña de un PDF",
        p: [
          "Cuando proteges un PDF con Pliego, el contenido del archivo se cifra con AES-256. Cifrar significa que el contenido se revuelve con una fórmula matemática que solo se puede deshacer con la contraseña correcta. Sin ella, ningún programa puede mostrar las páginas: el documento no se abre.",
          "Además, Pliego bloquea copiar y editar el contenido. El cifrado se hace en tu navegador, así que ni el archivo ni la contraseña salen de tu dispositivo. La otra cara de esto es que nadie puede recuperar la contraseña si la olvidas, ni siquiera Pliego.",
        ],
      },
      {
        h: "Cómo elegir una contraseña que sirva",
        p: ["La fuerza del cifrado no sirve de mucho si la contraseña es fácil de adivinar. Evita estas claves comunes:"],
        list: [
          "Tu número de cédula, tu fecha de nacimiento o tu número de celular.",
          "Secuencias como 1234, 0000 o abcd.",
          "El nombre de la persona que va a recibir el documento.",
          "La misma contraseña que usas en tu correo o en tu banco.",
        ],
      },
      {
        h: "Una forma fácil de crear claves fuertes",
        p: [
          "Une tres o cuatro palabras que no tengan relación entre sí y agrega un número, por ejemplo mango-puente-azul-47. Es fácil de dictar por teléfono, fácil de escribir y difícil de adivinar. Si vas a proteger muchos documentos, un administrador de contraseñas te ayuda a guardarlas.",
        ],
      },
      {
        h: "Cómo compartir la contraseña",
        p: [
          "El error más común es enviar el PDF y su contraseña en el mismo correo o en el mismo chat. Si alguien accede a ese mensaje, tiene las dos cosas. Lo correcto es separar los canales: el archivo por correo y la contraseña por llamada, o el archivo por WhatsApp y la clave por un mensaje de texto. Así, aunque el archivo termine en manos equivocadas, no se puede abrir.",
        ],
      },
      {
        h: "Cuándo no conviene proteger un PDF",
        p: [
          "Muchas plataformas de empleo, universidades y entidades rechazan archivos con contraseña, porque sus sistemas no pueden revisarlos. Para esos trámites sube la versión sin proteger. Si el banco te envió un extracto protegido y debes subirlo a una plataforma, usa Desbloquear PDF con la clave que te indicó el banco.",
        ],
      },
    ],
    tips: [
      "Guarda una copia sin contraseña en un lugar seguro, por si pierdes la clave.",
      "Si además quieres dejar claro para qué es la copia, ponle una marca de agua antes de protegerla.",
      "Antes de proteger, quita los metadatos si no quieres que el archivo revele el autor.",
    ],
    faqs: [
      ["¿Pliego puede recuperar una contraseña olvidada?", "No. El cifrado se hace en tu dispositivo y la contraseña nunca llega a Pliego. Por eso es importante guardarla bien."],
      ["¿Qué diferencia hay entre proteger y poner marca de agua?", "La contraseña impide abrir el archivo sin la clave. La marca de agua no impide abrirlo, pero deja escrito para qué es la copia."],
      ["¿Todos los programas abren un PDF con AES-256?", "Casi todos los lectores actuales sí, incluidos los navegadores y Adobe Acrobat Reader. Algunos programas muy antiguos pueden no hacerlo."],
    ],
  },
  {
    slug: "como-unir-varios-pdf-en-uno-sin-errores",
    tool: "unir-pdf",
    extra: true,
    title: "Cómo unir varios PDF en uno sin errores: orden, peso y revisión",
    description: "Los errores más comunes al unir PDF y cómo evitarlos: archivos en desorden, páginas giradas, contraseñas, archivos pesados y documentos que la plataforma rechaza.",
    intro: [
      "Unir PDF es fácil: subes los archivos, los ordenas y descargas uno solo. Lo difícil viene después, cuando abres el resultado y ves que la cédula quedó al final, que una página salió de lado o que el archivo pesa tanto que la plataforma no lo acepta.",
      "Esta guía va un paso más allá del cómo unir. Te mostramos cómo preparar los archivos antes, cómo revisar el resultado y cómo resolver los problemas más comunes, para que el PDF final quede listo a la primera.",
    ],
    when: [
      "Vas a enviar una postulación con varios soportes en un solo archivo.",
      "Una plataforma pide todos los documentos en un PDF.",
      "Tienes un trabajo hecho por partes en distintos programas.",
      "Quieres organizar en un archivo los documentos de un trámite.",
    ],
    steps: [
      "Reúne todos los documentos en una misma carpeta y conviértelos a PDF los que estén en otro formato.",
      "Renómbralos con un número al inicio según el orden que deben tener: 01_HojaDeVida, 02_Cedula, 03_Diploma.",
      "Abre Unir PDF y sube todos los archivos.",
      "Confirma el orden en la lista; arrastra o usa las flechas si hace falta.",
      "Haz clic en Unir PDF, descarga el resultado y revísalo con el Revisor antes de subir.",
    ],
    sections: [
      {
        h: "Antes de unir: prepara los archivos",
        p: [
          "La mayoría de problemas de un PDF unido vienen de los archivos sueltos. Si un archivo tiene contraseña, la unión falla. Si una página está de lado en el archivo original, seguirá de lado en el resultado. Si un escaneo pesa 15 MB, el archivo final pesará por lo menos eso.",
          "Por eso conviene revisar cada archivo antes. Las fotos se convierten con Imagen a PDF, las contraseñas se quitan con Desbloquear PDF y las páginas giradas se corrigen con Rotar PDF. Si tienes fotos y PDF mezclados, Paquete de documentos acepta los dos tipos y los organiza por secciones.",
        ],
      },
      {
        h: "Los errores más comunes y cómo evitarlos",
        list: [
          "Archivos en desorden: numera los nombres antes de subirlos y revisa la lista antes de unir.",
          "Páginas en blanco: el escáner a veces agrega reversos vacíos; quítalos con Eliminar páginas.",
          "Páginas giradas: corrígelas en el archivo suelto o, después de unir, con Ordenar PDF.",
          "Archivo final muy pesado: une primero y comprime al final con Comprimir a peso exacto.",
          "Tamaños de hoja mezclados: no impiden la unión, pero algunas plataformas los marcan como error; revisa con el Revisor.",
        ],
      },
      {
        h: "Por qué no se pierde calidad al unir",
        p: [
          "Unir PDF en Pliego copia las páginas tal como están, sin convertirlas ni comprimirlas. El texto sigue siendo seleccionable y las imágenes conservan su resolución. Por eso el peso del archivo final es parecido a la suma de los archivos sueltos. Si necesitas reducirlo, ese es un paso aparte que conviene hacer una sola vez al final.",
        ],
      },
      {
        h: "Revisa antes de subir",
        p: [
          "Abre el PDF unido y pasa por todas las páginas. Confirma que estén todos los documentos, en el orden que pide la convocatoria, y que ninguno esté cortado. Después pásalo por el Revisor antes de subir: te dice si pesa más de lo permitido, si hay páginas giradas o en blanco y si mezcla tamaños de hoja. Corregir eso antes te evita un rechazo.",
        ],
      },
    ],
    tips: [
      "Si la convocatoria indica un orden de documentos, síguelo al pie de la letra.",
      "Ponle al archivo final un nombre claro, sin tildes ni espacios.",
      "Guarda los archivos sueltos: si debes cambiar un documento, es más fácil volver a unir.",
      "Para un escaneo de caras y reversos separados, usa Intercalar páginas en vez de unir.",
    ],
    faqs: [
      ["¿Cuántos archivos puedo unir a la vez?", "Hasta 20 archivos por tarea en el plan gratis y hasta 100 en Pliego Pro, las veces que quieras."],
      ["¿Puedo unir PDF desde el celular?", "Sí. Pliego funciona en el navegador del celular; eliges los archivos desde tu administrador de archivos o la app Archivos."],
      ["¿Qué hago si un archivo no se deja unir?", "Revisa si tiene contraseña o si está dañado. Quita la contraseña con Desbloquear PDF o intenta recuperarlo con Reparar PDF."],
    ],
  },
  {
    slug: "que-es-un-pdf-y-por-que-se-usa-tanto",
    tool: "convertidor",
    extra: true,
    title: "Qué es un PDF y por qué lo piden en todos los trámites",
    description: "Qué significa PDF, cómo funciona, qué tipos de PDF existen y por qué entidades, empresas y universidades piden los documentos en este formato.",
    intro: [
      "El PDF está en todas partes: en la factura de servicios, en el certificado de la EPS, en la hoja de vida, en el extracto del banco y en el trabajo que entregas en la universidad. Lo usamos todos los días, pero pocas veces nos preguntamos qué es exactamente y por qué casi todos los trámites lo exigen.",
      "Conocer cómo funciona un PDF te ayuda a resolver problemas comunes: por qué un archivo pesa tanto, por qué no deja copiar el texto, por qué una plataforma lo rechaza o por qué se ve distinto a como lo hiciste.",
    ],
    when: [
      "Quieres entender por qué te piden los documentos en PDF.",
      "Tienes un PDF que no deja copiar el texto y no sabes por qué.",
      "Necesitas elegir entre PDF y otro formato para enviar un documento.",
      "Te pidieron un PDF/A y no sabes qué es.",
    ],
    steps: [
      "Abre el PDF en tu lector y trata de seleccionar una palabra con el mouse o el dedo.",
      "Si se puede seleccionar, es un PDF con texto; si no, probablemente es un escaneo o una imagen.",
      "Revisa su peso en las propiedades del archivo.",
      "Según lo que necesites, usa la herramienta de Pliego adecuada: comprimir, convertir, aplicar OCR o proteger.",
    ],
    sections: [
      {
        h: "Qué significa PDF",
        p: [
          "PDF son las siglas en inglés de Portable Document Format, formato de documento portátil. Lo creó la empresa Adobe a comienzos de los años noventa con una idea simple: que un documento se viera igual en cualquier computador, sin importar el programa con el que se hizo. Con el tiempo se volvió un estándar abierto, la norma internacional ISO 32000, y hoy lo puede crear y abrir cualquier programa.",
        ],
      },
      {
        h: "Cómo funciona por dentro",
        p: [
          "Un documento de Word guarda texto y reglas de diseño, y cada programa decide cómo dibujarlo. Un PDF, en cambio, guarda la posición exacta de cada letra, línea e imagen en la página, e incluye las fuentes necesarias. Por eso se ve igual en un celular, en un computador o impreso. Esa misma característica hace que editar un PDF sea más difícil: el archivo sabe dónde está cada cosa, pero no qué es un párrafo o una tabla.",
        ],
      },
      {
        h: "Los tipos de PDF que te vas a encontrar",
        list: [
          "PDF con texto: el que sale de Word, de un sistema o de una página web. Pesa poco y permite copiar y buscar.",
          "PDF escaneado: cada página es una foto. Pesa más y no permite copiar el texto hasta que le aplicas OCR.",
          "PDF con formulario: tiene campos para llenar, como cuadros de texto y casillas.",
          "PDF protegido: tiene contraseña para abrirlo o restricciones para copiar e imprimir.",
          "PDF/A: una versión pensada para archivar documentos a largo plazo, que piden juzgados y repositorios.",
        ],
      },
      {
        h: "Por qué lo piden en los trámites",
        p: [
          "Las entidades y empresas reciben miles de documentos. Si cada persona enviara un formato distinto, algunos no se podrían abrir y otros se verían desordenados. El PDF resuelve eso: se abre en cualquier equipo, se ve como lo envió la persona, es difícil de modificar por accidente, se puede firmar y se imprime igual en cualquier impresora.",
          "Además, las plataformas suelen poner límites de peso, como 1 o 2 MB, para no llenar sus servidores. Por eso es tan común tener que comprimir un PDF antes de subirlo.",
        ],
      },
    ],
    tips: [
      "Guarda tus documentos importantes en PDF y conserva el archivo original editable.",
      "Si un PDF escaneado pesa mucho, comprímelo antes de enviarlo.",
      "Para pasar un PDF a otro formato, usa el convertidor universal o la herramienta específica.",
      "Antes de subir un PDF a una plataforma, revísalo con el Revisor de Pliego.",
    ],
    faqs: [
      ["¿Necesito un programa especial para abrir un PDF?", "No. Todos los navegadores, celulares y computadores actuales abren PDF sin instalar nada."],
      ["¿Un PDF puede tener virus?", "Un PDF puede contener elementos maliciosos, como cualquier archivo. Abre solo PDF de remitentes que conoces y mantén actualizado tu navegador o lector."],
      ["¿Qué es mejor para imprimir, PDF o Word?", "PDF, porque se imprime exactamente como se ve en pantalla, sin que se muevan márgenes ni saltos de página."],
    ],
  },
  {
    slug: "pdf-escaneado-o-con-texto-como-saberlo",
    tool: "ocr-pdf",
    extra: true,
    title: "PDF escaneado o PDF con texto: cómo saber cuál tienes y por qué importa",
    description: "Aprende a reconocer si un PDF tiene texto o es una imagen escaneada, por qué eso cambia lo que puedes hacer con él y cómo convertir un escaneo en un PDF buscable.",
    intro: [
      "Dos PDF pueden verse idénticos en la pantalla y comportarse de forma completamente distinta. En uno puedes buscar una palabra, copiar un párrafo o convertirlo a Word sin problema. En el otro no pasa nada al intentar seleccionar el texto, la búsqueda no encuentra nada y al convertirlo a Word sale vacío.",
      "La diferencia es si el PDF tiene texto real o si es una imagen escaneada. Saber cuál tienes te ahorra tiempo y te dice qué herramienta usar.",
    ],
    when: [
      "No puedes copiar el texto de un PDF.",
      "La búsqueda dentro del PDF no encuentra palabras que sí ves.",
      "Convertiste un PDF a Word o a Excel y salió vacío o con imágenes.",
      "Quieres que tus escaneos se puedan buscar en el futuro.",
    ],
    steps: [
      "Abre el PDF en tu navegador o lector de PDF.",
      "Intenta seleccionar una palabra. Si se resalta, el PDF tiene texto.",
      "Usa la búsqueda del lector con una palabra que veas en la página. Si la encuentra, tiene texto.",
      "Si no puedes seleccionar ni buscar, es un escaneo: pásalo por OCR PDF en Pliego.",
      "Después del OCR, repite la prueba: ya deberías poder buscar y copiar.",
    ],
    sections: [
      {
        h: "Qué es un PDF con texto",
        p: [
          "Es el PDF que se crea directamente desde un programa: Word, Excel, un sistema de facturación o el botón de imprimir como PDF del navegador. El archivo guarda cada letra como texto, junto con su fuente y su posición. Por eso pesa poco, se puede buscar, copiar y convertir a otros formatos con buenos resultados.",
        ],
      },
      {
        h: "Qué es un PDF escaneado",
        p: [
          "Es el PDF que sale de un escáner o de fotos tomadas con el celular. Cada página es una imagen de la hoja. Aunque tú veas letras, para el computador es una foto, igual que una foto de un paisaje. Por eso no se puede seleccionar el texto, la búsqueda no funciona y las herramientas que trabajan con texto, como PDF a Word en modo Editable o PDF a Excel, no tienen nada que leer.",
          "Hay un caso intermedio: algunos escáneres modernos aplican OCR automáticamente y guardan un PDF escaneado que sí tiene texto. Por eso la prueba de seleccionar una palabra es la forma más confiable de saberlo.",
        ],
      },
      {
        h: "Qué hace el OCR",
        p: [
          "OCR es el reconocimiento óptico de caracteres. Una herramienta de OCR mira la imagen, reconoce las formas de las letras y escribe el texto que encontró. En OCR PDF de Pliego, ese texto se agrega como una capa invisible encima de la imagen, así el documento se ve igual que antes pero ahora puedes buscarlo y copiarlo. También puedes pedir solo el texto en un archivo .txt.",
        ],
      },
      {
        h: "Qué herramientas necesitan texto",
        list: [
          "PDF a Word en modo Editable, PDF a Excel y PDF a Markdown.",
          "Extraer texto.",
          "Comparar PDF.",
          "Resumir, Traducir y Pregúntale al PDF.",
          "La búsqueda de texto en Censurar PDF.",
        ],
      },
    ],
    tips: [
      "Para buenos resultados de OCR, escanea derecho, con buena luz y a 300 puntos por pulgada.",
      "Elige el idioma correcto del documento antes de aplicar OCR.",
      "Revisa siempre los números importantes después del OCR, como cédulas y valores.",
      "Si vas a guardar escaneos por años, aplícales OCR: te permitirá buscarlos después.",
    ],
    faqs: [
      ["¿El OCR cambia cómo se ve mi documento?", "No. El texto reconocido queda invisible detrás de la imagen; la página se ve igual."],
      ["¿El OCR funciona con letra a mano?", "Funciona mal con letra manuscrita. Está pensado para texto impreso."],
      ["¿Mi escaneo se sube a internet para hacer OCR?", "No. En Pliego el OCR se hace en tu navegador. La primera vez se descargan los datos del idioma, pero tu archivo no sale de tu dispositivo."],
    ],
  },
  {
    slug: "como-enviar-documentos-personales-de-forma-segura",
    tool: "censurar-pdf",
    extra: true,
    title: "Cómo enviar copias de tus documentos personales de forma segura",
    description: "Pasos sencillos para enviar tu cédula, extractos o certificados sin exponer más datos de los necesarios: marca de agua, censura, metadatos y contraseña.",
    intro: [
      "Arrendar un apartamento, pedir un crédito, entrar a un trabajo o hacer un trámite en una EPS casi siempre implica enviar copias de documentos personales: la cédula, extractos bancarios, certificados laborales o recibos. Esas copias quedan en correos, chats y computadores de personas que no conoces, y pueden terminar usadas para algo que no autorizaste.",
      "No se trata de dejar de enviarlas, sino de enviarlas con algunos cuidados que toman pocos minutos y reducen mucho el riesgo.",
    ],
    when: [
      "Vas a enviar copia de tu cédula a una inmobiliaria o a una empresa.",
      "Te piden extractos bancarios para un estudio de crédito.",
      "Compartes un documento que tiene datos de otras personas.",
      "Vas a publicar un documento en un grupo o en internet.",
    ],
    steps: [
      "Envía solo lo que te piden: si piden un extracto, no envíes el de todo el año.",
      "Tapa los datos que no son necesarios con Censurar PDF.",
      "Ponle una marca de agua que diga para qué es la copia.",
      "Quita los metadatos del archivo.",
      "Si el documento es muy sensible, protégelo con contraseña y envía la clave por otro canal.",
    ],
    sections: [
      {
        h: "1. Envía solo lo necesario",
        p: [
          "El primer cuidado es el más simple: no envíes más de lo que te piden. Si una inmobiliaria pide los últimos tres extractos, extrae solo esas páginas del PDF anual con Extraer páginas. Si piden la cédula, no envíes también el pasaporte. Cada documento de más es un dato expuesto sin necesidad.",
        ],
      },
      {
        h: "2. Tapa lo que no hace falta",
        p: [
          "Muchos documentos traen datos que quien los recibe no necesita: el número completo de una cuenta, movimientos que no tienen que ver con el trámite, firmas, direcciones o datos de familiares. Con Censurar PDF puedes taparlos de verdad. A diferencia de dibujar un recuadro negro en un editor, la censura de Pliego borra lo que hay debajo, así nadie puede copiar ni recuperar el texto tapado.",
        ],
      },
      {
        h: "3. Deja claro para qué es la copia",
        p: [
          "Una marca de agua como SOLO PARA ESTUDIO DE ARRENDAMIENTO, NOVIEMBRE 2026 hace evidente para qué entregaste el documento. Si alguien intentara usar esa copia para abrir una cuenta o hacer un trámite a tu nombre, la marca lo delataría. En Pliego eliges el texto, el tamaño y la transparencia para que se lea sin tapar los datos.",
        ],
      },
      {
        h: "4. Limpia los datos ocultos",
        p: [
          "Los PDF guardan información que no se ve en las páginas: el nombre del autor, el programa con el que se hicieron y las fechas. Quitar metadatos borra esos campos antes de enviar el archivo. Es especialmente útil si preparaste el documento en un computador compartido o del trabajo.",
        ],
      },
      {
        h: "5. Protege lo más sensible",
        p: [
          "Para documentos con información financiera o de salud, ponle contraseña con Proteger PDF. Envía el archivo por un canal, por ejemplo correo, y la contraseña por otro, como una llamada. Ten en cuenta que muchas plataformas no aceptan archivos con contraseña; en ese caso, sube la versión sin proteger pero con marca de agua.",
        ],
      },
      {
        h: "Por qué importa dónde procesas tus documentos",
        p: [
          "Muchas páginas de herramientas PDF suben tus archivos a sus servidores para procesarlos. En Pliego, estas herramientas trabajan dentro de tu navegador: la cédula o el extracto nunca salen de tu dispositivo mientras los preparas.",
        ],
      },
    ],
    tips: [
      "Borra de tu celular las fotos de documentos que ya no necesitas.",
      "Pregunta a quien recibe tus documentos cómo los va a guardar y cuándo los va a eliminar.",
      "Evita enviar documentos desde redes Wi-Fi públicas.",
      "Si sospechas que alguien usó tus documentos sin permiso, repórtalo a la entidad correspondiente.",
    ],
    faqs: [
      ["¿La marca de agua impide que usen mi cédula?", "No lo impide del todo, pero hace evidente para qué entregaste la copia y desanima su uso para otros fines."],
      ["¿Puedo tapar datos en un PDF escaneado?", "Sí. En Censurar PDF puedes arrastrar sobre la zona que quieres tapar, aunque el documento sea una imagen."],
      ["¿En qué orden aplico las herramientas?", "Primero extrae o elimina páginas, luego censura, después pon la marca de agua, quita los metadatos y, por último, protege con contraseña si hace falta."],
    ],
  },
  {
    slug: "firma-electronica-digital-y-escaneada-diferencias",
    tool: "firmar-pdf",
    extra: true,
    title: "Firma escaneada, electrónica y digital: diferencias y cuándo usar cada una",
    description: "Qué diferencia hay entre una firma escaneada, una firma electrónica y una firma digital en Colombia, qué dice la ley y cuál sirve para cada tipo de documento.",
    intro: [
      "Cada vez se firman más documentos sin papel: contratos de prestación de servicios, cuentas de cobro, cartas de aceptación, formularios. Pero no todas las firmas sin papel son iguales, y a veces una entidad rechaza un documento porque esperaba un tipo de firma diferente.",
      "En esta guía te explicamos, en palabras sencillas, las diferencias entre la firma escaneada, la firma electrónica y la firma digital, qué dice la ley colombiana y cuál conviene en cada caso. No es asesoría legal: si tienes dudas sobre un documento importante, consulta con un abogado o con la entidad que lo pide.",
    ],
    when: [
      "Te enviaron un contrato para firmar y devolver.",
      "Una entidad te pidió firma digital y no sabes qué es.",
      "Quieres firmar cuentas de cobro sin imprimir.",
      "Necesitas saber si tu firma desde el celular es válida.",
    ],
    steps: [
      "Lee qué tipo de firma pide el documento o la entidad.",
      "Si no especifican, para documentos del día a día suele bastar una firma escaneada o electrónica simple.",
      "Para firmar con Pliego, abre Firmar PDF, dibuja o sube tu firma y ubícala en el documento.",
      "Si exigen firma digital certificada, solicítala a una entidad de certificación autorizada.",
    ],
    sections: [
      {
        h: "Firma escaneada o imagen de firma",
        p: [
          "Es la imagen de tu firma puesta sobre un documento: la foto de tu firma en papel o una firma dibujada con el dedo en la pantalla. Es lo que hace Firmar PDF de Pliego. Es muy práctica y se usa a diario en cuentas de cobro, cartas, autorizaciones y formatos internos de empresas.",
          "Su punto débil es que, por sí sola, no demuestra técnicamente quién la puso ni si el documento cambió después. Por eso su valor depende mucho del contexto: quién la envió, desde qué correo y qué acuerdos tienen las partes.",
        ],
      },
      {
        h: "Firma electrónica",
        p: [
          "La firma electrónica es un concepto más amplio. En Colombia, la Ley 527 de 1999 reconoce los mensajes de datos y las firmas en medios electrónicos, y el Decreto 2364 de 2012 reglamenta la firma electrónica. En términos sencillos, es cualquier método que permita identificar a una persona y su aprobación de un documento, siempre que sea confiable y apropiado para el propósito, por ejemplo un código enviado al celular, un clic de aceptación con registro de quién lo hizo o una plataforma de firma que guarda evidencias.",
          "Muchas empresas y plataformas de contratación usan firma electrónica para contratos y documentos laborales.",
        ],
      },
      {
        h: "Firma digital",
        p: [
          "La firma digital es un tipo específico de firma electrónica que usa un certificado emitido por una entidad de certificación autorizada. Funciona con criptografía: si alguien modifica el documento después de firmado, la firma deja de ser válida. Es la que suelen exigir algunos trámites ante entidades públicas, facturación y documentos legales de alto valor.",
          "Para tenerla, debes solicitar un certificado de firma digital a una entidad de certificación, que verifica tu identidad. Normalmente tiene un costo y una vigencia.",
        ],
      },
      {
        h: "Cuál usar en cada caso",
        list: [
          "Cuentas de cobro, cartas, autorizaciones simples y formatos internos: firma escaneada o electrónica simple.",
          "Contratos laborales o de servicios con empresas: la que use la empresa, muchas veces firma electrónica en su plataforma.",
          "Trámites que exigen expresamente firma digital: certificado de una entidad autorizada.",
          "Si tienes dudas: pregunta a quien recibe el documento qué tipo de firma acepta.",
        ],
      },
    ],
    tips: [
      "Para una firma escaneada más natural, firma con lapicero negro en papel blanco y súbele una foto.",
      "Envía los documentos firmados desde tu correo personal: el correo también sirve como evidencia de quién los envió.",
      "No modifiques un PDF que ya tiene firma digital: cualquier cambio la invalida.",
      "Guarda una copia de cada documento que firmes.",
    ],
    faqs: [
      ["¿La firma de Firmar PDF tiene validez legal?", "Es una firma escaneada o electrónica simple, válida para muchos documentos del día a día. No reemplaza la firma digital certificada cuando la entidad la exige."],
      ["¿Pliego guarda mi firma?", "No. La firma se crea en tu navegador. Solo si tienes Pliego Pro y decides guardarla, queda en tu cuenta para reutilizarla."],
      ["¿Puedo firmar desde el celular?", "Sí. Firmar PDF funciona en el navegador del celular y puedes dibujar la firma con el dedo."],
    ],
  },
];
