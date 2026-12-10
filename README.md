# Chelsea Arlyn — Portfolio

Personal portfolio of Chelsea Arlyn, Informatics student at Universitas Bunda Mulia, themed as a night climb to a mountain summit.

**Live:** https://portofolio-chelsea-phi.vercel.app

## Highlights

- **Hero:** layered SVG mountains with pointer and scroll parallax, twinkling stars, shooting stars (click the sky), fireflies that gather around the cursor, and a name that sinks behind the ridges as you scroll
- **Journey:** a trail that draws itself while you scroll, with a hiker marker and checkpoints
- **Projects:** 3D tilt cards with generated mountain scenes, filterable with GSAP Flip
- **Skills:** constellations that light up on hover or keyboard focus
- **Contact:** night turns into dawn as you reach the summit
- Firefly cursor, smooth scrolling (Lenis), a climbing intro loader
- Music: "About You" by The 1975 through Spotify's official embed. No audio file is hosted, and the embed loads only when the visitor opens the player
- Respects `prefers-reduced-motion`, works with the keyboard, mobile menu, Open Graph metadata

## Tech

Next.js 15 · React 19 · GSAP 3 (ScrollTrigger, Flip) · Lenis · plain CSS · procedurally generated SVG

## Editing content

All text lives in [`lib/content.js`](lib/content.js): profile, journey checkpoints, projects (with filters) and skill constellations.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/          layout, page, global styles, icon
components/   one component per section plus NightSky, Fireflies, Topo, Cursor, Loader, MusicPlayer
lib/          content, GSAP setup, smooth-scroll helper, terrain generators
public/       portrait and certificate image
```

## Deploy

Push to GitHub and import the repo in Vercel. No environment variables are needed.
