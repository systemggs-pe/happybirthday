# Scary Birthday Invitation

Web interactiva para una invitacion de cumpleanos doble con experiencia cinematografica tipo VHS horror-comedia. Construida con Next.js 15 App Router, React, TypeScript, Tailwind CSS, Framer Motion, Leaflet/OpenStreetMap y Supabase PostgreSQL.

## Funcionalidad

- Intro cinematografica con niebla, scanlines VHS, carga animada y audio opt-in.
- Llamada entrante con boton `Contestar`.
- Validacion por DNI via backend: `POST /api/dni/lookup`.
- Invitacion personalizada con nombre, fecha, hora, lugar y countdown en tiempo real.
- Revelado de ubicacion con secuencia animada y ruta previa al mapa.
- Mapa Leaflet/OpenStreetMap con marcador y boton a Google Maps.
- RSVP con `Si asistire` y `No podre asistir`, guardado en Supabase.
- Admin protegido por cookie httpOnly, settings editables, invitados, estados y CSV.

## Desarrollo local

1. Instala dependencias:

```bash
npm install
```

2. Copia variables:

```bash
cp .env.example .env.local
```

3. Crea Supabase, abre SQL Editor y ejecuta:

```sql
-- supabase/schema.sql
-- supabase/seed.sql
```

4. Rellena `.env.local` con tus valores reales.

5. Genera el hash bcrypt para admin:

```bash
node -e "import('bcryptjs').then(async b=>console.log(await b.hash('tu-clave-segura', 12)))"
```

6. Arranca:

```bash
npm run dev
```

Abre `http://localhost:3000`. El admin vive en `http://localhost:3000/admin/login`.

En desarrollo, si no configuras `ADMIN_PASSWORD_HASH`, la clave fallback es `admin12345`. En produccion el hash es obligatorio.

## Variables de entorno

- `NEXT_PUBLIC_SITE_URL`: URL publica del sitio.
- `NEXT_PUBLIC_DNI_API_URL`: base URL del proveedor DNI.
- `DNI_API_KEY`: token privado para el proveedor DNI.
- `NEXT_PUBLIC_SUPABASE_URL`: URL de Supabase.
- `SUPABASE_SERVICE_ROLE_KEY`: service role key. Solo servidor.
- `ADMIN_PASSWORD_HASH`: hash bcrypt de la clave admin.
- `ADMIN_SESSION_SECRET`: secreto largo para firmar cookie admin.
- `CSRF_SECRET`: reservado para nonce CSRF si se decide ampliar la proteccion.

Contrato DNI asumido:

```http
GET ${NEXT_PUBLIC_DNI_API_URL}/{dni}
Authorization: Bearer ${DNI_API_KEY}
```

El adaptador acepta respuestas comunes como `fullName`, `nombreCompleto`, `nombres` + `apellidoPaterno` + `apellidoMaterno`, incluso si vienen anidadas.

## Audio

Coloca archivos locales comprimidos en:

- `public/audio/call.mp3`
- `public/audio/ambient.mp3`

Los audios solo intentan reproducirse despues de que el usuario toca `Contestar`, para respetar restricciones de autoplay en iOS y Android.

## Seguridad

- Service role de Supabase solo en server code.
- Validacion con Zod en DNI, settings, invitados, login y RSVP.
- Sanitizacion de texto plano y cero `dangerouslySetInnerHTML`.
- Cookie admin `httpOnly`, `sameSite=lax`, `secure` en produccion.
- CSRF por origin/referer en mutaciones.
- Rate limit DB-backed para login, DNI y fallback en memoria local.
- CSP y headers de seguridad desde `next.config.mjs`.
- RLS habilitado sin politicas publicas, la app usa service role del servidor.

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run test
npm run test:e2e
npm run build
npm run analyze
```

## Despliegue en Vercel

1. Sube el repo a GitHub.
2. Importa el proyecto en Vercel.
3. Configura todas las variables de `.env.example` en Project Settings.
4. Ejecuta `supabase/schema.sql` y `supabase/seed.sql` en Supabase.
5. Asegura que `NEXT_PUBLIC_SITE_URL` apunte al dominio final.
6. Deploy.

## Notas de rendimiento

- Leaflet se carga con dynamic import y `ssr: false`.
- Los audios usan `preload="none"`.
- Server Components por defecto, client components solo para flujo interactivo, motion y mapa.
- `prefers-reduced-motion` reduce animaciones intensas.
- `npm run analyze` activa bundle analyzer.
