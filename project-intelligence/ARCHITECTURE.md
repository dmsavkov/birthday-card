# Architecture

Static three-scene birthday invitation. No backend.

## Decisions

- **Vite + React + Tailwind** (not the workspace Python stack). This is a static card for GitHub Pages.
- **PC-first magazine layout**: each scene is `100svh`. Page 1 hero is ~60% viewport height. Pages 2/3 side videos are **full viewport height** and ~36% width.
- **Phone reflow**: same three videos; side columns become a top ~40svh band (`object-fit: cover`).
- **Videos** live in `public/videos/page{1,2,3}.mp4`. Only the visible scene plays. Sound starts after a click gate; silent looping is an accepted fallback.
- **Copy** is locked in `src/content.ts` (16:00 / 18–19:00+, watermelon on page 2 with a small echo on page 3, no address).
- **Deploy**: GitHub Pages from `main` via `.github/workflows/pages.yml`. `base` is `/birthday-card/`.
