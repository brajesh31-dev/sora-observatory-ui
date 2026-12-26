/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control element or a light-DOM ancestor before executing its deferred script.
 * Detail is a snapshot, not a setter. All astronomical displays are illustrative local models.
 */
/** Inputs are model comparison magnitudes and ratio is A over B relative flux. */
export interface MagnitudeChangeDetail { a: number; b: number; ratio: number; }
export type MagnitudeChangeEvent = CustomEvent<MagnitudeChangeDetail>;
declare global {
  interface DocumentEventMap { 'sora-magnitude-change': MagnitudeChangeEvent; }
  interface HTMLElementEventMap { 'sora-magnitude-change': MagnitudeChangeEvent; }
}
