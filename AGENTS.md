# AGENTS.md

## Commands
- Install: `npm install` (path contains a space: quote as `"Typing Speed"` or use tab-complete)
- Dev: `npm run dev` — Vite HMR on `http://localhost:5173`
- Build: `npm run build` → `dist/` (ignored by ESLint and git)
- Preview: `npm run preview` — serve production build
- Lint: `npm run lint` — `eslint .` (flat config, `dist/` ignored)
- No test, typecheck, or format scripts exist.

## Stack & Config
- React 19 + Vite 8 (`@vitejs/plugin-react` via Oxc) + Tailwind CSS 4 (`@tailwindcss/vite` plugin). ESM only (`"type": "module"` in `package.json:5`).
- No `tailwind.config.js` — Tailwind config is CSS-first in `src/index.css:1-3` (`@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`) with `@theme inline` and `@custom-variant dark`.
- `vite.config.js:8-11` — path alias `@` → `./src` via `path.resolve(import.meta.dirname, "./src")`. Mirrored for IDE in `jsconfig.json:3-4` (`@/*` → `./src/*`).
- `components.json` — shadcn config: `style: base-nova`, `tsx: false` (JS not TS), CSS at `src/index.css`, baseColor `neutral`, icon `lucide`. Aliases: `@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks`. Add components with `npx shadcn@latest add <component>`.
- `eslint.config.js:7-20` — flat config, lints `**/*.{js,jsx}` only, `globals.browser`, plugins `react-hooks` + `react-refresh`; `dist` is `globalIgnores`.

## Project Structure
- `src/main.jsx:6` — entrypoint (`index.html:11` → `/src/main.jsx`), mounts `App` in `StrictMode`.
- `src/App.jsx` — app root.
- `src/components/ui/button.jsx` — shadcn/Base UI button (`@base-ui/react` + `class-variance-authority` + `cn` from `@/lib/utils`).
- `src/lib/utils.js:4` — `cn(...inputs)` = `twMerge(clsx(...))`, required by all shadcn components.
- `src/index.css` — all design tokens (`:root`/`.dark` with `oklch`), Tailwind theme bridge; fonts: `Press Start 2P` (Google Fonts) + `Geist Variable` (`@fontsource-variable/geist`).
- `public/` — static assets (`favicon.svg`, `icons.svg`).

## Gotchas
- Directory name contains a space (`Typing Speed`) — always quote paths in shell commands.
- No TypeScript despite `@types/react` in devDeps — types are IDE-only; code is `js`/`jsx` with `jsconfig.json` for alias resolution, not `tsconfig.json`.
- `shadcn` is a dependency (not just CLI) due to `shadcn/tailwind.css` import — do not remove.
- `.vscode/settings.json:2` sets `css.lint.unknownAtRules: ignore` for Tailwind at-rules (`@theme`, `@custom-variant`, `@apply`) — preserve it.
- No CI, no tests, no `.github/` — verify manually with `npm run lint && npm run build`.
