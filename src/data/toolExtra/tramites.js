// Texto propio de cada herramienta de trámites: qué hace, cuándo conviene, consejos y más preguntas.
// Se suma a la guía corta de src/data/guides.js.
export default {
  "cedula-ambas-caras": {
    about: [
      "La herramienta recibe dos fotos, una del frente y otra del reverso, y las pone una debajo de la otra en una sola hoja. Cada cara se ajusta a la medida real de la cédula, así que la copia impresa coincide con el documento original y no sale ni gigante ni diminuta.",
      "Todo el trabajo lo hace tu navegador. Las fotos no viajan a ningún servidor, algo importante cuando se trata de tu documento de identidad. Si una foto quedó de lado, la giras antes de crear el PDF, y puedes elegir hoja carta o A4 según lo que te pidan.",
    ],
    when: [
      "Te piden la cédula ampliada o por ambas caras para abrir una cuenta, afiliarte a una EPS o matricularte.",
      "Una empresa te pide la copia de la cédula junto con la hoja de vida.",
      "No tienes escáner ni fotocopiadora cerca y necesitas la copia hoy.",
      "Quieres guardar en el celular una copia digital ordenada de tu documento.",
    ],
    tips: [
      "Toma las fotos de día, cerca de una ventana, sin flash. El flash deja brillos sobre el holograma y tapa datos.",
      "Pon la cédula sobre una superficie oscura y lisa para que los bordes se vean bien.",
      "Llena la pantalla con la cédula, pero sin cortar las esquinas.",
      "Antes de enviarla, ponle una marca de agua con el nombre del trámite. Así nadie puede reutilizar esa copia para otra cosa.",
    ],
    faqs: [
      ["¿Sirve para la cédula digital?", "Sí. Puedes tomar captura del frente y del reverso de la cédula digital, o fotos de la versión física, y Pliego las acomoda igual en la hoja."],
      ["¿Puedo hacer lo mismo con la tarjeta de identidad o la licencia?", "Sí. Cualquier documento del tamaño de una tarjeta queda bien, porque la medida estándar es la misma."],
    ],
  },
  "comprimir-a-peso": {
    about: [
      "En lugar de pedirte que elijas una calidad y esperar a ver qué sale, esta herramienta trabaja al revés: tú le dices cuánto puede pesar el archivo y ella busca sola la mejor combinación de resolución y compresión que quepa en ese límite. Prueba varias veces y se queda con la versión más nítida que cumple.",
      "Para lograr pesos tan precisos, cada página se guarda como una imagen optimizada. Por eso el resultado se ve igual que el original, pero el texto ya no se puede seleccionar ni copiar. Si tu archivo ya pesa menos de lo que pides, te lo devuelve sin tocarlo.",
    ],
    when: [
      "Una plataforma de empleo o de convocatorias te dice que el archivo no puede pasar de 1 o 2 MB.",
      "Vas a adjuntar varios documentos a un correo que tiene límite de tamaño.",
      "Escaneaste en alta calidad y cada hoja pesa varios megas.",
      "Ya probaste comprimir normal y el archivo todavía se pasa del límite.",
    ],
    tips: [
      "Pide un poco menos del límite real. Si la plataforma acepta 2 MB, pide 1,8 MB para tener margen.",
      "Si el documento tiene muchas páginas, considera dividirlo y comprimir cada parte por separado.",
      "Abre el resultado y haz zoom en la letra más pequeña antes de subirlo.",
      "Guarda el original. Si después necesitas copiar texto o editar, lo vas a necesitar.",
    ],
    faqs: [
      ["¿Qué pasa si pido 500 KB y no se puede?", "Pliego te avisa que no logró llegar a ese peso sin que deje de leerse. Puedes pedir un peso un poco mayor o quitar páginas que no sean necesarias."],
    ],
  },
  "paquete-documentos": {
    about: [
      "El paquete de documentos tiene secciones para cada parte de una postulación: hoja de vida, documento de identidad, diplomas, certificados laborales y otros soportes. En cada sección puedes subir PDF o fotos; las fotos se convierten a PDF y todo se une en el orden de las secciones.",
      "El resultado es un solo archivo, con el nombre que tú elijas, listo para subir a una plataforma o enviar por correo. Así quien lo recibe encuentra todo en el orden en que lo espera, y tú no tienes que usar tres herramientas distintas para lograrlo.",
    ],
    when: [
      "Te vas a postular a un empleo, una convocatoria pública o una beca que pide todo en un solo archivo.",
      "Una universidad te pide los documentos de matrícula en un PDF.",
      "Tienes los soportes regados en fotos del celular y PDF descargados.",
      "Quieres dejar listo un paquete para enviar a varias empresas.",
    ],
    tips: [
      "Revisa la convocatoria: algunas piden un orden específico de documentos. Si es así, respétalo.",
      "Si el paquete final pesa mucho, pásalo después por Comprimir a peso exacto.",
      "Usa el Revisor antes de subir para comprobar que no haya páginas giradas o en blanco.",
      "Escanea los diplomas completos, con sellos y firmas visibles.",
    ],
    faqs: [
      ["¿Puedo mezclar fotos y PDF en la misma sección?", "Sí. Las fotos se convierten a páginas de PDF y quedan en el orden en que las pongas."],
      ["¿Se suben mis documentos a algún lado?", "No. El paquete se arma en tu navegador y se descarga directo a tu dispositivo."],
    ],
  },
  revisor: {
    about: [
      "El revisor lee tu PDF y hace las mismas comprobaciones que suelen fallar al subir un archivo: cuánto pesa frente al máximo que pide la plataforma, si tiene contraseña, si el archivo está dañado, cuántas páginas tiene, si mezcla tamaños de hoja, si hay páginas giradas y si hay páginas en blanco.",
      "Cada punto sale en verde o en rojo. Cuando algo falla, aparece un botón que te lleva directo a la herramienta que lo arregla, por ejemplo Desbloquear PDF si tiene contraseña o Eliminar páginas si hay hojas en blanco. Así corriges antes de perder un intento en la plataforma.",
    ],
    when: [
      "Vas a subir documentos a una plataforma que solo deja un intento o que tarda en responder.",
      "Una plataforma te rechazó un archivo y no dijo por qué.",
      "Armaste un PDF uniendo varios escaneos y quieres confirmar que quedó bien.",
      "Te mandaron un PDF y no sabes si tiene contraseña o permisos.",
    ],
    tips: [
      "Si la plataforma indica el peso máximo, elígelo en el revisor para que lo compare.",
      "Las páginas en blanco a veces son reversos escaneados sin querer: revísalas antes de borrarlas.",
      "Después de corregir algo, vuelve a pasar el archivo por el revisor.",
    ],
    faqs: [
      ["¿Revisa si el documento es el correcto?", "No. El revisor comprueba el archivo, no su contenido. Asegúrate tú de que sea el documento que pide el trámite."],
      ["¿Cómo detecta las páginas en blanco?", "Mira cada página y marca las que casi no tienen nada impreso. Por eso conviene que confirmes antes de borrarlas."],
    ],
  },
  "cuenta-de-cobro": {
    about: [
      "La herramienta te muestra un formulario con lo que lleva una cuenta de cobro: ciudad y fecha, tus datos, los de la persona o empresa a quien le cobras, el concepto del servicio, el valor y la forma de pago. Con eso arma un PDF ordenado, con el valor escrito en números y en letras.",
      "Tus datos se guardan en tu propio dispositivo, así que la próxima vez solo cambias el concepto, la fecha y el valor. Puedes agregar tu firma dibujada o una foto de ella, y el documento queda listo para enviar sin imprimir.",
    ],
    when: [
      "Trabajas por prestación de servicios y debes cobrar cada mes.",
      "Hiciste un trabajo independiente y el cliente te pide una cuenta de cobro para pagarte.",
      "Necesitas un formato ordenado y no quieres armarlo en Word cada vez.",
      "Te pidieron la cuenta de cobro junto con la planilla de seguridad social.",
    ],
    tips: [
      "Describe el concepto con detalle: qué hiciste y en qué periodo. Eso evita devoluciones.",
      "Numera tus cuentas de cobro para llevar el control de lo que has cobrado.",
      "Revisa que el número de cuenta o de Nequi esté bien escrito antes de enviarla.",
      "Si el contrato lo pide, adjunta el soporte de pago de seguridad social en el mismo correo.",
    ],
    faqs: [
      ["¿La cuenta de cobro reemplaza la factura?", "No siempre. Algunas personas deben facturar electrónicamente según sus ingresos y actividad. Confírmalo con un contador o en la DIAN."],
    ],
  },
  "derecho-de-peticion": {
    about: [
      "La plantilla organiza el documento como suele radicarse: ciudad y fecha, la entidad a la que va dirigido, tus datos, los hechos numerados, las peticiones concretas, el fundamento en el artículo 23 de la Constitución y la Ley 1755 de 2015, y los datos para notificarte la respuesta.",
      "Tú solo escribes los hechos y lo que pides, una idea por línea, y Pliego se encarga del formato. El PDF queda listo para enviarlo por el canal de la entidad, por correo o para imprimirlo y radicarlo en persona.",
    ],
    when: [
      "Una EPS, un banco o una empresa de servicios no te ha resuelto un problema.",
      "Necesitas una copia de un documento que tiene una entidad pública.",
      "Quieres pedir información sobre un trámite o el estado de una solicitud.",
      "Necesitas dejar constancia por escrito de una solicitud y de la fecha en que la hiciste.",
    ],
    tips: [
      "Escribe los hechos en orden y con fechas. Lo que no está escrito no se puede reclamar después.",
      "Haz peticiones concretas: qué quieres que hagan, no solo cuál es el problema.",
      "Adjunta copias de los soportes, como facturas, correos o radicados anteriores.",
      "Guarda el número o la constancia de radicación con la fecha.",
    ],
    faqs: [
      ["¿Necesito un abogado para presentarlo?", "No. Cualquier persona puede presentar un derecho de petición. Si el caso es complejo, una asesoría legal puede ayudarte con los argumentos."],
      ["¿Qué hago si no me responden?", "Si se vence el plazo sin respuesta, puedes acudir a la acción de tutela para proteger tu derecho de petición. Consulta con un abogado o un consultorio jurídico."],
    ],
  },
  liquidacion: {
    about: [
      "La calculadora toma tu salario, las fechas de inicio y de terminación y los días de vacaciones que ya disfrutaste. Con eso calcula las cesantías, los intereses sobre las cesantías, la prima de servicios y las vacaciones pendientes, usando las fórmulas del Código Sustantivo del Trabajo.",
      "Si ganas hasta dos salarios mínimos, suma el auxilio de transporte a la base de cesantías y prima, como manda la ley. Al final ves cada concepto por separado y el total, y lo puedes descargar en PDF para compararlo con lo que te pague la empresa.",
    ],
    when: [
      "Terminó tu contrato y quieres saber cuánto te deben pagar.",
      "Vas a renunciar y quieres calcular la liquidación antes de decidir.",
      "Te pagaron la liquidación y quieres comprobar que esté bien.",
      "Eres empleador y necesitas una referencia para liquidar a un trabajador.",
    ],
    tips: [
      "Usa el salario base que aparece en tu contrato o en tus desprendibles de pago.",
      "Si tu salario cambió durante el año, la base puede ser un promedio. Ten en cuenta que el resultado sería una aproximación.",
      "Revisa en tus desprendibles si ya te pagaron una parte de la prima o de las cesantías.",
    ],
    faqs: [
      ["¿Sirve para salario integral?", "No. El salario integral ya incluye las prestaciones, así que no se liquidan cesantías ni prima de la misma forma."],
    ],
  },
};
