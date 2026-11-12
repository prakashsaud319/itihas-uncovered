# ITIHAS UNCOVERED – Coding Standards & Engineering Guidelines

## 1. Core Engineering Principles
1. **Historical & Architectural Integrity First:** Never hardcode fabricated history, construction dates, or ratings. If data is missing for a heritage site's architectural subfield, leave it `null` and render the standardized `"Information not yet documented"` state.
2. **Security by Default:**
   - Never expose `SUPABASE_SERVICE_ROLE_KEY` or LLM API keys in client-side code.
   - Enable PostgreSQL Row-Level Security (RLS) on all public tables.
   - Validate all user inputs server-side before database insertion.
3. **Modular Component Architecture:**
   - Keep UI components reusable, accessible, and responsive across mobile (`< 640px`), tablet (`640px - 1024px`), and desktop (`> 1024px`).
   - Use semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`).

## 2. Naming & Directory Conventions
- `supabase/migrations/`: Timestamped SQL migration scripts.
- `src/shared/`: Shared TypeScript interfaces, DTOs, and validation schemas.
- `src/db/`: Database client, Supabase connector, seed data, and repository functions.
- `src/server/`: HTTP server, REST API route handlers, auth middleware, and Itihas AI service.
- `src/scripts/`: Build, seed, and 3D `.glb` binary generation utilities.
- `public/`: Static assets, CSS design system, client-side TypeScript/JS modules, and generated `.glb` 3D heritage models.
- `tests/`: Automated unit and integration tests executed via Node's native test runner.

## 3. Git & Version Control Workflow
- `main`: Stable, verified milestones.
- `develop`: Active integration branch across sprints.
- Commit format: `feat(sprint-X): concise description of module and verification`.
