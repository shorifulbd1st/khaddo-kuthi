# Khaddo Kuthi

Frontend for a natural food store. Built with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |

## Project plan

Phases, routes and the draft API contract are in [docs/PLAN.md](docs/PLAN.md).

## Deploy to Vercel

Import the repository in Vercel and keep the detected Next.js settings. No environment variables are needed. Node.js must be version 22 or newer.

Vercel publishes the `main` branch as the live site; every other branch gets a preview link. See "Live করার আগে" in [docs/PLAN.md](docs/PLAN.md) for what must change before real customers use it.

## Git

- One branch per phase (`phase-1-setup`, `phase-2-home`, ...), merged to `main` by pull request.
- Commit messages start with `feat:`, `fix:`, `style:` or `chore:`.
