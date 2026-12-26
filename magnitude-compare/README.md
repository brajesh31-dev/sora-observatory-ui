# Magnitude Compare / Light Balance

[Standalone component](index.html) · [Runtime](magnitude-compare.js) · [Stylesheet](magnitude-compare.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#balance`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="magnitude-compare.css">
<!-- Copy the full host markup with id="balance" from index.html. -->
<script>
document.addEventListener('sora-magnitude-change', event => {
  if (event.target.id !== 'balance') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="magnitude-compare.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`sora-magnitude-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| a, b | Numbers selected apparent magnitude examples, native range −1 to6 with step0.1. |
| ratio | Number fluxA/fluxB =10^(0.4×(b−a)), unrounded. |

## Control behavior

### Logarithmic brightness model

Two fictional apparent-magnitude controls A and B. Default A1,B3.5; ratio A over B=10^(0.4×(3.5−1))=10. Therefore A brighter by factor10 although numerically smaller magnitude. Difference one magnitude corresponds factor~2.512; equal magnitudes ratio1. Swapping exchanges slider values, so reciprocal ratio0.1 and B brighter by10 in default swapped state. The text ratio always A/B, can be less than1; speech/status say brighter object and max(ratio, reciprocal) rounded two decimals. Equal sets B to current A, not both to0 or reset baseline. Reset restores1 and3.5. Range extremes −1 and6 give difference7 and ratio10^2.8≈630.957, or reciprocal when reversed. Rounded ratio displayed three decimals; event exact unrounded numeric. This is modeled relative flux, not actual light intensity units, luminosity, absolute magnitude, distance, mass or real star identification.

### Disc-area rather than radius scaling

A brighter disc radius uses 80×sqrt(min(1,ratio)), B radius 80×sqrt(min(1,1/ratio)). Thus larger normalized radius80 and area ratio πrA²/πrB² = flux ratio; when A/B10 the B radius is80/sqrt(10), not 8. Visual radius does not represent physical star radius or angular diameter. At equal magnitude both radius80. Comparing visually can exaggerate perceived differences; numeric ratio is model. Negative magnitude valid for this fictional selector. No underlying astronomical data retrieval or actual photometry.

### Actual DOM and event hooks

Preserve #a/#b native range min−1 max6 step0.1, #a-out/#b-out outputs, #disc-a/#disc-b SVG circles, #ratio, #winner, #comparison-title, #status, #speech, #swap, #equal and #reset. Every native slider input recomputes numbers and writes outputs/disc radii; Swap exchanges string range values and renders; Equal sets B to A; Reset sets default values. Event initial and each render copies scalar a/b/ratio, no separate winner field or radii. Consumer may derive winner from magnitudes but should not equate greater magnitude with greater flux. A host adapter can set known native field value and dispatch input, or use actual supplied buttons. No public magnitude-to-flux setter or arbitrary multi-source comparison API.

### Accessible display and troubleshooting

Native keyboard slider arrows and Home/End allow comparisons, outputs include mag notation. SVG title describes A over B relative flux and winner; count readout and text make disc area optional. State EQUAL LIGHT/A BRIGHTER/B BRIGHTER and speech explicitly brighter by factor. Reduced motion doesn't change radii or numerical outputs. If ratio0.100 and speech B10× brighter, these consistent: ratio A/B vs brighter factor. If smaller number appears brighter, standard apparent magnitude convention. If comparing radii directly seems wrong, use disc areas squared (ratio). If equal button resets B to A current, correct; Reset restores example. For real brightness compare same calibrated magnitude band and actual data, not these fictional values; no solar observations or instrument safety guidance supplied.

## Verification

The existing [component-specific browser test](../tools/test-magnitude.cjs) contains assertions for:

- Default ratio10.000× and disc area ratio10; swap0.100× and area ratio0.1.
- Equal area ratio1, extreme 10^2.8 check and reset.
- Artwork decode, viewport fit and error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, astronomical measurements or ephemeris verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/sora-magnitude-compare`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [light-comparators.webp](assets/light-comparators.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
