# Algen Industries — Solutions Website

Static site served by GitHub Pages.

## Pages

| File | URL | Content |
|---|---|---|
| `index.html` | `/` | Solutions overview (home) |
| `technologies.html` | `/technologies.html` | Technologies |
| `wastewater.html` | `/wastewater.html` | Wastewater solution |

## Structure

- `assets/` — photography and logos used by the pages
- `_ds/` — Broadsheet design-system bundle (CSS + JS tokens)
- `support.js`, `image-slot.js` — client-side runtime that renders the `<x-dc>` page bodies
- `screenshots/`, `uploads/` — source and reference material

## Notes

- `.nojekyll` is required. Without it GitHub Pages runs Jekyll, which strips
  directories beginning with an underscore — that would silently remove `_ds/`
  from the published site and every page would render unstyled.
- The pages are rendered client-side by `support.js`, which loads React from
  unpkg.com at runtime. They must be served over HTTP; opening them via
  `file://` will not work.
