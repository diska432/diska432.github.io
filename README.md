# Portfolio

My portfolio website featuring my education, experience, projects and more! Check it out `:)`

The live site is `https://diska432.github.io/`. `master` holds the React + TypeScript source. GitHub Actions builds the site and deploys it to Pages.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

`npm run build` writes a prerendered static site to `dist/`. Confirm `dist/index.html` contains the page content and does not contain `/portfolio/`.

## Publish

1. Push source commits to `master`.
2. In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
3. Wait for the **Deploy to GitHub Pages** workflow to finish.
4. Open the live URL and confirm the CSS request returns 200.

The `base` in `vite.config.ts` must match the path Pages serves. This site is served at `/`, so `base` is `/`.
