/**
 * Resuelve la URL de un asset servido desde `public/` respetando la base
 * pública de Vite. En GitHub Pages el sitio vive en `/<repo>/`, así que
 * las rutas absolutas como `/images/logo.png` deben pasar por aquí.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, "")}`;
}
