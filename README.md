# Chelsea Arlyn — Portfolio

Personal portfolio of Chelsea Arlyn, Informatics student at Universitas Bunda Mulia: a rainy night train journey through the mountains.

**Live:** https://portofolio-chelsea-phi.vercel.app

## Highlights

- **Hero:** a night train crossing a viaduct in the rain, with layered mountains, a forest frame, lightning (click the sky) and Chelsea watching from the shore
- **Route:** experience as a train line that scrolls sideways while the train stays put; stations light up as they arrive
- **Projects:** 3D tilt cards with generated mountain scenes, filterable with GSAP Flip
- **Highlights & skills:** achievements as boarding tickets; skills and 15 certifications on a split-flap departure board
- **Contact:** the last stop, with a station sign and an arriving train
- Loader that counts 1–100 % and opens like train doors, raindrops on the About window you can wipe, lantern cursor with ripples, smooth scrolling (Lenis)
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
components/   one component per section plus Rain, Train, WindowRain, Cursor, Loader, MusicPlayer
lib/          content, GSAP setup, smooth-scroll helper, terrain generators
public/       portrait, cut-out photo and certificate image
```

## Deploy

Push to GitHub and import the repo in Vercel. No environment variables are needed.
