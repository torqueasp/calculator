# Web Calculator

Modern, responsive web calculator built to learn the complete software development lifecycle (SDLC).

## Purpose

Practice product thinking, requirements, architecture, frontend engineering, testing, CI/CD, and deployment on a small real product—habits that transfer to larger platforms like K-DOIS.

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS
- ESLint + Prettier
- Vitest
- GitHub Actions
- Vercel (deployment)

## Getting started

```bash
cd calculator
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Typecheck and production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm test` | Run Vitest suite |
| `npm run test:watch` | Vitest watch mode |

## Architecture

UI components (`Display`, `Button`, `Keypad`, `Calculator`) talk to React hooks. Pure calculator logic lives in `src/utils/calculator.ts` and is unit-tested independently.

See [docs/Architecture.md](docs/Architecture.md) for the data-flow diagram and design rules.

## Documentation

| Doc | Contents |
|-----|----------|
| [docs/01-Vision.md](docs/01-Vision.md) | Vision, goals, scope |
| [docs/02-Requirements.md](docs/02-Requirements.md) | Functional, non-functional, technical |
| [docs/03-UserStories.md](docs/03-UserStories.md) | Epics and user stories |
| [docs/04-Wireframe.md](docs/04-Wireframe.md) | Layouts and UI components |
| [docs/05-DevelopmentRoadmap.md](docs/05-DevelopmentRoadmap.md) | Epic → feature → task |
| [docs/Architecture.md](docs/Architecture.md) | System design |

## Deployment

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Set the root directory to the repo root (this `calculator` folder if the Git root is here).
4. Build command: `npm run build`
5. Output directory: `dist`

Every push/PR runs GitHub Actions: install → lint → test → build.

## Future improvements

- Calculation history
- Themes (dark / custom)
- Advanced keyboard shortcuts
- Scientific mode
- PWA + offline
- Currency converter

## License

MIT
