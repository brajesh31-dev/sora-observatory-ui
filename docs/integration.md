# Standalone integration and exact event contracts

Find an existing model via [source catalog](../README.md#six-chapters). Source scripts operate specific DOM IDs with native markup, CSS, SVG and local assets. They do not export one common custom-element API. Use actual chapter HTML and compatible markup, or isolated same-origin frame to prevent duplicated IDs/global collisions. Frame isolation is not a security guarantee for untrusted source.

```html
<iframe src="../constellation-chart/index.html" title="Star Thread fictional chart" loading="lazy"></iframe>
```

Example URL is relative to docs/; adjust to consumer location. Events bubble within their chapter document, not across iframe by default. Source emits on render/init/reset and some animation updates as well as inputs, so events are model observations, not proof of an authorized transaction.

| Source | Bubbling event | Actual detail |
|---|---|---|
| [Star Thread](../constellation-chart/constellation-chart.js) | sora-chart-change | stars (ordered copied IDs only) |
| [Orrery Desk](../orbit-model/orbit-model.js) | sora-orbit-change | phase, loops, period, shape, running |
| [Moon Folio](../moon-phases/moon-phases.js) | sora-phase-change | phase, illuminatedFraction, label |
| [Frame Finder](../field-view/field-view.js) | sora-frame-change | horizontal, vertical, visible |
| [Light Balance](../magnitude-compare/magnitude-compare.js) | sora-magnitude-change | a, b, ratio |
| [Night Ledger](../observation-book/observation-book.js) | sora-ledger-change | count (all current entries, not note contents) |

## Model-specific state and export

Chart stars are copied ordered unique IDs only, not coordinates. Render's path text and SVG links use the same fixed chart point coordinates; repeat click on selected ID rejects, undo removes last, clear empties. The explicit download JSON contains name (trim/fallback Untitled), a coordinateSystem string identifying fictional 400×300 chart pixels, and actual ordered chosen objects with ID/x/y; no real celestial coordinates.

Orrery phase is normalized fraction of cycle; loops increments on elapsed wrap, period is selectable seconds, shape circle/ellipse, running boolean. Manual slider pauses first and then sets new phase; reset restores model baseline. This is centered visual geometry, not orbit computation. Moon phase fraction is normalized cycle, illumination is fraction 0..1 and label nearest source preset naming; not actual calendar or observation. Frame View returns abstract horizontal and vertical model angles and included invented-point count, not measurement or field instrument guidance. Magnitude returns fictional a/b inputs and exact relative A/B flux ratio, not measured luminosity.

Night Ledger count reports total current records, not search-visible pages or contents. Editing preserves record ID; remove pushes entry/index onto undo history, undo restores previous relative position. Search is substring across local title/category/date/note; the explicit JSON export always contains all current entries, including filtered ones, with journal descriptor plus id/title/category/date/note. Use synthetic notes, inspect file and don't share private contents. Reload discards in-memory notes.

Current source manifests contain WebP; code-only candidates omit art/media/gallery/full illustrated demo and require compatible actual markup. No real npm availability. No actual telescope/instrument deployment, real sky predictions, location tracking or audio generation/playback. See [privacy](privacy.md), [testing](testing.md), [release planning](release-planning.md).
