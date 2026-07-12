# Portfolio

A minimal, editorial portfolio site built with **React + Vite + Tailwind CSS v4 + Framer Motion**.

## Run it

```bash
npm install
npm run dev
```

## Make it yours

All content lives in **`src/data/content.js`** — name, bio, projects, skills,
socials, and stats. Edit that one file and the whole site updates. The layout
supports 1–4 projects.

Each project row opens its own page at `/work/<slug>` with a demo video,
overview, highlights, and a GitHub button — all driven by the fields on each
project in `content.js`.

**Adding a demo video:** create a `public/videos/` folder, drop your file in
(e.g. `public/videos/coursely.mp4`), and set that project's
`video: "/videos/coursely.mp4"`. YouTube or Vimeo links work too — paste the
normal watch URL and it embeds automatically.

Other things to swap when ready:

- **Project artwork** — cards currently render drawn placeholder mockups
  (`src/components/Mockup.jsx`). Replace with real screenshots by dropping an
  `<img>` into the card in `src/components/Work.jsx`.
- **Portrait** — the gradient block in `src/components/About.jsx` is a
  stand-in for a photo.
- **Page title / meta description** — in `index.html`.
- **Resume** — put `resume.pdf` in the `public/` folder (create it) so the
  nav's Resume link works.

## Deploy

`npm run build` produces a static `dist/` folder — deploy free on Vercel or
Netlify. Because the site uses client-side routing, the host must serve
`index.html` for unknown paths (Vercel and Netlify do this for SPAs
automatically or with a one-line redirect rule; plain GitHub Pages needs a
404.html workaround).
