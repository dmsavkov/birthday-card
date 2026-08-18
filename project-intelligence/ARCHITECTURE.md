# Architecture

Static three-scene birthday invitation. No backend.

## Decisions

- **Vite + React + Tailwind** (not the workspace Python stack). This is a static card for GitHub Pages.
- **Horizontal scenes**: `scroll-snap-type: x mandatory`, native scrollbar hidden, mouse wheel mapped to `scrollLeft`. Bottom-centered dots + `← свайп →`.
- **Page 1**: ~58% hero on desktop with a paper gradient fade (no hard ink line). Clouds/birds are CSS loops. Opening stamp animates in place; it does not block the page.
- **Pages 2–3**: `42% | 58%` grid, no gap. Illustration lives in a centered `9/16` paper stage (`max-height ~88%`) with ink border and inner shadow. Videos `object-fit: contain` so the watermelon is not cropped.
- **Motion**: videos autoplay muted on the active scene. SVG/CSS overlays add smoke, ticker, bounce, steam, flicker, falling suits. Sound unmutes after the stamp. Page 2/3 video src loads when the scene is active.
- **Copy** in `src/content.ts`: 16:00 / 18–19:00+, watermelon on page 2 only, 5 compact notes per list, no address.
- **Phone**: same horizontal snap; stage stacks on top at ~36svh; notes stay 88% width. No blocking gate.
- **Deploy**: GitHub Pages from `main` via `.github/workflows/pages.yml`. `base` is `/birthday-card/`.
