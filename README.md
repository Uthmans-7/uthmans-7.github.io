# uthmans-7.github.io

Personal portfolio of Muhammad Usman. Built with Astro (static output) and Tailwind CSS,
deployed to GitHub Pages at https://uthmans-7.github.io.

## Update content

All text, links and projects live in one file:

```
src/data/portfolio.ts
```

Edit it and save. Things you will most likely change:

- `profile.email`: the contact email shown in the Contact section.
- `featuredProjects[].visual`: the small graphic on each card's face (pipeline, metric,
  waveform, fan-in, trace or vector-table).
- `featuredProjects[].span`: card width on desktop (5, 6 or 7 of 12 columns). Each row should
  add up to 12.
- `featuredProjects[].category`: colour of the dot (`llm` indigo, `infra` cyan, `vision` amber).
- `featuredProjects[].link`: add only for public projects.
- `featuredProjects[].diagram`: `'news-assistant'`, `'ocr'` or `'ai-pulse'` (diagrams live in
  `src/components/diagrams/`).

Other files:

- Social preview image: `public/og.png` (1200×630).
- Favicon: `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png`.

## Run locally

Requires Node 22.23.4 or newer (`.nvmrc` pins Node 22; run `nvm use`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serves dist/ locally
npx astro check   # type-check
```

## Redeploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it
to GitHub Pages. Typical update:

```sh
git add -A
git commit -m "Update portfolio content"
git push
```

Check progress under the repository's **Actions** tab. The site updates a minute or two after
the workflow finishes.
