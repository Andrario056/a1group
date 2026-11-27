import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";

/* Cada página se carga bajo demanda para reducir el bundle inicial. */
const HomePage = lazy(() =>
  import("@/pages/HomePage").then((module) => ({ default: module.HomePage })),
);
const SolucionesAguaPage = lazy(() =>
  import("@/pages/SolucionesAguaPage").then((module) => ({
    default: module.SolucionesAguaPage,
  })),
);
const SolucionesElectricasPage = lazy(() =>
  import("@/pages/SolucionesElectricasPage").then((module) => ({
    default: module.SolucionesElectricasPage,
  })),
);
const CatalogoPage = lazy(() =>
  import("@/pages/CatalogoPage").then((module) => ({
    default: module.CatalogoPage,
  })),
);
const CategoriaPage = lazy(() =>
  import("@/pages/CategoriaPage").then((module) => ({
    default: module.CategoriaPage,
  })),
);
const ProductoPage = lazy(() =>
  import("@/pages/ProductoPage").then((module) => ({
    default: module.ProductoPage,
  })),
);
const CotizarPage = lazy(() =>
  import("@/pages/CotizarPage").then((module) => ({
    default: module.CotizarPage,
  })),
);
const EmpresaPage = lazy(() =>
  import("@/pages/EmpresaPage").then((module) => ({
    default: module.EmpresaPage,
  })),
);
const ContactoPage = lazy(() =>
  import("@/pages/ContactoPage").then((module) => ({
    default: module.ContactoPage,
  })),
);
const PreguntasFrecuentesPage = lazy(() =>
  import("@/pages/PreguntasFrecuentesPage").then((module) => ({
    default: module.PreguntasFrecuentesPage,
  })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((module) => ({
    default: module.NotFoundPage,
  })),
);
const PrivacidadPage = lazy(() =>
  import("@/pages/legal/PrivacidadPage").then((module) => ({
    default: module.PrivacidadPage,
  })),
);
const TerminosPage = lazy(() =>
  import("@/pages/legal/TerminosPage").then((module) => ({
    default: module.TerminosPage,
  })),
);
const CookiesPage = lazy(() =>
  import("@/pages/legal/CookiesPage").then((module) => ({
    default: module.CookiesPage,
  })),
);

/**
 * Mapa de rutas del sitio. Todas comparten el layout con encabezado
 * y pie; la ruta final captura cualquier URL desconocida.
 */
export default function App() {
  // BASE_URL termina en "/" y React Router espera un basename sin ella.
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="sisa" element={<SolucionesAguaPage />} />
          <Route path="soluciones-electricas" element={<SolucionesElectricasPage />} />
          <Route path="catalogo" element={<CatalogoPage />} />
          <Route path="catalogo/:categoria" element={<CategoriaPage />} />
          <Route path="producto/:slug" element={<ProductoPage />} />
          <Route path="cotizar" element={<CotizarPage />} />
          <Route path="empresa" element={<EmpresaPage />} />
          <Route path="contacto" element={<ContactoPage />} />
          <Route path="preguntas-frecuentes" element={<PreguntasFrecuentesPage />} />
          <Route path="legal/privacidad" element={<PrivacidadPage />} />
          <Route path="legal/terminos" element={<TerminosPage />} />
          <Route path="legal/cookies" element={<CookiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
