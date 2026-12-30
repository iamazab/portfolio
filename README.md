# Mohamed Azab, Portfolio

Personal portfolio for Mohamed Azab, a Senior Software Engineer based in Cairo, Egypt, working remotely. The site covers his work on AI agents, Model Context Protocol (MCP) servers, voice hiring systems, and full-stack TypeScript products.

Live site: https://iamazab.vercel.app

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4 with a small set of design tokens in `app/globals.css`
- Instrument Serif for display type, Inter for UI, JetBrains Mono for labels
- No animation library: reveals, counters, the scroll progress bar and the section tracker are a few lines of `IntersectionObserver` and `requestAnimationFrame` in `components/motion.tsx`

## Design notes

- Light and dark themes from one set of CSS variables, chosen from the system preference and remembered in `localStorage`. The theme is applied before first paint, so there is no flash.
- On mobile the site behaves like an app: a floating tab bar with the active section marked, safe-area padding, large tap targets, and case studies that expand in place.
- Motion is short and quiet: 16px reveals, staggered by `--d`, all of it disabled under `prefers-reduced-motion`.
- Type and colour are checked for contrast; body copy sits at 8:1 and labels at 4.5:1 or better.

## Contents

- Project summaries with real results, including 140+ MCP tools and response time cuts of 40 to 60%
- Skills, career history, about section and contact details
- Printable resume at `/resume` (`Save as PDF` uses the browser print dialog)
- SEO metadata, Open Graph image, JSON-LD Person schema, sitemap, robots and a web manifest

## Develop

```bash
npm install
npm run dev
```

## Deploy

Import this repository into Vercel with the Next.js framework preset. Set `NEXT_PUBLIC_SITE_URL` to the production URL so canonical, Open Graph and sitemap URLs match the live domain.

## Contact

- Email: mouu7amed@gmail.com
- GitHub: https://github.com/iamazab
- LinkedIn: https://linkedin.com/in/iamazab
