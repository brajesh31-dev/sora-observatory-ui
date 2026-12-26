# Field View / Optical Frame

[Standalone component](index.html) · [Runtime](field-view.js) · [Stylesheet](field-view.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#finder`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="field-view.css">
<!-- Copy the full host markup with id="finder" from index.html. -->
<script>
document.addEventListener('sora-frame-change', event => {
  if (event.target.id !== 'finder') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="field-view.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`sora-frame-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| horizontal | Number modeled horizontal field angle in degrees, unrounded. |
| vertical | Number modeled vertical field angle in degrees, unrounded. |
| visible | Integer count of fictional point centers included within rectangular angular frame. |

## Control behavior

### Optical field approximation

The reference models a centred rectangular field with sensor width10–36mm, height8–24mm, and focal length40–180mm step5. Defaults24mm width,16mm height,60mm focal. The simplified rectilinear field angle for given dimension d and focal f is 2×atan(d/(2f)) expressed in degrees. Defaults horizontal≈22.62°, vertical≈15.19° (both displayed two decimals), raw event retains full value. Increasing sensor width enlarges horizontal angle independently of height; increasing focal length narrows both while width/height fixed. Frame displayed against ten fictional points assuming a rectangular coordinate plane and uniform scaling of6 SVG units per degree. Point membership uses |x|<=horizontal/2 and |y|<=vertical/2, inclusive boundary. At default, point centers (-7,-3),(0,0),(5,6) are in frame; (-11,9) not because vertical bound≈7.59. Count means points whose center lies within both limits, not actual stars, predicted optical transmissions or detector resolution.

The frame is not a real axis-specific projection of sky coordinates beyond its simple rectangular angular display. It does not model lens distortion, vignetting, sensor crop mode, refractive effects, eyepiece field stops or telescope focal ratio, and uses fictional angular points rather than star catalog. Increasing horizontal dimension could reveal points if vertical requirement also met. A point partly intersecting frame edge but center outside still excluded by model.

### Required DOM and actual events

Preserve three native range inputs #width min10 max36 default24, #height8–24 default16, #focal40–180 step5 default60, #width-out/#height-out/#focal-out outputs, #horizontal/#vertical readouts, #points empty SVG group, #frame rectangle, #visible, #speech, #status and #reset. Source adds ten SVG circle nodes, positions centre at180+6x/180−6y and fixed illustrative radii. Each render writes #frame width horizontal×6,height vertical×6,x180−horizontal×3,y180−vertical×3, and changes fill/color plus data-inside for each point. Native input any of three sliders renders; reset assigns24/16/60 and renders. Every render dispatches horizontal/vertical/visible only, not dimension inputs, point coordinates or actual sensor specifications. If an integration needs raw width/height/focal values, read actual native control properties separately. No exported focal calculator or point catalog injection method.

### Accessible representation and troubleshooting

Native sliders labels, millimetre readouts, horizontal/vertical angle text and count give a complete alternative to interpreting graphical points. SVG named with title. Data-inside plus contrasting fill reflect actual inclusion; narrative says invented stars. Keep model/fictional wording and textual status when styling. Reduced-motion only affects decoration, not angular formula. If width changes and visible count unchanged, there may be no additional point centers within new boundary. If a circle intersects frame and still outside, model center criterion is intentional. If changing focal field seems to modify both axes, correct focal denominator shared. If angle ratio not exactly dimension ratio, arctangent nonlinear relation. No scientific precision claim from rounded display; use unrounded event numbers when necessary. Reset returns default parameters. For actual instruments, refer to validated optical specifications and real calibration; this is educational geometry, not operational telescope control.

## Verification

The existing [component-specific browser test](../tools/test-field.cjs) contains assertions for:

- Initial two-decimal angle outputs checked against formula; change focal/dimensions and verify membership/frame behavior.
- Reset focal60; artwork decode, viewport and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, astronomical measurements or ephemeris verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/sora-field-view`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [frame-technician.webp](assets/frame-technician.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
