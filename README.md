# Iskander Dauletov

Portfolio site. One drawing sheet: intro, experience, projects, and how to get in touch.

Live URL, once GitHub Pages is publishing from Actions: https://diska432.github.io/portfolio/

## Develop

```sh
npm install
npm run dev
```

The dev server uses the `/portfolio/` base path, same as production.

## Build

```sh
npm run build
npm run preview
```

## Deploy

Pushes to `master` run `.github/workflows/deploy.yml` and publish to GitHub Pages.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The résumé the site serves is [`public/Resume.pdf`](public/Resume.pdf). Replace that file when the résumé changes.

## Stack

Astro, TypeScript, and static content collections. No client framework.
