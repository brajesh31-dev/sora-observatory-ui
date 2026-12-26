# Architecture

At audited source 701862c there are six independent chapter folders, 60 tracked paths, seven original WebP and one root source manifest. Static browser UI with no backend or external runtime dependency. Original artwork and standalone markup are part of the local gallery/source, not the proposed code-only distribution.

| Path | Responsibility |
|---|---|
| [index.html](../index.html) | Root illustrated atlas/index and selected preview |
| [gallery.js](../gallery.js) | Six chapter records, native cards, search, selected iframe and focus/resize |
| [gallery.css](../gallery.css) | Editorial atlas layout |
| [package.json](../package.json) | Exact umbrella source membership |
| [tools/verify-all.cjs](../tools/verify-all.cjs) | Seven browser test scripts |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Existing source-review archive installs |
| [Pages workflow](../.github/workflows/gallery.yml) | Hosted gates and main Pages stage/deployment |

The gallery generates cards from explicit metadata using literal text and image path. A single same-origin iframe loads the selected chapter, updates heading, description, direct link, pressed state, scroll and focus. Reduced motion uses instant gallery scroll. Search case-normalizes and trims the metadata query, hides unmatched cards and reports count, does not change the current chapter model. ResizeObserver resets on iframe load to fit the new main/body, image load and resize. Standalone page sees same source behavior.

```mermaid
flowchart LR
 U[Native user input] --> M[Abstract educational local model]
 M --> D[Text count/status and actual native inputs]
 M --> V[Geometry and illustrated scene]
 M --> E[Bubbling sora event]
 M --> X[Explicit local JSON export where implemented]
```

Component JS queries document-specific markup IDs rather than a generic custom-element class. Isolated iframe/standalone documents avoid duplicate IDs; they are not security guarantees against untrusted code. Formula results explain only supplied fictional model. No real star catalog, measured sky, instrument guidance, navigation or astronomy service.

Star Thread and Night Ledger build JSON from actual local model, via Blob and download anchor, not from visual screenshots. Chart event emits only copied IDs; journal event emits only count. Remaining events contain model metadata. Downloaded content requires explicit action and can include user text. Preserve source/art/notices, no audio/media output. Existing workflow tests browser and source archives, stages artwork-bearing gallery and deploys main; separate original-code artifacts reviewed independently. See [integration](integration.md), [testing](testing.md) and [release planning](release-planning.md).
