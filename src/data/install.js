// Pasos para instalar Pliego como app. Se usan en /instalar y al generar la página para Google.
export const INSTALL_GUIDES = {
  android: {
    label: "Android",
    icon: "IconBrandAndroid",
    steps: [
      "Abre pliego.lat en Google Chrome.",
      "Toca el menú de tres puntos (⋮) arriba a la derecha.",
      "Toca Instalar aplicación o Agregar a la pantalla principal.",
      "Confirma con Instalar. Pliego aparece con su ícono junto a tus otras apps.",
    ],
    note: "En Samsung Internet: toca el menú (☰) y luego Agregar página a, Pantalla de inicio.",
  },
  ios: {
    label: "iPhone y iPad",
    icon: "IconBrandApple",
    steps: [
      "Abre pliego.lat en Safari.",
      "Toca el botón de tres puntos (…) junto a la barra de direcciones y luego Compartir. En versiones anteriores a iOS 26, toca directamente el botón Compartir (el cuadrado con la flecha hacia arriba).",
      "Baja en la lista y toca Agregar a pantalla de inicio. Si no aparece, toca Editar acciones y actívalo.",
      "Deja activado Abrir como app web y toca Agregar.",
    ],
    note: "En iPhone la instalación se hace desde Safari.",
  },
  desktop: {
    label: "Computador",
    icon: "IconDeviceDesktop",
    steps: [
      "Abre pliego.lat en Chrome o Edge.",
      "En la barra de direcciones, a la derecha, haz clic en el ícono de instalar (una pantalla con una flecha).",
      "Si no lo ves, abre el menú (⋮ o …) y busca Instalar Pliego o Aplicaciones, Instalar este sitio como aplicación.",
      "Confirma con Instalar. Pliego se abre en su propia ventana.",
    ],
  },
};

export const INSTALL_WHY = "Pliego queda con su ícono en tu pantalla de inicio, se abre sin la barra del navegador y las herramientas siguen funcionando aunque te quedes sin internet, porque tus archivos se procesan en tu propio dispositivo. No ocupa casi espacio, no pide permisos y se actualiza sola.";
