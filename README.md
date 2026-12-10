# Chelsea Arlyn — Portfolio

Personal portfolio of Chelsea Arlyn, Informatics student at Bunda Mulia University: a rainy night train journey through the mountains.

**Live:** https://chelsearlyn.vercel.app

## Highlights

- **Hero:** a night train crossing a viaduct in the rain, with layered mountains and a forest frame; click the sky for lightning
- **About:** portrait behind a rainy window you can wipe, stats and strengths
- **Route:** separate lines for education, organisations, competitions and work, ridden by scrolling sideways
- **Highlights:** achievements as boarding tickets
- **Skills & certifications:** split-flap departure boards; each certificate links to its credential
- **Projects:** real screenshots of each site, filterable
- **Contact:** a station platform with an arriving train, plus a link to the ATS CV (`cv/cv.html`, built to `public/cv-chelsea-arlyn.pdf` with `python cv/build.py`)
- **Day / night:** a toggle in the nav switches between the rainy night train and a green countryside by day (sun, birds, butterflies, drifting seeds); the choice is remembered
- **Music:** "About You" by The 1975 through YouTube's official embed, starting by itself at the "I miss you on a train" line (sound comes on with the first click if the browser blocks it)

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
