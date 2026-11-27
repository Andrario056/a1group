# a1group

Sitio web corporativo y catálogo de A1Group: React 19, Tailwind CSS v4 y
shadcn/ui sobre [Vite+](https://viteplus.dev/).

## Documentación

La documentación del proyecto vive en el vault de Obsidian:

```
~/Documentos/Obsidian Vault/A1GROUP
```

Punto de entrada: `00-Inicio.md`. Incluye empresa, marca, sitio web,
arquitectura, CMS Strapi, redes sociales, despliegue y roadmap.

## Stack

- React 19 + TypeScript
- Vite+ (`vp`) para dev, build, lint, formato y tests
- Tailwind CSS v4 vía `@tailwindcss/vite`
- shadcn/ui (estilo `radix-nova`, iconos Tabler)
- Gotham Bold para títulos (fallback Inter Variable, `@fontsource-variable/inter`)
- Radio base de 15 px
- Iconos con `@tabler/icons-react`

## Desarrollo

```bash
vp install
vp dev
```

## Despliegue en GitHub Pages

Sitio publicado: <https://andrario056.github.io/a1group/>

El despliegue es automático con `.github/workflows/deploy.yml`: cada push a
`master` compila el sitio y lo publica en GitHub Pages.

1. Sube el repositorio a GitHub (rama `master`).
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions**
   como origen.
3. Si el catálogo y los formularios deben apuntar a servicios reales, crea las
   variables en **Settings → Secrets and variables → Actions → Variables**:
   - `VITE_STRAPI_URL`: URL pública del CMS Strapi (HTTPS).
   - `VITE_API_URL`: URL pública de la API de cotizaciones (HTTPS).

El workflow calcula la base automáticamente: `/<repo>/` para un repositorio de
proyecto y `/` para uno llamado `<usuario>.github.io`. En local se mantiene
`/`, o puedes simular Pages con:

```bash
VITE_BASE=/a1group/ vp build
vp preview
```

Los assets de `public/` se resuelven con `asset()` (`src/lib/asset.ts`) para
respetar esa base. Además se genera `dist/404.html` como fallback para que las
rutas profundas (`/catalogo`, `/producto/:slug`, etc.) funcionen al recargar.

> Sin `VITE_STRAPI_URL` público, las páginas que consumen el catálogo muestran
> su estado de error. Configura la variable antes de desplegar en producción.

## Rutas

| Ruta                                                     | Página                              |
| -------------------------------------------------------- | ----------------------------------- |
| `/`                                                      | Inicio                              |
| `/sisa`                                                  | SISA · Agua inteligente             |
| `/soluciones-electricas`                                 | Soluciones eléctricas               |
| `/catalogo`                                              | Catálogo con búsqueda y filtros     |
| `/catalogo/:categoria`                                   | Listado por categoría               |
| `/producto/:slug`                                        | Ficha de producto                   |
| `/cotizar`                                               | Estimador y solicitud de cotización |
| `/empresa`                                               | Quiénes somos                       |
| `/contacto`                                              | Contacto y canales directos         |
| `/preguntas-frecuentes`                                  | Preguntas frecuentes                |
| `/legal/privacidad`, `/legal/terminos`, `/legal/cookies` | Documentos legales                  |

## Estructura

```text
src/
  components/
    catalog/       Tarjetas de producto
    common/        Logo, SEO, tarjetas y estadísticas reutilizables
    forms/         Formularios y confirmaciones
    layout/        Header, footer, layout y tema
    sections/      Héroes, CTA, FAQ, estimador y secciones compartidas
    ui/            Componentes de shadcn/ui
  content/         Datos editables (sitio, soluciones, catálogo, FAQ)
  hooks/           Preferencia de tema
  lib/             Utilidades y lógica pura del cotizador
  pages/           Páginas y documentos legales
```

Los formularios validan en el cliente y muestran una confirmación visual. El
envío real a un backend queda pendiente para la siguiente etapa.

## Redes sociales

`src/components/sections/SocialFeed.tsx` reserva espacios intercalados para
publicaciones (hoy en Inicio y Empresa). Los perfiles y publicaciones
destacadas se configuran en `src/content/social.ts`: con `embedUrl` se
muestra el embed real y con solo `href` el espacio enlaza al perfil.

## Assets de marca

Los favicons (`public/favicon-32.png`, `favicon-192.png`,
`apple-touch-icon.png`) y el isotipo `public/images/logo-mark.png` derivan
del logo en `src/assets/logo.jpeg`. `public/images/fondo-equipo.jpg` (desde
`src/assets/imagenes-sisa/fondo1.jpg`) sirve de fondo a la banda de cierre,
y `public/images/og.jpg` es la imagen para compartir en redes.

## Validación

```bash
vp check
vp test
vp build
```

## Añadir componentes de shadcn

```bash
pnpm dlx shadcn@latest add card
```

Los componentes se generan en `src/components/ui` y usan los iconos de Tabler
según `components.json`.
