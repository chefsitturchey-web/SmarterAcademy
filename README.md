# Academia SMARTER · App

Plataforma web institucional, Portal del Alumno, Portal del Docente y CMS de administración.

## Stack

| Capa            | Tecnología                                                |
| --------------- | --------------------------------------------------------- |
| Frontend        | Next.js 15 (App Router) + React 19 + TypeScript           |
| UI              | Tailwind CSS + componentes propios + sprite SVG inline    |
| Backend         | Supabase (PostgreSQL + Auth + Storage + Realtime)         |
| Autorización    | Row Level Security (RLS) en Postgres + middleware por rol |
| Validación      | Zod en server actions                                     |
| Hosting (prod)  | Hostinger Premium / Vercel / Netlify                      |

## Estructura

```
app/
├── src/
│   ├── app/                          # rutas de Next.js (App Router)
│   │   ├── (public)/                 # landing pública
│   │   ├── (auth)/login/             # pantalla de login + server action
│   │   ├── (portal)/                 # área del alumno (sidebar)
│   │   │   ├── portal/               # dashboard
│   │   │   ├── cursos/               # listado y detalle
│   │   │   ├── horario/              # calendario semanal
│   │   │   ├── banco/                # Banco SMARTER
│   │   │   ├── mensajes/             # chat interno
│   │   │   ├── perfil/               # datos personales
│   │   │   ├── asistencias/          # alumno presencial
│   │   │   └── recomendaciones/      # virtuales y presenciales
│   │   ├── (docente)/docente/        # área del docente
│   │   ├── (admin)/admin/            # CMS
│   │   └── api/auth/logout/          # logout endpoint
│   ├── components/
│   │   ├── ui/                       # Button, Input, Card, IconSprite
│   │   ├── layout/                   # Sidebar, PageHeader
│   │   └── features/                 # componentes específicos de feature
│   ├── lib/
│   │   ├── supabase/                 # clientes browser/server/middleware
│   │   ├── auth/                     # getCurrentUser, requireCurrentUser
│   │   ├── repositories/             # CursosRepo, ClasesRepo, MonedasRepo…
│   │   ├── constants/                # ROUTES, ROLES, MONEDAS
│   │   └── utils/                    # cn() y helpers
│   ├── types/database.ts             # tipos del schema Supabase
│   └── middleware.ts                 # auth + control de acceso por rol
├── supabase/
│   ├── migrations/                   # SQL versionado
│   │   ├── 0001_initial_schema.sql
│   │   └── 0002_rls_policies.sql
│   └── seed.sql                      # datos demo
├── public/recursos/                  # imágenes (logo, mascota, monedas)
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── .env.example
```

### Decisiones de arquitectura

- **App Router con grupos de ruta** `(public)`, `(auth)`, `(portal)`, `(docente)`, `(admin)` para mantener layouts separados sin que aparezcan en la URL.
- **Patrón Repository** en `src/lib/repositories/` — toda query SQL/Supabase vive ahí. Los componentes nunca tocan `supabase.from(...)` directamente.
- **Middleware con dos capas de seguridad**: el middleware de Next.js redirige rutas no autorizadas; **RLS en Postgres** es la última palabra (un atacante que evada el middleware seguiría sin poder leer datos ajenos).
- **Server Components por defecto** + Server Actions para mutaciones. Solo se usa `"use client"` cuando hay estado/eventos (formularios, chat, countdown).
- **Sistema de roles** desde la BD: `alumno_virtual`, `alumno_presencial`, `docente`, `coordinador`, `admin`. Cada rol tiene su mapa de rutas permitidas en `src/lib/constants/roles.ts`.

## Setup local

### 1. Instalar dependencias

```bash
cd app
npm install        # o pnpm install / yarn
```

### 2. Crear proyecto en Supabase

1. Crear cuenta en [supabase.com](https://supabase.com)
2. New project → región más cercana (São Paulo para Perú)
3. En **Settings → API** copiar `URL` y `anon key` al `.env.local`

### 3. Variables de entorno

```bash
cp .env.example .env.local
# Editar .env.local con tus credenciales de Supabase
```

### 4. Ejecutar migraciones

En el dashboard de Supabase → SQL Editor → ejecutar en orden:

1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_policies.sql`
3. `supabase/migrations/0003_user_signup_trigger.sql` (auto-crea el
   perfil en `public.usuarios` cuando se crea un usuario en
   `auth.users`; elimina el bug de "vuelve al login después de
   ingresar")
4. `supabase/seed.sql` (opcional, datos demo)

O con Supabase CLI:

```bash
npx supabase login
npx supabase link --project-ref <tu-project-ref>
npx supabase db push
```

### 5. Crear usuarios de prueba

**Con la migración `0003` aplicada** (recomendado), basta con crear
el usuario desde Supabase → Authentication → Users → **Add user**.
El trigger crea automáticamente la fila en `public.usuarios` con
rol `alumno_virtual` por defecto.

Para elevar a otro rol:

```sql
update usuarios set role = 'admin'
where email = 'tu@academiasmarter.com';
```

**Sin el trigger** (no recomendado), hay que insertar el perfil a mano:

```sql
insert into usuarios (id, email, nombres, apellidos, role, grado, activo)
values (
  '<UUID del usuario que creaste>',
  'sofia.palacios@academiasmarter.com',
  'Sofía',
  'Palacios',
  'alumno_virtual',
  '5° Secundaria',
  true
);
```

### 6. Levantar el dev server

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando              | Descripción                                       |
| -------------------- | ------------------------------------------------- |
| `npm run dev`        | Server de desarrollo en :3000                      |
| `npm run build`      | Build de producción                                |
| `npm start`          | Server de producción                               |
| `npm run typecheck`  | Verificación de tipos sin emitir                   |
| `npm run lint`       | ESLint                                             |
| `npm run db:types`   | Regenera `src/types/database.ts` desde Supabase    |

## Deploy

### Vercel (recomendado para Next.js)

1. Push a GitHub
2. [vercel.com](https://vercel.com) → New project → importar el repo
3. Agregar las variables de entorno del `.env.local`
4. Deploy

### Hostinger Premium

Hostinger Premium soporta Node.js apps en su panel hPanel:

1. hPanel → Hosting → tu sitio → **Node.js**
2. Versión Node ≥ 20
3. Subir el código por Git o FTP a `htdocs/`
4. Comando de inicio: `npm run start`
5. Configurar variables de entorno en el panel
6. Asignar el dominio

## Roadmap

- [x] Schema BD + RLS
- [x] Auth con roles + middleware
- [x] Login + dashboard alumno virtual
- [x] Banco SMARTER (vista alumno)
- [x] Asistencias y Recomendaciones (alumno presencial)
- [ ] Vista detalle de curso
- [ ] Calendario semanal completo
- [ ] Chat con Supabase Realtime
- [ ] Portal del Docente: pasar asistencia, asignar monedas, editor de recomendaciones
- [ ] CMS Admin: CRUD de usuarios, cursos, contenido público, consultas
- [ ] Formulario público de consulta de inscripción (sin auth)
- [ ] Página pública completa (réplica del prototipo)

## Notas de seguridad

- Nunca commitear `.env.local`.
- La `SUPABASE_SERVICE_ROLE_KEY` solo se usa en server actions de admin (bypassea RLS). Validar siempre que el usuario llamante tenga rol admin antes de usarla.
- RLS está activado en todas las tablas; cualquier query desde el cliente está limitada a lo que el rol del usuario puede leer.
- El middleware refresca la sesión en cada request usando `supabase.auth.getUser()` (no `getSession()`).
