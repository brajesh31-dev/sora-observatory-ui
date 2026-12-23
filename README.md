# Sora Observatory UI

Six original manga chapters built around genuinely functional local geometry models and field notes.

[Live interactive atlas](https://brajesh31-dev.github.io/sora-observatory-ui/)

| Chapter | Folder | Actual local function |
| --- | --- | --- |
| Star Thread | constellation-chart | Ordered fictional coordinate path, SVG links and JSON |
| Orrery Desk | orbit-model | Elapsed-time phase animation and model ellipse |
| Moon Folio | moon-phases | Normalized illuminated fraction and vector terminator |
| Frame Finder | field-view | Geometric angle and invented point inclusion |
| Light Balance | magnitude-compare | Relative flux formula and proportional disk areas |
| Night Ledger | observation-book | Searchable editable notes, reversal and JSON |

Each independent chapter has HTML, CSS, JS, original WebP artwork, README, license and package manifest; the seventh WebP is the original atlas cover. Fictional illustrative models, not actual sky predictions, observing or telescope guidance. Local only, no runtime dependencies or uploads.

Serve the root with a static HTTP server. `npm pack .` or `npm pack ./constellation-chart` creates local archives; not published to the registry. GitHub Pages deployment requires all browser and offline install tests to pass.
