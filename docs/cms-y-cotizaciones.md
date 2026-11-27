# CMS (Strapi) y API de cotizaciones (Prisma) · A1 Group

Guía operativa de la integración Strapi + Prisma + Supabase.
Planificación completa: `~/.opencode/plan/a1group-strapi-prisma-supabase.md`.

## Arquitectura

```
src/   → frontend React (Vite+). Lee catálogo/servicios de Strapi;
         envía cotizaciones a api/.
cms/   → Strapi v5. Admin de contenido: categorías, productos, servicios
         e imágenes (Media Library). BD: schema public de Supabase.
api/   → Hono + Prisma + Zod. Recibe cotizaciones aceptadas, las guarda
         en el schema quotes y notifica por correo. BD: mismo Supabase.
```

- **Supabase Cloud**: proyecto `A1groupSupabase` (ref `zfhohjtjafoyrwwqvspy`,
  región ca-central-1, Postgres 17). Un solo proyecto para ambos servicios.
- **Rol de BD**: `a1group_app` (dedicado, no se usa `postgres` para las apps).
- **Conexiones**: siempre vía poolers (`aws-0-ca-central-1.pooler.supabase.com`).
  - Strapi y migraciones Prisma → session pooler, puerto **5432**.
  - Runtime Prisma → transaction pooler, puerto **6543** (`pgbouncer=true`).
  - El host directo `db.<ref>.supabase.co` no es fiable desde redes IPv4/IPv6
    mixtas; no usarlo.

## Credenciales (todas en archivos `.env`, nunca en git)

| Archivo | Contenido |
|---|---|
| `.env` (raíz) | Claves Supabase, contraseña del rol, connection strings, `STRAPI_API_TOKEN`, `VITE_STRAPI_URL`, `VITE_API_URL` |
| `cms/.env` | Secretos de Strapi + conexión a Supabase + `ADMIN_INIT_*` (referencia) |
| `api/.env` | `DATABASE_URL`, `DIRECT_URL`, `COMPANY_EMAIL`, `RESEND_API_KEY`, `RATE_LIMIT_MAX` |

Admin de Strapi: `http://localhost:1337/admin` — usuario creado por el
propietario (Jose Cortez). El token `seed` (full-access) está en `.env` raíz.

## Levantar el entorno local

```bash
vp install          # dependencias del frontend
vp dev              # frontend → http://localhost:5173
vp run cms          # Strapi   → http://localhost:1337 (admin en /admin)
vp run api          # API      → http://localhost:4000
```

`cms/` y `api/` usan **npm** (independientes del workspace pnpm/Vite+).
Si es la primera vez: `npm install` dentro de cada carpeta.

## Editar contenido

1. Entrar a `http://localhost:1337/admin`.
2. **Content Manager** → Categorías / Productos / Servicios.
3. Las imágenes se suben a la **Media Library** y se asignan al campo
   `image` (productos tienen además `gallery` opcional).
4. Los iconos son strings en kebab-case (`droplet`, `engine`,
   `battery-charging`, `circuit-resistor`, `plug`, `gauge`, `scale`, `eye`,
   `wallet`, `shield-check`, `heart-handshake`, `credit-card`, `bolt`,
   `building-skyscraper`, `home`, `building-store`, `bulb`, `tool`,
   `transfer`). El frontend los mapea a componentes Tabler
   (`src/lib/catalog.ts`); un icono desconocido cae en `droplet`.
5. Guardar. El sitio lee la API en cada carga (caché en memoria por sesión).

Permisos públicos: solo `find`/`findOne` de categorías, productos y servicios.
Nada más está expuesto.

## Flujo de cotización

1. El estimador (`src/components/sections/QuoteEstimator.tsx`) calcula con
   `src/lib/quote.ts` (sin cambios respecto al sitio original).
2. Al enviar el formulario, `QuoteForm` hace `POST {VITE_API_URL}/quotes`
   con los datos + el desglose + honeypot `website`.
3. `api/` valida (Zod), limita por IP (5 req/10 min por defecto;
   `RATE_LIMIT_MAX` en dev) y guarda en `quotes."QuoteRequest"`.
4. Se envían 2 correos (empresa + confirmación al cliente).
   - **Sin `RESEND_API_KEY`**: los correos se registran en consola
     (`[email:dev]`) — modo desarrollo.
   - **Con `RESEND_API_KEY`**: envío real vía Resend. Para producción hay
     que verificar un dominio remitente y ajustar `EMAIL_FROM`.

## Seed / migración de contenido

El contenido original (`src/content/catalogo.ts`, `soluciones.ts`) sigue en
el repo como fuente del seed y referencia. Para (re)poblar Strapi:

```bash
vp run seed         # = vpx scripts/seed-strapi.ts
```

Es idempotente: omite slugs existentes. Sube las imágenes de `public/images/`
a la Media Library. Requiere `STRAPI_URL` y `STRAPI_API_TOKEN` en `.env` raíz.

## Verificación

```bash
vp check            # formato + lint + tipos (frontend y scripts)
vp test run         # tests (lib/quote.ts)
vp run build        # build de producción
```

## Pendiente para producción

- [ ] Hosting de Strapi (VPS o Strapi Cloud) con PostgreSQL propio o el
      mismo Supabase; subir `cms/` con sus variables de entorno.
- [ ] Hosting de `api/` (Node 22+) con `DATABASE_URL`/`DIRECT_URL`.
- [ ] `RESEND_API_KEY` + dominio remitente verificado (`EMAIL_FROM`).
- [ ] Uploads de Strapi a almacenamiento persistente (Supabase Storage
      S3-compatible es una opción) en lugar del disco local.
- [ ] `VITE_STRAPI_URL`/`VITE_API_URL` públicas con HTTPS y CORS restringido.
- [ ] Recordar: el tier free de Supabase pausa el proyecto tras ~1 semana
      de inactividad (reactivar desde el dashboard).
