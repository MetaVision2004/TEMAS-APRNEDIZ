# Proyecto de Temas

Aplicación full-stack para gestionar **aprendices** y los **temas** que cada
uno está estudiando.

- **Backend:** NestJS + TypeORM, conectado a Postgres (Supabase)
- **Frontend:** Angular 18 (standalone), con un sidebar izquierdo con dos
  secciones: `#temas` (vista global) y `#aprendiz` (lista de aprendices,
  cada uno con sus propios temas)
- **Base de datos:** Supabase (Postgres)

## Estructura

```
temas-project/
├── backend/    → API REST en NestJS
└── frontend/   → App Angular con el sidebar
```

## 1. Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com) (o usa uno existente).
2. Ve a **SQL Editor** y ejecuta el script `backend/supabase-setup.sql`
   para crear las tablas `aprendices` y `temas`.
3. Ve a **Project Settings → Database → Connection string** y copia la
   cadena de conexión (modo "Session" o "Transaction").

## 2. Levantar el backend (NestJS)

```bash
cd backend
cp .env.example .env
# Edita .env y pega tu DATABASE_URL de Supabase
npm install
npm run start:dev
```

El backend queda corriendo en `http://localhost:3000/api`.

Rutas principales:

| Método | Ruta                          | Descripción                              |
|--------|--------------------------------|-------------------------------------------|
| GET    | `/api/aprendices`              | Lista todos los aprendices con sus temas  |
| POST   | `/api/aprendices`               | Crea un aprendiz (`{ "nombre": "..." }`)  |
| GET    | `/api/aprendices/:id`           | Obtiene un aprendiz y sus temas           |
| DELETE | `/api/aprendices/:id`           | Elimina un aprendiz (y sus temas en cascada) |
| GET    | `/api/temas`                    | Lista todos los temas                     |
| GET    | `/api/temas?aprendizId=...`     | Lista los temas de un aprendiz            |
| POST   | `/api/temas`                    | Crea un tema (`{ "nombre": "...", "aprendizId": "..." }`) |
| DELETE | `/api/temas/:id`                | Elimina un tema                           |

## 3. Levantar el frontend (Angular)

```bash
cd frontend
npm install
npm start
```

Se abre en `http://localhost:4200`. Por defecto apunta al backend en
`http://localhost:3000/api` (ver `src/environments/environment.ts`).

## Notas

- En desarrollo, TypeORM usa `synchronize: true`, así que las tablas se
  ajustan automáticamente a las entidades. Para producción, usa
  migraciones de TypeORM en vez de `synchronize`.
- El build de producción de Angular tiene desactivado el "font inlining"
  (`optimization.fonts: false` en `angular.json`) para que el build no
  dependa de acceso a internet en build-time. Si tu entorno de CI tiene
  acceso a internet y quieres esa optimización, puedes volver a activarla.
