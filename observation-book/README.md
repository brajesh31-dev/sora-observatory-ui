# Observation Book / Night Ledger

[Standalone component](index.html) · [Runtime](observation-book.js) · [Stylesheet](observation-book.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#ledger`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="observation-book.css">
<!-- Copy the full host markup with id="ledger" from index.html. -->
<script>
document.addEventListener('sora-ledger-change', event => {
  if (event.target.id !== 'ledger') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="observation-book.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`sora-ledger-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| count | Integer total saved current journal entries, including those hidden by search. No note contents/date/category/search query in event. |

## Control behavior

### Local journal state

Starts with two fictional example pages, next id3. Title and note are required, trimmed strings; category from native selector Sketch/Observation/Question, optional date input (date-only string or empty). Original title maxlength55 and note maxlength500. Model does not verify scientific observation, date meaning or location; these are user-provided text, not astronomy data. New entry gets increasing numeric id and appended, then form resets and search clears. Edit opens selected entry in form, fills title/category/date/note, form heading Edit note and Save edit; id remains unchanged when saved, replaces only matching entry. Cancel resets form and current editing without writing. Remove deletes entry from list and keeps {entry,index} in removed stack. If removed entry was currently edited, form reset. Undo pops previous removal and reinserts at original index capped to current entry length, clears search. Undo is delete recovery, not reversing an edit. Loading again returns initial example data; no storage, network, actual journal sync or real observation submission.

Search trims and lowercases term then checks joined title/category/date/note text. It filters visible list only, never edits/deletes records. Empty query includes all. Add, edit-save and Undo clear search; removal and cancel retain current search. Entry order remains insertion/restore rather than date sort. IDs not reused after removal, even if same title. Export operates on all stored entries, not visible subset. Model has no clear-all, pagination, import or authentication.

### DOM, focus and event details

Retain #form containing #title required text maxlength55, #category, #date date input, #note required textarea maxlength500, #form-title, #save submit, #cancel initially hidden, #search, #pages empty dynamic container, #count, #speech, #status, #undo and #export. Render rebuilds article.page for matching records only, with data-id, small page label padded two-digit and category uppercase plus optional date, heading and note via textContent, native Edit/Remove buttons labelled with page id. Edit focuses title, status identifies editing; save resets form via HTMLFormElement.reset, clears search and rerenders; cancel resets. Native submit prevents navigation, explicit trim empty title/note warning. Undo button disabled absent removed history. The custom event emitted each render only contains total count, including unchanged counts when filter changes or edit occurs. It deliberately does not send journal text, category, date or query; no public API retrieves entries besides existing export. Do not scrape text or automatically share journal because count event observed.

### Existing local export boundary and accessibility

Export disabled when entries empty. Existing click builds JSON object journal string Sora Observatory local notes, entries array {id,title,category,date,note}, pretty printed with newline. Creates Blob application/json, temporary link filename sora-night-ledger.json, requests browser download then revokes URL after second. Export includes all current saved pages even when currently filtered; excludes unsaved edits and removed history. Status downloaded all count indicates download request, not verification of saved file or public upload. Review private dates/notes before sharing. No export or file generation executed in documentation pass.

Native labels/required fields, category and date controls, search, Edit/Remove/Undo/Export buttons support keyboard/touch. Page title, id/category/date and note textual, no dependence on illustration. Count shows filtered / total Pages, speech total. Search render preserves previous status if no message argument; status may describe last operation despite different filtered count. Reduced motion doesn't change records. Be careful focus after removal: current runtime rebuilds list but does not explicitly restore focus to adjacent record; Edit explicitly focuses field. This guide does not claim complete accessibility audited.

### Troubleshooting and privacy

If count5 total with no visible matches, clear search, don't assume deleted. If export contains records not shown, expected all entries; avoid unintended sharing. If editing while search filters the page out, form remains active until save/cancel/removal; save clears query and updates matching id. Empty/whitespace title or note rejected. Undo restores last removed but doesn't revert edited text. Exporting an unsaved form won't include values. Exact observing coordinates not required; avoid sensitive metadata. Never conflate fictional journal examples with verified astronomical observations. Use local notebook model only; actual scientific records require independent source verification and secure persistence.

## Verification

The existing [component-specific browser test](../tools/test-journal.cjs) contains assertions for:

- Add note, search narrows list, edit/remove/Undo and restore original count.
- Existing test checks JSON suggested filename and selected stored record contents.
- Artwork decode, viewport fit and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, astronomical measurements or ephemeris verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/sora-observation-book`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [night-journalist.webp](assets/night-journalist.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
