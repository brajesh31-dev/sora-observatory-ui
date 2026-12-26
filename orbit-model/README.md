# Orbit Model / Table Orrery

[Standalone component](index.html) · [Runtime](orbit-model.js) · [Stylesheet](orbit-model.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#orrery`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="orbit-model.css">
<!-- Copy the full host markup with id="orrery" from index.html. -->
<script>
document.addEventListener('sora-orbit-change', event => {
  if (event.target.id !== 'orrery') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="orbit-model.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`sora-orbit-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| phase | Number fractional model cycle, 0–1 inclusive when manually seeking; while running wraps in [0,1). |
| loops | Integer number of wraps counted by animation tick since reset. |
| period | Number UI period seconds 2–20. |
| shape | String ellipse or circle. |
| running | Boolean animated model transport state. |

## Control behavior

### Parametric geometry, not physics

One fictional orbit model centered SVG (200,160), horizontal radius132, vertical radius92 for ellipse (default) or132 for circle. Position derives theta=phase×2π with x=200+132cos(theta), y=160+verticalRadius×sin(theta). At phase0 x332,y160. At phase25%=0.25 x200,y252 for ellipse or292 for circle. At phase100% endpoint equals starting point geometrically, but phase value manually remains1 and label360.0°. This is a uniform parametric angle model around ellipse center, not Keplerian motion, gravitational simulation, orbital anomaly or ephemeris. Period 2–20 seconds default8 determines cycle phase speed, not real orbital time. No orbital mass, velocity, inclinations, distance conversion or date/time input.

Runtime advances fractional phase using elapsed animation-frame milliseconds divided by selected period in seconds; floor of unwrapped next phase increments loops and modulo1 wraps. If tab throttles, first resumed animation frame may advance many cycles; no visibility pause. Period changes while running are allowed and affect next update, not a separate initial speed interpolation. Manual phase slider pauses prior transport, sets phase from integer percentage and redraws; loops not reset on inspection. If seeking100 then starting transport, next tick includes a wrap because phase1 starts at cycle boundary; do not treat loops as a scientific integrated orbit count. Reset pauses, restores phase0, loops0, period8 and ellipse.

### Required markup and event details

Preserve #orbit SVG with #track ellipse, #planet circle, #arm line, native #phase range min0 max100 step1, #period min2 max20 step1, #shape select ellipse/circle, #phase-out, #phase-read, #period-out, #loops, #state, #play, #reset, #status. Source updates track ry and planet/arm coordinates, output percentages rounded and angle one decimal. Actual event phase retains unrounded animation fraction; #phase.value rounded while running may visually display100 just before wrap, not mean model ended. Play toggles Start model/Pause model using one native button aria-pressed. Start initializes performance.now and requests animation frames; Pause cancels frame. Each draw dispatches initial/model updates including each animation frame; manual seek first calls pause/draw then new phase/draw; reset likewise may emit intermediate stale position before defaults. Subscribers should tolerate multiple events and high-frequency animation updates. No public setOrbitalElements/physics solver API.

### Accessible readouts and troubleshooting

Native sliders provide keyboard and touch inspection; phase percent and degrees, period, loop count and state supplement graphic. Original SVG is named; preserve actual text state because motion alone isn't accessible. Pause or inspect manually to reduce motion. Reduced-motion style may suppress decorative transitions but animation logic remains explicit user-controlled. If slider seemingly stops motion, by design seeking pauses. If orbit shape changes yet phase remains same, only vertical radius changes. If manual seek doesn't reset loops, loops count animation wraps, reset needed for fresh count. If marker geometry looks like circle at both 0 and100, those are same spatial point. Running transport is optional visual demonstration; no physical or astronomy measurements inferred. Real orbital modeling requires validated astronomical data and laws beyond this widget.

## Verification

The existing [component-specific browser test](../tools/test-orbit.cjs) contains assertions for:

- Set phase25%, inspect vertical position252 ellipse and292 circle; period2.
- Start/pause preserves phase, manual seek and reset coordinates, state stopped.
- Artwork decode, viewport fit and no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, astronomical measurements or ephemeris verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/sora-orbit-model`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [orrery-maker.webp](assets/orrery-maker.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
