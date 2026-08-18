# Architecture

Static three-scene birthday invitation. No backend.

## Decisions

- **Vite + React + Tailwind** (not the workspace Python stack). This is a static card for GitHub Pages.
- **PC-first magazine layout**: each scene is `100svh`. Page 1 hero is ~58% viewport height with a paper fade into type. Pages 2/3 side videos are **full viewport height** (~36% width), inset in a stamped paper stage — not a hard 1px crop.
- **Phone reflow**: same three videos as a top ~32svh framed band; notes are compacted (`line-clamp`, 88–92% width) so a scene fits without inner scroll.
- **Videos** live in `public/videos/page{1,2,3}.mp4`. Preload links start immediately. A blob fetch (page 1 first, then 2+3) runs behind the cover stamp. Tapping **Открыть приглашение** waits until page 1 is in memory (25s fallback), then fades in. Only the visible scene plays; sound unmutes after that click. Silent looping is an accepted fallback.
- **Copy** is locked in `src/content.ts` (16:00 / 18–19:00+, watermelon on page 2 with a one-line echo on page 3, no address).
- **Deploy**: GitHub Pages from `main` via `.github/workflows/pages.yml`. `base` is `/birthday-card/`.
