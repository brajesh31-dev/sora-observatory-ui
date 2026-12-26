# Moon Phases / Illumination Folio

[Standalone component](index.html) · [Runtime](moon-phases.js) · [Stylesheet](moon-phases.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#folio`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="moon-phases.css">
<!-- Copy the full host markup with id="folio" from index.html. -->
<script>
document.addEventListener('sora-phase-change', event => {
  if (event.target.id !== 'folio') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="moon-phases.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`sora-phase-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| phase | Number fraction0–1 converted from 0–100% cycle slider. |
| illuminatedFraction | Number (1−cos(2π×phase))/2, range0–1. |
| label | String nearest of eight conventional phase labels. |

## Control behavior

### Stylized lunar cycle

The fixed educational phase slider represents a complete cycle as 0–100 percent, not dates or orbital longitude. Fraction p=slider/100; illumination uses (1−cos(2πp))/2. At0 or100 fraction0 (new moon),25 and75 fraction≈0.5,50 fraction1. Fraction is continuous while the display phase label is nearest of eight conventional names: New moon, Waxing crescent, First quarter, Waxing gibbous, Full moon, Waning gibbous, Last quarter, Waning crescent. Label index Math.round(p×8)%8 means near boundary labels are approximate; e.g. named Full moon spans some positions on either side of50, but full disk path special case only at exactly50. Preset values0,12,25,38,50,62,75,88 are representative slider positions rather than exact fractional label centers. At100 New moon preset treated pressed like0; other arbitrary positions can have no preset pressed.

The SVG disk illuminates stylized right side while waxing and left while waning, with inner elliptical arc horizontal radius based on absolute cosine and outer semicircle orientation. At extreme new positions path emptied, full position special full circle, quarters inner boundary straight-line tolerance. This is didactic geometry only; not actual appearance for observer latitude, lunar libration, eclipses, terrain or measured brightness. No observational date, longitude or astronomical time system.

### Actual DOM/control contract

Retain native #phase range0–100 step1 initial25, #presets empty, #moon inline SVG with #lit path and #moon-title, #fraction output, #illumination, #position, #phase-name, #speech, #status and #reset. Script creates eight buttons from names and values. Range native input invokes render, preset click assigns its representative integer and renders. Reset sets25. Output #fraction is raw fraction while #illumination displays rounded percent1 decimal and #position current cycle percent. #moon-title describes nearest phase and illumination and is SVG accessible name. Event initial and every render contains raw numeric phase, fraction, string label; no date/time. No public astronomy API or custom phase label method. A host adapter can assign legal native range value and dispatch input, while event observer reads exact numeric result. Editing path manually doesn't change fraction.

### Accessibility and visual semantics

The native slider and named preset buttons support keyboard/touch; selected preset aria-pressed indicates exact preset match or new end boundary, not simply nearest label. Output values and SVG title provide nonvisual light fraction; speech reports lit percent. Status explicitly illustrative cycle position. Reduced-motion presentation retains manual seek and same geometry. Ensure numerical values and labels remain if redesigning around artwork. The visual crescent shape is neither a photograph nor measured observation.

### Troubleshooting

If label says Full moon near but not exactly50 and illumination slightly below100, correct nearest-name approximation. At quarter25/75 expect about50% displayed; due floating-point raw fraction may be slightly above/below0.5, so compare tolerance. If none of preset buttons pressed despite named phase, selected slider position doesn't exactly equal preset. At100 same phase as0, represented end of cycle. If waxing/waning appears reversed compared to actual moon at a geographic location, this is fixed schematic orientation, not local sky. Reset returns first quarter25 not new moon. Use authoritative ephemerides for dates, actual observing or eclipse predictions; do not claim real measurement from this UI.

## Verification

The existing [component-specific browser test](../tools/test-moon.cjs) contains assertions for:

- Quarter side-of-disk samples and50%; New path empty0%; Full path whole disk100%; waning lit side.
- Exact fraction check at arbitrary cycle38 and reset25.
- Image decode, viewport and page error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, astronomical measurements or ephemeris verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/sora-moon-phases`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [moon-observer.webp](assets/moon-observer.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
