# Original code-only distribution and verification

## Original illustrated observatory source, separate archives

Sora Observatory contains six original independent native browser controls and seven original WebP illustrations. All six original runtime/style paths and independently authored event-detail declarations qualify for the limited original-code-only archive under the original MIT software notice. The illustrated gallery, standalone markup, separate artwork, recordings, fonts or external media are excluded. The original source and visual layout remain unchanged.

The controls are fictional educational geometry and local journal tools, not a real astronomical data service, ephemeris, navigation tool, measurement or optical instrument guide. The chart draws from fictional normalized points, the orbit model uses elapsed local model time, the lunar control uses normalized illumination geometry, field viewing is a mathematical exercise, relative light uses invented input magnitudes, and observations are local notes. No real sky or user location data is fetched. JSON file exports serialize existing local chart/journal inputs; they do not purport to be observations. Use synthetic examples, review local notes before sharing.

## Exact preview scope

| Destination | Scope | Archive count |
|---|---|---:|
| GitHub Packages | @brajesh31-dev | 7 |
| Named preview releases | This repository | 7 |
| Personal npm, stage-ready only | @brajesh31 | 7 |
| Organization npm, stage-ready only | @brajesh31-dev | 7 |

Version 0.1.0 was verified public on GitHub Packages only. Confirm exact versions and scope visibility before installing. GitHub Packages and the public npm registry are distinct even for identical scope names. Public npm submissions remain deferred.

| Component and source guide | Umbrella subpath | Individual GitHub Packages install |
|---|---|---|
| [Star Thread](../constellation-chart/README.md) | `./constellation-chart` | `npm install @brajesh31-dev/sora-constellation-chart@0.1.0 --registry=https://npm.pkg.github.com` |
| [Orrery Desk](../orbit-model/README.md) | `./orbit-model` | `npm install @brajesh31-dev/sora-orbit-model@0.1.0 --registry=https://npm.pkg.github.com` |
| [Moon Folio](../moon-phases/README.md) | `./moon-phases` | `npm install @brajesh31-dev/sora-moon-phases@0.1.0 --registry=https://npm.pkg.github.com` |
| [Frame Finder](../field-view/README.md) | `./field-view` | `npm install @brajesh31-dev/sora-field-view@0.1.0 --registry=https://npm.pkg.github.com` |
| [Light Balance](../magnitude-compare/README.md) | `./magnitude-compare` | `npm install @brajesh31-dev/sora-magnitude-compare@0.1.0 --registry=https://npm.pkg.github.com` |
| [Night Ledger](../observation-book/README.md) | `./observation-book` | `npm install @brajesh31-dev/sora-observation-book@0.1.0 --registry=https://npm.pkg.github.com` |


Once the exact version is confirmed public, the umbrella command is `npm install @brajesh31-dev/sora-observatory-ui@0.1.0 --registry=https://npm.pkg.github.com`. For the [Star Thread fictional constellation chart](../constellation-chart/README.md), after preparing the native markup:

```js
import "@brajesh31-dev/sora-observatory-ui/constellation-chart";
import "@brajesh31-dev/sora-observatory-ui/constellation-chart/style.css";
```

These modules enhance specific existing light DOM after its documented root exists; no custom-element registration, generic mount, framework runtime or arbitrary duplicate IDs is provided. Import JavaScript once and use a compatible bundler for stylesheet imports or load CSS through documented paths. Individual packages export their root module and stylesheet. Event detail declarations describe the real bubbling event shape, not a runtime export or setter. Supply consumer-owned images if host markup requires them. No bundled illustrated gallery assets are needed by the runtime files.

## Reproducible archive evidence

Use Node 24.24.0 and npm 11.21.3. Choose fresh output directories and substitute the exact reviewed main commit for EXACT_SHA.

```sh
node tools/prepare-code-only.mjs . /tmp/sora-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/sora-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/sora-github brajesh31-dev github EXACT_SHA
```

The builder validates six source paths, original MIT licenses and manifest names; hashes the JS/CSS/event declaration bytes against the reviewed roster; excludes unlisted and external media references; then packs with npm offline and scripts disabled. Exact tar entries, SHA-256, npm SHA-1 and integrity are recorded. The installed consumer checks the same original bytes in both umbrella and standalone layouts. Do not confuse original source-review packs that include artwork with the code-only previews.

The hosted archive workflow uses original local markup and its art only as test fixtures. The new source contract runner checks all six source-specific event contracts, 25 native interactions, 30 emitted snapshots and three intentional no-event checks, including the orbit model's sequential snapshots. Mathematical floating-point fields from trigonometric/exponent calculations use a bounded 1e-12 tolerance; state labels, flags, structure and event counts are exact. Installed mode verifies the actual JavaScript and CSS response bytes against installed packages. The separate original regression suite checks all six controls and gallery, including local fictional chart and journal output. No audio generation or playback occurs.

## GitHub release and Pages

The manual GitHub-only publication workflow requires exact-main gallery/Pages, documentation/type and archive gates. Confirm the enabled default CodeQL analysis and actual current findings. Seven named preview releases target the verified SHA (six independently named component releases plus umbrella v0.1.0). Every release attaches the exact tarball, evidence and checksum. Verify each actual public package and release attachment size and digest; reconcile partial results before retrying any release.

The source-preserving Pages deployment adds canonical and social metadata, a seven-route sitemap, robots and noindex 404 output. It does not change the component source or visuals. All current gallery controls are retained even if a future distribution boundary changes.

## npm staging remains deferred

Public npm release is distinct from this GitHub-only workflow. The owner requested deferral because of staging reservations. No public npm submission occurs. When explicitly resumed, rebuild the exact reviewed version and compare durable hashes in a fresh directory, submit only through the official staged workflow within available capacity, and let the owner complete approval and required 2FA. Never bypass reservation limits or conflate an archive with a published package.

## Privacy and responsible use

Journal data is local user text; exports contain notes and chart values, not externally verified astronomical observations. Use fictional values or authorized source data only. Review exports before sharing and avoid sensitive identifying details. [Security](../SECURITY.md) · [Privacy](privacy.md) · [Integration](integration.md) · [Testing](testing.md) · [Governance](governance.md). Original software and event declarations retain MIT notices; this archive does not relicense separate artwork, media, or third-party data. Hash checks establish byte identity, not real-world correctness.

## Verified publication

Exact source commit `4100f27324eb8e13c4e8690d1e3c87e7bc49a6d5` passed all four hosted gates. Seven public GitHub Packages and seven separately named prereleases were verified, all 21 archive/evidence/checksum attachments matching local size and SHA-256. [Publication run](https://github.com/brajesh31-dev/sora-observatory-ui/actions/runs/51978236205) completed all eight jobs. [Durable archive inventory](STAGING-INVENTORY.md) records 21 exact archives including fourteen unsubmitted public npm artifacts. Seven live canonical sitemap routes verified; direct CDN bytes remain unverified due network policy.
