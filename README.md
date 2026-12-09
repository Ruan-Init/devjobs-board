# DevJobs Board

A job board for developers — search, filter and apply to developer positions.
Built as a portfolio project by [Ruan Carlos Espindola da Silva](https://github.com/Ruan-Init).

> **Demo data:** all job listings are fictional demonstration data served from a
> mock API route (`src/lib/jobs.ts` + `GET /api/jobs`). Applications are validated
> by `POST /api/applications`, kept only in server memory, and marked as applied in
> the browser's `localStorage`. No real jobs, employers or applications are involved.

## Features

- Job list with realistic mock data served by an API route
- Text search (title, company, description, stack) with debounced requests
- Filters: work type (remote / on-site / hybrid), level (junior / mid / senior),
  technology stack, and minimum salary
- Job detail page with per-job SEO metadata (`generateMetadata` + `generateStaticParams`)
- Application form with server-side validation and a confirmation screen
- Loading skeletons, error state with retry, and an empty state
- Responsive layout with light/dark mode support

## Stack

- **Next.js 16.5.1** (App Router, React 19.3.1)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- ESLint 10 with `eslint-config-next`

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Run with Docker

```bash
docker build -t devjobs-board .
docker run -p 3000:3000 devjobs-board
```

## Architecture decisions

- **Mock data lives in one module** (`src/lib/jobs.ts`): the `Job` type, 12 realistic
  listings and the shared `filterJobs` helper are used by both the API route and the
  detail page, so filtering logic can never drift between server and UI.
- **API routes over direct imports in the UI**: the job list is fetched from
  `GET /api/jobs` so the filtering contract is a real HTTP boundary — the same one a
  future database-backed API would expose.
- **Server Components for pages, Client Components for interactivity**: the home page
  and job detail pages render on the server (SEO-friendly); only the search/filters
  board and the application form are client components.

## What I would do next

- Replace the in-memory mock data with a real database (e.g. PostgreSQL + Prisma)
  and persist applications there.
- Add authentication for employers to post and manage their own listings.
- Add saved jobs / alerts and pagination or infinite scroll for larger datasets.
