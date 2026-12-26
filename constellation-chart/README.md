# Constellation Chart / Star Thread

[Standalone component](index.html) · [Runtime](constellation-chart.js) · [Stylesheet](constellation-chart.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#chart`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="constellation-chart.css">
<!-- Copy the full host markup with id="chart" from index.html. -->
<script>
document.addEventListener('sora-chart-change', event => {
  if (event.target.id !== 'chart') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="constellation-chart.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`sora-chart-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| stars | Array of selected string identifiers A–H, in exact click/path order, no duplicates. Coordinates and chart name aren't included in this event. |

## Control behavior

### Fictional map coordinate model

Eight invented stars A–H occupy fixed chart pixels in a400×300 diagram, not telescope measurements or positions on a celestial sphere. Their exact source map is A(54,67), B(195,39), C(334,67), D(110,151), E(261,139), F(346,202), G(63,250), H(205,258). Native button locations correspond to x/4 and y/3 percentages of overlay dimensions; SVG links use original x/y pixels and matching viewBox. Selecting a star appends its identifier at end of path. Selection order is significant: A→D→H differs from H→A→D even though same three stars. Each adjacent pair yields one straight line; path length n has max(0,n−1) links. The routine never closes the shape or traverses an already selected star. Clicking selected star updates status already on path and dispatches no new snapshot. Undo removes only latest identifier; Clear empties path; neither deletes actual astronomical data. There is no redo, arbitrary point placement, coordinate editing or real star identification.

### Host and input integration

Retain initially empty #star-buttons, #lines SVG viewBox0 0 400 300, #path-list, #count, #status, #speech, #undo, #clear, #export and #name text maxlength40 initial First light. Runtime inserts eight native buttons labelled Star A etc, with decorative star glyph and visible letter; creates SVG line elements from each adjacent pair and list items showing identifier and coordinates in current order. Preserve overlay alignment and matching SVG preserveAspectRatio setting from source. Every render sends copied path array (initial/selection/undo/clear); changing text name alone has no event listener and no new chart-change event. Its value used at export. No exposed setPath, addStar or coordinate conversion API. After initialization, a host adapter may use actual star buttons and event observation rather than constructing new markup by modifying lines. An event consumer needing coordinate data must use original known fixed chart mapping, not assume it is included.

### Existing local JSON export

Export disabled at empty path, otherwise existing download action reads trimmed #name fallback Untitled, constructs object name, coordinateSystem string fictional chart pixels, 400 × 300, and stars array of {id,x,y} objects ordered by path. Serializes pretty JSON with two spaces and final newline, creates Blob application/json and temporary link suggested filename sora-star-thread.json. It revokes object URL after one second. Status downloaded indicates requested browser download, not verified saved file or remote delivery. Export does not include current artwork, SVG drawing, actual right ascension or declination, chart resolution measurements, or scientific catalog metadata. No export performed in this static documentation pass.

### Accessibility and troubleshooting

Native buttons support Tab/Enter/Space; aria-pressed describes membership in path, not current endpoint. Path list supplies order and exact fictional coordinates independent of SVG lines (aria-hidden). Count says stars/links and speaker status notes duplicate refusal or connection. Undo/Clear/Export disabled when no stars. One selected star valid chart export despite zero links. If repeated click doesn't remove star, expected duplicate rejection; use Undo for most recent or Clear. If overlay and line endpoints diverge after host CSS customization, verify shared coordinate viewBox and proportions before modifying algorithm. If exported path name changed without event, name field is read only at export and intentionally excluded from event. No celestial time, geography, astronomical ephemeris, constellation recognition or real-world sky guidance provided. Treat user chart name as local creative information.

## Verification

The existing [component-specific browser test](../tools/test-constellation.cjs) contains assertions for:

- Connect ordered stars, assert two line segments and three list rows; duplicate behavior, Undo and Clear.
- Existing test asserts JSON name, ordered coordinate objects and suggested filename.
- Artwork decode, viewport fit and page error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, astronomical measurements or ephemeris verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/sora-constellation-chart`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [star-cartographer.webp](assets/star-cartographer.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
