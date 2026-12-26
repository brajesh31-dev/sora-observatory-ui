# Sora Observatory UI

**An independent fictional mountain-observatory manga atlas by Brajesh Kumar.** Six existing local controls turn an ordered chart, tabletop orrery, moon folio, drawn field frame, light comparison and night journal into actual native browser interaction. Original character-led illustrations and tactile editorial geometry reinforce real model state rather than decorative dashboard panels.

[Interactive atlas](https://brajesh31-dev.github.io/sora-observatory-ui/) · [Design](DESIGN.md) · [Developer documentation](docs/README.md)

![Original observatory atlas cover](art/observatory-cover.webp)

## Contents

- [Current source](#current-source)
- [Six chapters](#six-chapters)
- [Reading the models](#reading-the-models)
- [Get started](#get-started)
- [Local source packages](#local-source-packages)
- [Integration and accessibility](#integration-and-accessibility)
- [Verification and local export](#verification-and-local-export)
- [Privacy and security](#privacy-and-security)
- [Maintenance and rights](#maintenance-and-rights)

## Current source

| Audited baseline 701862c | Count |
|---|---:|
| Existing complete chapter folders | 6 |
| Root umbrella source manifest | 1 |
| Local original WebP illustrations including cover | 7 |
| Baseline tracked paths | 60 |
| New controls in current maintenance | 0 |
| Public npm availability asserted | 0 |

Source, chapter names, markup, visual gallery and artwork remain unchanged in this documentation enhancement. The current source census is not a new hosted Pages or release claim. Existing artwork-bearing source-review packages are separate from independently reviewed original-code-only artifacts; no artwork/media included in proposed release and no actual npm submission.

## Six chapters

| Chapter | Actual local behavior | Standalone | Usage |
|---|---|---|---|
| Star Thread | Choose ordered fictional chart points, draw SVG links, undo/clear and JSON export | [Demo](constellation-chart/index.html) | [Guide](constellation-chart/README.md) |
| Orrery Desk | Normalized elapsed-time phase around a centered circle/ellipse, period, pause/reset | [Demo](orbit-model/index.html) | [Guide](orbit-model/README.md) |
| Moon Folio | Normalized illustrative cycle and matching illuminated fraction/geometric terminator | [Demo](moon-phases/index.html) | [Guide](moon-phases/README.md) |
| Frame Finder | Abstract centered horizontal/vertical model frame, point inclusion on invented chart | [Demo](field-view/index.html) | [Guide](field-view/README.md) |
| Light Balance | Invented magnitude comparison, relative flux A/B and proportional disk-areas | [Demo](magnitude-compare/index.html) | [Guide](magnitude-compare/README.md) |
| Night Ledger | Create/search/edit/remove local notes, undo removal, export full current journal JSON | [Demo](observation-book/index.html) | [Guide](observation-book/README.md) |

## Reading the models

![Original star cartographer scene](constellation-chart/assets/star-cartographer.webp)

The drawing symbolizes a mathematical or editorial task. Star Thread connects distinct invented chart buttons by SVG lines, keeping selection order. Orrery Desk advances a normalized model phase with elapsed browser time; selectable circle or ellipse is centered and illustrative, not gravity. Moon Folio relates geometric illuminated fraction to an abstract normalized cycle. Frame Finder displays a calculated centered model rectangle and fictional points included; it is not a guide to instruments, telescope use or field deployment. Light Balance compares invented magnitude values using relative flux and proportional areas. Night Ledger stores actual local notes.

![Original moon observer](moon-phases/assets/moon-observer.webp)

Models are pedagogical and fictional. No real star catalog, celestial coordinates, measured sky data, gravitational dynamics, today's phase, location tracking, prediction or observing advice. Do not apply these visuals to real field instruments or infer scientific, safety or equipment applicability. Source formulas describe existing educational model geometry only. See [DESIGN](DESIGN.md), [motion](docs/motion.md) and [privacy](docs/privacy.md).

## Get started

Use authorized source and a local static server; no external frontend runtime dependency.

```sh
git clone https://github.com/brajesh31-dev/sora-observatory-ui.git
cd sora-observatory-ui
python -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/ for the searchable atlas with one selected interactive iframe, or http://127.0.0.1:8000/constellation-chart/index.html to review standalone. Stop server after use. All six chapters own independent HTML, CSS, JavaScript, original WebP, README, license and source manifest.

```text
sora-observatory-ui/
  index.html, gallery.css, gallery.js
  art/                         original atlas cover
  constellation-chart/
    index.html, constellation-chart.js, constellation-chart.css
    assets/                    dedicated scene WebP
    README.md, LICENSE, package.json
  <five other standalone model chapters>
  tools/                       seven browser tests and archive checker
  docs/                        developer and maintenance guides
```

## Local source packages

Current source archive manifests contain artwork, not a separate original-code-only release. Commands inspect authorized existing source locally; planned names do not imply public npm availability.

| Chapter | Local source pack command |
|---|---|
| Star Thread | `npm pack ./constellation-chart --offline --ignore-scripts` |
| Orrery Desk | `npm pack ./orbit-model --offline --ignore-scripts` |
| Moon Folio | `npm pack ./moon-phases --offline --ignore-scripts` |
| Frame Finder | `npm pack ./field-view --offline --ignore-scripts` |
| Light Balance | `npm pack ./magnitude-compare --offline --ignore-scripts` |
| Night Ledger | `npm pack ./observation-book --offline --ignore-scripts` |
| Umbrella source | `npm pack . --offline --ignore-scripts` |

A local source archive may be inspected and installed into an authorized disposable consumer using `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. No actual npm submission. Proposed code-only artifacts are separate and exclude illustration/media and full gallery markup, with exact eligible source reviewed and compatible consumer markup provided. See [release planning](docs/release-planning.md).

## Integration and accessibility

Each script enhances specific standalone DOM IDs, not a universal custom element API. Use actual source markup and isolated documents for independent instances. Bubbling sora events report specific local metadata: chart ID path, phase/period/loops, normalized illuminated fraction, abstract frame angle/count, model flux ratio and journal entry count. The event does not carry exported chart coordinates or journal text; actual explicit local JSON download does. [Integration](docs/integration.md) names exact detail fields.

Preserve native keyboard targets, visible focus, actual selected and disabled states, textual value/status, and reverse/reset. A rendered SVG is a visual companion to actual local state. Chart point buttons and path text should agree; moon shape and fraction, field point inclusion and count, flux ratio and winner labels provide text alternatives. At narrow widths check readable typography and native targets. Reduced motion removes nonessential visual movement without making model state uninspectable. [Accessibility](docs/accessibility.md).

## Verification and local export

The existing [verify-all](tools/verify-all.cjs) checks exactly seven browser scripts: six chapters plus gallery. Existing [archive checker](tools/verify-pack.sh) validates root+six artwork-bearing source archives offline. [Pages workflow](.github/workflows/gallery.yml) installs pinned Playwright, runs browser/archive gate, stages source and deploys main after success. This documentation lists actual tests and expected output, not a new hosted result.

Star Thread downloads the current ordered fictional chart JSON with a user title/default, explicit fictitious pixel coordinate system and chosen point objects. Night Ledger downloads all current entries regardless of search filter with journal title; not only current visible pages. Both are local explicit downloads. Inspect outputs using fictional sample values before sharing. No audio generation/playback or media output from this enhancement. [Testing](docs/testing.md) explains model-specific assertions and evidence.

## Privacy and security

No actual location, telescope/instrument, observed sky, astronomical prediction, tracking or field guidance. Chart coordinates are fictitious. Journal entries may be user-entered private notes; they are in-memory, reset on reload and included only in explicit local file export. Entry-count event does not transmit content. Use synthetic observations when testing and avoid private notes, exact real locations or identifying dates in issue reports. See [privacy](docs/privacy.md), [SECURITY](SECURITY.md).

## Maintenance and rights

Existing MIT original code notice [LICENSE](LICENSE) retains attribution. Original generated scenes are distinct fictional artwork, not real star photographs or copied franchise characters. Preserve all six controls and seven visuals. No separate art/media in proposed original-code-only artifacts, no new component, audio or npm actual submission. Independently verify exact artifact eligibility and actual release/Pages evidence.

- [CONTRIBUTING](CONTRIBUTING.md), [SUPPORT](SUPPORT.md), [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — genuine scoped changes and respectful review.
- [CHANGELOG](CHANGELOG.md), [governance](docs/governance.md) — truthful scope and evidence.
- [Developer guide](docs/README.md) — actual source contracts, testing and release boundaries.

## Installable original-code previews

See the [distribution guide](docs/DISTRIBUTION.md) for all six individual install commands, umbrella entry points, exact archive verification and explicit public npm staging deferral. The original illustrated fictional-observatory gallery remains separate. Public availability is asserted only after verification.

### Verified v0.1.0 original-code distribution

Six original fictional-observatory controls and their umbrella are now verified public through GitHub Packages. [Seven named prereleases](https://github.com/brajesh31-dev/sora-observatory-ui/releases) have all 21 attachments verified. [Publication run](https://github.com/brajesh31-dev/sora-observatory-ui/actions/runs/51978236205) · [Durable archive inventory](docs/STAGING-INVENTORY.md) · [Distribution guide](docs/DISTRIBUTION.md). Fourteen public npm archives remain stage-ready only, none submitted. Original source and artwork remain unchanged; CDN byte verification remains unverified.
