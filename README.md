# Sairam Ajja — Portfolio

A 3D React-based portfolio website showcasing my work as a Data Analyst.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **Tailwind CSS v4**
- **Framer Motion**
- **AOS (Animate on Scroll)**

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## Build

```bash
npm run build
```

## Deploy to Vercel

### Option A — Vercel Dashboard (Recommended)

1. Push **only the `portfolio-standalone` folder** contents to your GitHub repo root  
   *(your repo root should have `package.json`, `index.html`, `src/`, etc.)*
2. Go to [vercel.com](https://vercel.com) → New Project → Import your GitHub repo
3. Vercel auto-detects Vite — no extra settings needed
4. Click **Deploy**

### Option B — If your repo root IS the parent folder

In Vercel project settings → **Root Directory** → set to `portfolio-standalone`

## GitHub Pages (alternative)

Not recommended for React SPA — use Vercel or Netlify instead for proper routing support.
