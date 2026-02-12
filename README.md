# Hatim Dyaz — Portfolio (React + Vite + Tailwind)

A clean, skills-first developer portfolio: projects, servers, automation, and problem-solving.
No job history section by design.

## Quick start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Customize

- Profile info: `src/data/profile.ts`
- Projects: `src/data/projects.ts`
- Replace screenshots:
  - Put images in `public/` (e.g. `public/project-budget.png`)
  - Update `src/data/projects.ts` to reference them (optional).

## Deploy

### Netlify / Vercel
- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages
1. In `vite.config.ts`, set:
   ```ts
   export default defineConfig({ base: '/YOUR_REPO_NAME/', plugins: [react()] })
   ```
2. Build and deploy `dist/` using your preferred method (actions, gh-pages, etc.).

## Notes
- Dark/light toggle is stored in `localStorage`.
- Contact form is frontend-only and opens the user's email client via `mailto:`.
