# Portfolio

A full-stack developer portfolio built with React, Vite, and Tailwind CSS. No backend needed — fully static.

## Setup

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Before you deploy — edit these

1. **`src/components/Contact.jsx`** — replace `your.email@example.com`, GitHub, and LinkedIn links.
2. **`src/components/Hero.jsx`** — replace the `Github`/`Linkedin`/`Mail` link hrefs (the `#` icon links near the buttons).
3. **`src/components/Projects.jsx`** — replace the 3 sample projects with your real projects (name, description, tags, live/code links).
4. **`index.html`** — update the `<title>` and meta description with your name.
5. (Optional) **`public/favicon.svg`** — replace with your own icon.

## Deploy to Vercel

### Option A — via GitHub (recommended)
1. Push this folder to a new GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite — click **Deploy**. Done.

### Option B — drag and drop (no git)
1. Run `npm run build` locally.
2. Go to [vercel.com/new](https://vercel.com/new) and drag the `dist/` folder onto the page.

### Option C — Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts (it auto-detects the Vite framework).

## Tech stack
- React 18 + Vite
- Tailwind CSS
- lucide-react (icons)
- Pure static — no backend, no env vars required
