# Chelsea Arlyn — Portfolio

Personal portfolio of Chelsea Arlyn, Informatics student at Universitas Bunda Mulia.

**Live:** https://portofolio-chelsea-phi.vercel.app

## Highlights

- Single-page site built with the Next.js App Router
- Scroll-driven and intro animations with GSAP + ScrollTrigger (`@gsap/react`)
- Magnetic buttons, cursor-following decorations (disabled on touch devices)
- Sections: hero, about, experience & recognition, projects, skills, contact
- Respects `prefers-reduced-motion`, keyboard focus styles, Open Graph metadata

## Tech

Next.js 15 · React 19 · GSAP 3 · plain CSS

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The music player tries to autoplay and falls back to its play button when the browser blocks audio.

## Structure

```
app/          layout, page and global styles
components/   one component per section (Hero, About, Highlights, Projects, …)
lib/          GSAP registration and scroll helper
public/       portrait, certificate image, audio
```

## Deploy

Push to GitHub and import the repo in Vercel — no environment variables are needed.
