---
name: our-story-webp-assets
description: Optimize image assets for the /Users/lapuda/code/our-story travel-memory site. Use when adding, replacing, downloading, or wiring project photos, cutouts, transition images, backgrounds, OSS photos, city folders under public/photos, or any image referenced from src/data/trips.ts, src/App.tsx, or src/styles.css. Enforces WebP compression before use, original-file archiving, stable optimized paths, and local-only validation unless deployment is explicitly requested.
---

# Our Story WebP Assets

## Core Rules

- Never reference a new PNG/JPG/JPEG directly from app code or CSS. Compress it to WebP first.
- Put optimized images under `public/photos/optimized/<group>/`.
- Move original large raster files out of `public` to `photos-original/local/<group>/` after a successful optimized copy exists.
- Use stable ASCII filenames for optimized assets. Normalize spaces, Chinese names, parentheses, and temporary screenshot names.
- Keep videos as videos unless the user asks to convert them.
- Do not deploy. Run only local validation unless the current user message explicitly asks for deployment.

## Compression Defaults

- Gallery and trip photos: width `1000`, quality `78`.
- Timeline cutouts and transition images with transparency: width `900`, quality `82`.
- Large backgrounds: width `1600`, quality `78`.
- Small decorative transparent overlays such as tape/stickers: width `760`, quality `82`.
- Use WebP with alpha preserved for transparent PNGs.

## Workflow

1. Inspect incoming files with `find`, `ls -lh`, `file`, and when useful `sips -g pixelWidth -g pixelHeight`.
2. Choose the destination group matching the project folder, for example `changsa`, `chongqing`, `oss`, or `intro-bg`.
3. Compress using `scripts/optimize_to_webp.sh` when possible, or equivalent `cwebp` commands.
4. Move originals to `photos-original/local/<group>/` only after successful compression.
5. Update app references to use `/photos/optimized/.../*.webp`.
6. For new trips, add optimized paths in `src/data/trips.ts`; use `timelineImage` for time-axis cutouts and `transitionImage` for click animations.
7. Run `rm -rf dist && npm run build`.
8. Summarize compressed sizes, changed paths, and validation result.

## Script

Use:

```bash
/Users/lapuda/.codex/skills/our-story-webp-assets/scripts/optimize_to_webp.sh \
  --src public/photos/<group> \
  --out public/photos/optimized/<group> \
  --archive photos-original/local/<group> \
  --width 1000 \
  --quality 78 \
  --move-originals
```

For one file, pass the file path as `--src`.

## Naming

- Use lowercase descriptive suffixes for special assets:
  - `*-1000.webp` for normal photos
  - `*-900.webp` for transparent cutouts and transitions
  - `photo-wall-bg.webp` for backgrounds
  - `photo-wall-tape.webp` for decorative overlays
- Keep a helper function in `src/data/trips.ts` when a city has many files:

```ts
const changsaPhoto = (name: string) => `/photos/optimized/changsa/${name}-1000.webp`;
```
