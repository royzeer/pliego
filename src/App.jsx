import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Tools from "./pages/Tools";
import Tramites from "./pages/Tramites";
import Planes from "./pages/Planes";
import NotFound from "./pages/NotFound";
import { Acerca, Contacto, Privacidad, Terminos } from "./pages/Legal";
import Instalar from "./pages/Instalar";
import Activar from "./pages/Activar";
import { refreshUser } from "./lib/pro";
import { Cuenta, Restablecer } from "./pages/Cuenta";

// Las herramientas cargan las librerías de PDF solo cuando se abren.
const ToolPage = lazy(() => import("./pages/ToolPage"));
const Convertir = lazy(() => import("./pages/Convertir"));
const GuiasIndex = lazy(() => import("./pages/Guias").then((m) => ({ default: m.GuiasIndex })));
const GuiaPage = lazy(() => import("./pages/Guias").then((m) => ({ default: m.GuiaPage })));
const Admin = lazy(() => import("./pages/Admin"));
const Loading = () => <div className="card muted">Cargando herramienta…</div>;

export default function App() {
  useEffect(() => { refreshUser(); }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/herramientas" element={<Tools />} />
          <Route path="/herramientas/:id" element={<Suspense fallback={<Loading />}><ToolPage /></Suspense>} />
          <Route path="/convertir" element={<Navigate to="/herramientas/convertidor" replace />} />
          <Route path="/convertir/:par" element={<Suspense fallback={<Loading />}><Convertir /></Suspense>} />
          <Route path="/guias" element={<Suspense fallback={<Loading />}><GuiasIndex /></Suspense>} />
          <Route path="/guias/:slug" element={<Suspense fallback={<Loading />}><GuiaPage /></Suspense>} />
          <Route path="/tramites" element={<Tramites />} />
          <Route path="/planes" element={<Planes />} />
          <Route path="/pro/activar" element={<Activar />} />
          <Route path="/pro/admin" element={<Suspense fallback={<Loading />}><Admin /></Suspense>} />
          <Route path="/cuenta" element={<Cuenta />} />
          <Route path="/cuenta/restablecer" element={<Restablecer />} />
          <Route path="/instalar" element={<Instalar />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/terminos" element={<Terminos />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
