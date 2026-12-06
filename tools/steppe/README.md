# Peoples of the Steppe — page generator

Source for the standalone bilingual (English / Chinese) explainer at `/steppe/`.
The route lives in `src/pages/steppe/index.astro`; its markup and styles in
`src/steppe/body.html` and `src/steppe/steppe.css` are generated here. Edit these
sources and regenerate rather than editing the output by hand.

## Files

| File | Contents |
| --- | --- |
| `build.mjs` | Renders the page. `TARGET=site` writes the site version; with no target it writes a self-contained `index.html` |
| `content.mjs`, `content_en.mjs` | Language trees, timeline, people cards and glossary (Chinese / English) |
| `mapdata.mjs`, `mongol.mjs`, `shapes.mjs` | Map topics, campaigns, khanates, places and rough polity outlines |
| `prose.mjs`, `style.mjs` | Long-form section text and page CSS |
| `proj.mjs` | Lambert conformal conic projection shared by the map and the coastline |
| `make-land.mjs`, `land-path.txt` | Natural Earth 1:50m land, projected and clipped to the map frame |
| `fallback.mjs` | Hand-drawn coastline used only by the self-contained version |

## Regenerate the site version

```bash
cd tools/steppe
TARGET=site OUT=../../src/steppe node build.mjs
```

Then run `npm run validate` from the repository root as usual.

## Rebuild the coastline (only if `proj.mjs` changes)

`land-path.txt` is derived from Natural Earth (public domain) through
`world-atlas@2.0.2` (ISC). Install `world-atlas@2.0.2` and `topojson-client@3.1.0`
into any scratch directory, then:

```bash
node make-land.mjs /path/to/scratch/node_modules
```

The site version makes no third-party requests: fonts come from the local
`@fontsource` packages and the coastline is inlined at build time.
