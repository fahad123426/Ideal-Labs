# Repository Guidelines

IDEAL Labs is a research lab website for UET Lahore. Full-stack TypeScript app with React frontend and Express backend, using shared schemas.

## Project Structure & Module Organization

```
client/src/          React frontend (Vite)
  components/        UI components including sections and shadcn/ui primitives
    ui/              shadcn/ui component library
  pages/             Route pages (Home, Blogs, Videos, BlogGenerator, NotFound)
  hooks/             Custom React hooks
  lib/               Utilities (queryClient, utils)
server/              Express API server
  index.ts           App entry, middleware setup
  routes.ts          API routes (contact, blogs, blog generation)
  storage.ts         In-memory storage
  vite.ts            Vite dev server integration
shared/
  schema.ts          Drizzle ORM schemas and Zod validation schemas
```

Shared schemas are used by both frontend (validation) and backend (database operations).

## Build, Development Commands

```bash
npm run dev          Start development server (tsx with dotenv)
npm run build        Build client + bundle server (Vite + esbuild)
npm run start        Run production server
npm run check        TypeScript type checking
npm run db:push      Push Drizzle schema to database
```

Development serves both API and client on port 5000.

## Coding Style & Naming Conventions

- **TypeScript**: Strict mode enabled, bundler module resolution
- **Path aliases**: `@/` → client/src, `@shared/` → shared
- **CSS**: Tailwind CSS with CSS variables for theming (dark mode via class)
- **Components**: shadcn/ui style using "new-york" preset, Radix UI primitives
- **Styling**: CSS variables defined in index.css, Tailwind config references them
- **Utilities**: Use `clsx` and `tailwind-merge` via `@/lib/utils`
- **Forms**: React Hook Form + Zod validation

## Testing Guidelines

No formal test framework configured. Verify changes with `npm run check` for TypeScript errors.

## Commit & Pull Request Guidelines

Not a git repository — no commit conventions established.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/contact | Submit contact form |
| GET | /api/contact-submissions | List submissions |
| POST | /api/blogs | Create blog post |
| GET | /api/blogs | List all blog posts |
| PUT | /api/blogs/:id | Update blog post |
| DELETE | /api/blogs/:id | Delete blog post |
| POST | /api/generate-blog | Proxy to n8n for AI blog generation |

## Environment Variables

Required: `DATABASE_URL` (PostgreSQL), optionally `DBHOST`, `DBUSER`, `DBPASSWORD`, `DBNAME`, `DBPORT`, `N8N_WEBHOOK_URL`, `PORT`