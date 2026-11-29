// Texto propio de las herramientas para optimizar y convertir.
export default {
  // ---------- Optimizar ----------
  "comprimir-pdf": {
    about: [
      "Comprimir PDF vuelve a dibujar cada página con una resolución y una compresión de imagen más bajas, y arma un archivo nuevo mucho más liviano. Tienes tres niveles: Menor peso, para cuando lo importante es que el archivo quepa; Equilibrado, la opción por defecto; y Mejor calidad, que reduce menos pero cuida más los detalles.",
      "Como las páginas se guardan como imágenes optimizadas, el resultado se ve igual al original, pero el texto deja de ser seleccionable. Si el archivo ya estaba muy optimizado y no se logra reducir, Pliego te devuelve el original en vez de entregarte algo más pesado.",
    ],
    when: [
      "Quieres enviar un PDF por WhatsApp o correo y pesa demasiado.",
      "Escaneaste en alta resolución y cada página pesa varios megas.",
      "Tu PDF tiene muchas fotos y necesitas ahorrar espacio en el celular.",
      "Vas a subir el archivo a una plataforma lenta o con poca señal.",
    ],
    tips: [
      "Empieza con Equilibrado. Solo baja a Menor peso si todavía pesa mucho.",
      "Si la plataforma te da un límite exacto en MB, usa Comprimir a peso exacto.",
      "Para documentos que deben poder copiarse o buscarse, guarda también el original.",
      "Abre el resultado y haz zoom en la letra pequeña y en las firmas antes de enviarlo.",
    ],
    faqs: [
      ["¿Por qué mi PDF casi no bajó de peso?", "Si el PDF tiene solo texto, ya es liviano y hay poco que reducir. La compresión ayuda sobre todo en escaneos y documentos con fotos."],
      ["¿Puedo comprimir varias veces el mismo archivo?", "Puedes, pero cada vez se pierde algo de nitidez. Es mejor comprimir una sola vez con el nivel adecuado desde el original."],
    ],
  },
  "reparar-pdf": {
    about: [
      "Reparar PDF intenta dos caminos. El primero es leer el archivo con tolerancia a errores y copiar sus páginas a un documento nuevo y limpio, lo que corrige muchos problemas de estructura sin cambiar el contenido. Si eso no funciona, usa un lector más permisivo para dibujar lo que sí se alcanza a ver de cada página y lo reconstruye como imágenes.",
      "En el segundo caso Pliego te avisa, porque el texto ya no se podrá seleccionar. Aun así, es la forma de recuperar un documento que de otra forma no abre en ningún programa.",
    ],
    when: [
      "Un PDF descargado de un correo no abre o muestra un error.",
      "El archivo se dañó al copiarlo desde una memoria USB.",
      "Una plataforma dice que el archivo está corrupto.",
      "El PDF abre en un programa pero en otro sale en blanco.",
    ],
    tips: [
      "Si el archivo pesa 0 KB o casi nada, la descarga no terminó: vuelve a descargarlo antes de reparar.",
      "Revisa el resultado página por página para confirmar que no falte nada.",
      "Si el PDF viene de una entidad o empresa, pide que te lo envíen otra vez como alternativa.",
    ],
    faqs: [
      ["¿Puede recuperar cualquier PDF?", "No siempre. Si el archivo está muy dañado o incompleto, puede que no haya nada que recuperar. Vale la pena intentarlo antes de darlo por perdido."],
      ["¿Repara PDF con contraseña?", "Si el archivo está protegido, primero necesitas quitar la contraseña con Desbloquear PDF."],
    ],
  },
  "ocr-pdf": {
    about: [
      "OCR significa reconocimiento óptico de caracteres. Cuando escaneas una hoja o le tomas una foto, el PDF guarda una imagen, no letras, por eso no puedes buscar ni copiar nada. El OCR de Pliego mira cada página, reconoce las letras y agrega una capa de texto invisible justo encima de la imagen.",
      "El documento se ve igual que antes, pero ahora puedes buscar palabras, seleccionar párrafos y copiarlos. También puedes pedir solo el texto en un archivo .txt. El reconocimiento corre dentro de tu navegador; la primera vez descarga los datos del idioma y luego trabaja en tu dispositivo.",
    ],
    when: [
      "Tienes un documento escaneado y necesitas copiar un párrafo.",
      "Quieres buscar un nombre o un número dentro de un escaneo largo.",
      "Vas a convertir un escaneo a Word o Excel y primero necesita texto.",
      "Quieres comparar dos versiones escaneadas de un mismo documento.",
    ],
    tips: [
      "Elige el idioma correcto: el reconocimiento mejora mucho cuando sabe en qué idioma está el texto.",
      "Los escaneos derechos y nítidos dan mejores resultados. Gira las páginas torcidas antes.",
      "Revisa los números importantes, como cédulas o valores: el OCR puede confundir un 1 con una l.",
      "En documentos largos ten paciencia: cada página toma unos segundos.",
    ],
    faqs: [
      ["¿Reconoce letra a mano?", "Funciona mal con letra manuscrita. Está pensado para texto impreso."],
    ],
  },
  "quitar-metadatos": {
    about: [
      "Además de lo que ves en las páginas, un PDF guarda información en sus propiedades: el nombre de quien lo creó, la empresa, el programa que se usó, el título, palabras clave y las fechas de creación y de modificación. Esa información viaja con el archivo cada vez que lo compartes.",
      "Quitar metadatos vacía esos campos, cambia las fechas por una fecha neutra y guarda una copia limpia del documento. El contenido de las páginas no cambia. Es un paso sencillo de privacidad antes de publicar un documento o enviarlo a personas que no conoces.",
    ],
    when: [
      "Vas a publicar un documento en internet o en redes.",
      "Usaste un computador del trabajo y el PDF lleva el nombre de otra persona o empresa.",
      "Quieres enviar un archivo sin revelar con qué programa ni cuándo lo hiciste.",
      "Vas a compartir un documento de forma anónima.",
    ],
    tips: [
      "Para ver los metadatos de un PDF, abre sus propiedades en tu lector de PDF.",
      "Quitar metadatos no tapa datos visibles. Para eso usa Censurar PDF.",
      "Haz este paso al final, después de editar, porque algunos programas vuelven a escribir los metadatos al guardar.",
    ],
    faqs: [
      ["¿Cambia el contenido del PDF?", "No. Solo se borran las propiedades ocultas; las páginas quedan iguales."],
      ["¿Qué datos borra exactamente?", "Borra el autor, el título, el asunto, las palabras clave, el programa creador y el productor. Las fechas de creación y modificación se reemplazan por una fecha neutra, así no revelan cuándo hiciste el archivo."],
      ["¿Es lo mismo que censurar?", "No. Censurar tapa y borra información visible en la página. Quitar metadatos borra información oculta del archivo."],
    ],
  },

  // ---------- Convertir a PDF ----------
  "jpg-a-pdf": {
    about: [
      "Imagen a PDF recibe fotos en JPG, PNG o WEBP y pone cada una en una página. Puedes ajustarlas a hoja carta o A4, con o sin margen, para que se impriman bien, o elegir Igual a la foto para que cada página tenga exactamente el tamaño de la imagen.",
      "Las imágenes se ordenan antes de crear el PDF, así decides qué va primero. Todo el proceso pasa en tu dispositivo, de modo que puedes convertir fotos de documentos personales sin subirlas a internet.",
    ],
    when: [
      "Tomaste fotos de un documento y te lo piden en PDF.",
      "Quieres juntar varias capturas de pantalla en un solo archivo.",
      "Necesitas enviar un recibo o una constancia que tienes como foto.",
      "Vas a imprimir fotos en hojas de tamaño estándar.",
    ],
    tips: [
      "Para documentos, usa carta o A4 con margen; así se imprimen sin cortes.",
      "Para capturas de pantalla, Igual a la foto evita bordes blancos grandes.",
      "Si las fotos son muy pesadas, el PDF también lo será; comprímelo después si hace falta.",
      "Si vas a tomar las fotos ahora mismo, Escanear a PDF abre la cámara directamente.",
    ],
    faqs: [
      ["¿Puedo convertir fotos HEIC del iPhone?", "Si tu iPhone guarda en HEIC, al elegir la foto desde el navegador normalmente se entrega como JPG. Si no, cambia el formato de la cámara a Más compatible."],
      ["¿Cuántas imágenes puedo poner?", "Hasta 20 archivos por tarea en el plan gratis, las veces que quieras."],
    ],
  },
  "word-a-pdf": {
    about: [
      "Word a PDF lee tu archivo .docx dentro del navegador, dibuja cada página como se vería impresa y arma con ellas un PDF en hoja carta o A4. No necesitas tener Microsoft Office instalado, ni en el celular ni en el computador.",
      "Las páginas se guardan como imágenes de alta resolución, así el diseño se mantiene igual en cualquier equipo y nadie puede modificar el texto por accidente. A cambio, el texto del PDF no se puede seleccionar. Si necesitas que sí se pueda, Word y Google Docs tienen la opción Guardar como PDF.",
    ],
    when: [
      "Te piden un documento en PDF y lo tienes en Word.",
      "Estás en el celular y no tienes Word instalado.",
      "Quieres que el diseño no se mueva cuando otra persona abra el archivo.",
      "Vas a enviar una carta o una hoja de vida y quieres que se vea igual en todos lados.",
    ],
    tips: [
      "Revisa el PDF completo: las tablas complejas y los cuadros de texto flotantes pueden moverse un poco.",
      "Si usas fuentes poco comunes, pueden reemplazarse por otras parecidas.",
      "Para documentos muy largos, ten paciencia: cada página se dibuja por separado.",
    ],
    faqs: [
      ["¿El texto se puede copiar en el PDF?", "No, porque cada página se guarda como imagen. Si lo necesitas, pásalo después por OCR PDF o usa Guardar como PDF en Word."],
    ],
  },
  "powerpoint-a-pdf": {
    about: [
      "PowerPoint a PDF abre el archivo .pptx, lee cada diapositiva con sus fondos, formas de color, textos e imágenes, y la dibuja en una página del PDF. El resultado es un documento estático que se ve igual en cualquier computador, sin depender de que el otro tenga PowerPoint o las mismas fuentes.",
      "Es la mejor forma de enviar una presentación para que la lean o la impriman. Las animaciones, transiciones, videos y notas del orador no pasan al PDF, porque un PDF no las admite.",
    ],
    when: [
      "Vas a enviar una presentación al profesor o al cliente para que la revise.",
      "Necesitas imprimir las diapositivas.",
      "Quieres compartir la presentación en un grupo sin que la modifiquen.",
      "La plataforma de la universidad solo acepta PDF.",
    ],
    tips: [
      "Revisa cada diapositiva del PDF, en especial las que tienen gráficos o elementos superpuestos.",
      "Si después quieres imprimir varias diapositivas por hoja, usa Varias páginas por hoja.",
      "Si el PDF pesa mucho por las fotos, comprímelo antes de enviarlo.",
    ],
    faqs: [
      ["¿Funciona con archivos .ppt antiguos?", "No. Abre el archivo en PowerPoint, Google Slides o LibreOffice y guárdalo como .pptx primero."],
      ["¿Se conservan los gráficos?", "Se conservan los textos, las imágenes y las formas de color. Algunos gráficos o efectos especiales pueden verse simplificados."],
    ],
  },
  "excel-a-pdf": {
    about: [
      "Excel a PDF lee tu libro de Excel o tu archivo CSV y convierte cada hoja en una tabla con bordes, encabezado resaltado y el nombre de la hoja arriba. Puedes elegir hoja carta o A4 y orientación vertical u horizontal.",
      "La orientación horizontal es la clave para tablas con muchas columnas, como inventarios, nóminas o listas de precios. Las tablas se guardan como imagen, así se ven iguales al abrirlas en cualquier dispositivo y nadie cambia un valor por error.",
    ],
    when: [
      "Vas a enviar una cotización, un inventario o una lista de precios.",
      "Necesitas imprimir una tabla sin que se corten las columnas.",
      "Quieres compartir un reporte sin que modifiquen los números.",
      "Te piden un listado en PDF y lo tienes en Excel o CSV.",
    ],
    tips: [
      "Borra las filas y columnas vacías antes de convertir; así la tabla queda más compacta.",
      "Si tienes muchas columnas, elige horizontal.",
      "Las fórmulas no se muestran: se ve el valor calculado de cada celda.",
      "Si el libro tiene hojas que no quieres incluir, elimínalas en una copia antes de convertir.",
    ],
    faqs: [
      ["¿Se conservan los colores de las celdas?", "Se conserva el contenido de las celdas con un diseño de tabla limpio. Los colores y formatos especiales de Excel no siempre se mantienen."],
    ],
  },
  "html-a-pdf": {
    about: [
      "HTML a PDF toma un archivo .html o un código que pegues en el panel, lo dibuja como lo haría un navegador y lo guarda como PDF en hoja carta o A4. Sirve para guardar plantillas, correos exportados, reportes generados por un sistema o páginas que descargaste.",
      "Como la conversión pasa en tu navegador, el código no se envía a ningún servidor. Las imágenes externas pueden no cargarse si su servidor no lo permite, así que conviene revisar el resultado.",
    ],
    when: [
      "Un sistema te generó un reporte en HTML y lo necesitas en PDF.",
      "Diseñaste una plantilla en HTML y quieres el documento final.",
      "Guardaste una página web como archivo y la quieres archivar en PDF.",
      "Quieres probar cómo se ve impreso un pedazo de código HTML.",
    ],
    tips: [
      "Usa estilos dentro del mismo archivo; los archivos CSS externos pueden no cargarse.",
      "Para una página web en línea, Imprimir y Guardar como PDF en tu navegador suele dar mejor resultado.",
      "Si el contenido es largo, se reparte en varias páginas del tamaño que elijas.",
    ],
    faqs: [
      ["¿Funciona con JavaScript?", "El contenido se dibuja como HTML y CSS. Lo que dependa de scripts que carguen datos puede no aparecer."],
      ["¿Puedo usar Markdown?", "Para Markdown usa el Convertidor universal, que convierte Markdown a PDF directamente."],
    ],
  },

  // ---------- Convertir desde PDF ----------
  convertidor: {
    about: [
      "El convertidor universal reúne en una sola pantalla las conversiones entre los formatos de oficina más comunes: PDF, Word, Excel, CSV, PowerPoint, imagen, HTML, Markdown y texto plano. Eliges el formato de origen en De y el de destino en A; la lista de destino solo muestra lo que se puede convertir desde ese origen.",
      "Cada combinación tiene además su propia página, por ejemplo Excel a Markdown o Word a HTML, con su explicación. Todo se convierte en tu navegador, sin subir el archivo, y sin marcas de agua en el resultado.",
    ],
    when: [
      "Necesitas una conversión que no está como herramienta suelta, como CSV a Excel.",
      "Quieres pasar un documento a Markdown para usarlo con IA o en tus notas.",
      "Necesitas sacar el texto de una presentación o de una imagen.",
      "Trabajas con varios formatos y quieres hacerlo todo en un mismo lugar.",
    ],
    tips: [
      "Usa el botón del medio para voltear la conversión y probar el camino inverso.",
      "Para imágenes con texto, el convertidor usa OCR: funciona mejor con fotos nítidas.",
      "Si el resultado es para IA, Markdown conserva mejor los títulos y las tablas que el texto plano.",
    ],
    faqs: [
      ["¿Tiene límite de usos?", "No. Puedes convertir las veces que quieras; el plan gratis solo limita el tamaño de cada archivo."],
    ],
  },
  "pdf-a-jpg": {
    about: [
      "PDF a imagen dibuja cada página del PDF y la guarda como JPG o PNG. Eliges la calidad: Normal para ver en pantalla, Alta para compartir con buena nitidez o Impresión, a 300 puntos por pulgada, para imprimir o insertar en un diseño.",
      "Si el PDF tiene una sola página, descargas la imagen directamente. Si tiene varias, salen todas numeradas dentro de un ZIP. JPG pesa menos y sirve para fotos; PNG conserva mejor el texto fino y los colores planos.",
    ],
    when: [
      "Quieres publicar una página de un PDF en redes o en un estado de WhatsApp.",
      "Necesitas insertar una página en una presentación o un documento de Word.",
      "Una plataforma solo acepta imágenes y tienes el documento en PDF.",
      "Quieres una vista previa de un documento para mandar por chat.",
    ],
    tips: [
      "Para texto pequeño, elige PNG y calidad Alta.",
      "Para una sola página de un PDF largo, primero extráela con Extraer páginas.",
      "La calidad Impresión genera archivos grandes; úsala solo si vas a imprimir.",
    ],
    faqs: [
      ["¿Qué formato elijo?", "JPG para documentos con fotos o para compartir rápido; PNG cuando el texto debe verse muy nítido."],
      ["¿Puedo volver a convertir las imágenes en PDF?", "Sí, con Imagen a PDF."],
    ],
  },
  "pdf-a-word": {
    about: [
      "PDF a Word tiene dos modos. Editable lee el texto del PDF, reconoce títulos y párrafos y los escribe en un documento de Word que puedes modificar. Igual al original pone cada página como una imagen exacta dentro del Word, ideal cuando te piden el archivo en formato .docx pero no necesitas cambiar nada.",
      "El modo Editable funciona con PDF que tienen texto, como los que salen de Word o de un sistema. Si el PDF es escaneado, no hay texto que leer; en ese caso primero pásalo por OCR.",
    ],
    when: [
      "Te mandaron un documento en PDF y necesitas corregirlo.",
      "Quieres reutilizar el texto de un informe o una plantilla.",
      "Una plataforma pide el documento en formato Word.",
      "Necesitas copiar un texto largo sin perder los párrafos.",
    ],
    tips: [
      "Revisa la ortografía y los saltos de línea al abrir el Word; a veces quedan cortes de más.",
      "Las tablas complejas pueden salir como texto. Para tablas, prueba PDF a Excel.",
      "Si solo necesitas el texto sin formato, Extraer texto es más rápido.",
    ],
    faqs: [
      ["¿Funciona con PDF escaneados?", "En modo Editable, no directamente. Primero usa OCR PDF y luego convierte."],
      ["¿Hay límite de páginas?", "El plan gratis convierte hasta 50 páginas por archivo, sin límite de usos."],
    ],
  },
  "pdf-a-powerpoint": {
    about: [
      "PDF a PowerPoint toma cada página del PDF y la convierte en una diapositiva del archivo .pptx. Es muy común recibir presentaciones en PDF; con esta herramienta las vuelves a tener en formato de presentación para proyectarlas en modo pantalla completa o agregarles diapositivas propias.",
      "Cada página entra como una imagen de buena calidad que ocupa la diapositiva, así el diseño se conserva exacto. Para cambiar un texto, puedes poner un cuadro de texto encima o reemplazar esa diapositiva.",
    ],
    when: [
      "Te enviaron la presentación de una clase en PDF y la necesitas en PowerPoint.",
      "Vas a exponer y el computador del salón solo abre PowerPoint.",
      "Quieres agregar tus diapositivas a una presentación que llegó en PDF.",
      "Necesitas combinar páginas de un PDF con diapositivas propias.",
    ],
    tips: [
      "Si solo necesitas algunas páginas, extráelas antes para que el archivo pese menos.",
      "Abre el resultado en PowerPoint, Google Slides o Keynote.",
      "Para editar el texto completo, convierte primero a Word en modo Editable y copia de ahí.",
    ],
    faqs: [
      ["¿Puedo editar el texto de las diapositivas?", "Cada diapositiva es una imagen de la página. Puedes agregar texto encima, pero no editar el texto original."],
      ["¿Hay límite de páginas?", "El plan gratis convierte hasta 50 páginas por archivo, sin límite de usos."],
    ],
  },
  "pdf-a-excel": {
    about: [
      "PDF a Excel busca el texto de cada página, detecta qué palabras y números están alineados en filas y columnas, y los acomoda en celdas. Cada página del PDF queda en una hoja del libro de Excel, y los números se reconocen como números para que puedas sumarlos y filtrarlos.",
      "Funciona mejor con tablas sencillas y bien alineadas, como extractos bancarios, listados, facturas y reportes. En tablas con celdas combinadas o columnas muy irregulares conviene revisar y ajustar el resultado.",
    ],
    when: [
      "Quieres analizar los movimientos de un extracto bancario.",
      "Te mandaron una lista de precios en PDF y la necesitas en Excel.",
      "Necesitas sumar o filtrar los datos de un reporte.",
      "Vas a pasar los datos de una tabla a otro sistema.",
    ],
    tips: [
      "Revisa que las columnas hayan quedado alineadas, sobre todo en las primeras filas.",
      "Si solo te interesa una tabla, extrae primero esas páginas.",
      "Verifica los totales contra el PDF original antes de usar los datos.",
    ],
    faqs: [
      ["¿Hay límite de páginas?", "El plan gratis convierte hasta 50 páginas por archivo, sin límite de usos."],
    ],
  },
  "pdf-a-pdfa": {
    about: [
      "Un PDF normal puede depender de fuentes del computador o de contenido externo para verse bien. Un PDF/A incluye dentro del archivo todo lo necesario, como las fuentes y los perfiles de color, para que se vea igual dentro de muchos años. Por eso lo piden archivos, juzgados, notarías y repositorios de universidades.",
      "Pliego hace la conversión con Ghostscript, un convertidor profesional, que corre dentro de tu navegador. La primera vez descarga el convertidor, que es grande, y luego trabaja sin subir tu archivo. La versión recomendada es PDF/A-2b; PDF/A-1b existe para sistemas antiguos que solo aceptan esa.",
    ],
    when: [
      "Vas a subir tu trabajo de grado al repositorio de la universidad.",
      "Un juzgado o una entidad pide los documentos en PDF/A.",
      "Quieres guardar documentos importantes para el futuro.",
      "Una plataforma rechazó tu PDF por no ser PDF/A.",
    ],
    tips: [
      "Usa PDF/A-2b salvo que te pidan expresamente PDF/A-1b.",
      "Si la entidad tiene un validador, pasa el archivo por ahí antes de radicarlo.",
      "Quita la contraseña antes de convertir: un PDF/A no puede estar cifrado.",
    ],
    faqs: [
      ["¿Por qué la primera conversión tarda más?", "Porque se descarga el convertidor. Las siguientes veces es más rápido."],
      ["¿Se ve distinto el documento?", "No debería. PDF/A cambia la forma en que se guarda el archivo, no su apariencia."],
    ],
  },
  "pdf-a-markdown": {
    about: [
      "Markdown es un formato de texto sencillo que marca los títulos con numerales y las listas con guiones. Lo usan las herramientas de inteligencia artificial, las apps de notas como Obsidian o Notion, y muchas páginas web. PDF a Markdown lee el texto del PDF, detecta títulos y listas por su tamaño y forma, y los escribe en ese formato.",
      "El resultado es un archivo .md liviano y ordenado. Es mucho más fácil de pegar en un chat de IA que un PDF, porque la IA entiende la estructura sin ruido de diseño.",
    ],
    when: [
      "Vas a pegar el contenido de un documento en un chat de inteligencia artificial.",
      "Quieres pasar apuntes o lecturas a tu app de notas.",
      "Necesitas publicar el contenido de un PDF en una página web.",
      "Quieres un texto limpio, con títulos, para editar después.",
    ],
    tips: [
      "Funciona con PDF que tienen texto; para escaneos usa primero OCR PDF.",
      "Revisa los títulos: si el PDF usa tamaños de letra poco comunes, algún título puede quedar como párrafo.",
      "Para documentos con muchas tablas, revisa cómo quedaron antes de usarlos.",
    ],
    faqs: [
      ["¿Con qué programa abro un archivo .md?", "Con cualquier editor de texto, como el Bloc de notas, o con apps como Obsidian, Notion o Visual Studio Code."],
    ],
  },
  "extraer-texto": {
    about: [
      "Extraer texto recorre todas las páginas del PDF, saca el texto tal como está y lo guarda en un archivo .txt, con una marca que indica dónde empieza cada página. No hay formato ni imágenes, solo las palabras, lo que hace que el archivo sea muy liviano y fácil de usar en cualquier programa.",
      "Es útil cuando el PDF no deja copiar bien, cuando necesitas buscar algo rápido o cuando quieres pasar el contenido a otro sistema. Funciona con PDF que tienen texto; los escaneos necesitan OCR primero.",
    ],
    when: [
      "Necesitas copiar todo el texto de un documento largo.",
      "El PDF no te deja seleccionar bien el texto en tu lector.",
      "Quieres buscar palabras con un editor de texto.",
      "Vas a pegar el contenido en un formulario o en un chat.",
    ],
    tips: [
      "Si quieres conservar títulos y listas, usa PDF a Markdown.",
      "Si quieres conservar los párrafos en un documento editable, usa PDF a Word.",
      "Para un escaneo, elige Solo texto en OCR PDF y obtienes el .txt directamente.",
    ],
    faqs: [
      ["¿Respeta las columnas?", "El texto sale en el orden en que está guardado en el PDF. En documentos a dos columnas puede mezclarse un poco."],
      ["¿Qué codificación usa el archivo?", "UTF-8, así que las tildes y la ñ se ven bien en cualquier programa actual."],
    ],
  },
};
