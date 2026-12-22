# Furqan Saleem Portfolio

Next.js (App Router) and TypeScript. Black and gold, with light and dark themes.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Change the content

- Text, projects, jobs, skills and contact links: `data/portfolio.ts`
- Photo: replace `public/furqan.jpg` (keep the same name)
- Colours: the variables at the top of `app/globals.css`
- Background animation: `.dust` and the `beam`, `glow` and `dust` keyframes in `app/globals.css`; number of specks in `components/GoldDust.tsx`

## Put it online

- **Vercel:** push to GitHub and import the repository. No settings needed.
- **cPanel:** run `npm run build`, then upload everything inside the `out` folder to `public_html`.

The site is set up to run at the root of a domain or subdomain, not in a subfolder.
