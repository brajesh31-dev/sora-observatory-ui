/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control element or a light-DOM ancestor before executing its deferred script.
 * Detail is a snapshot, not a setter. All astronomical displays are illustrative local models.
 */
/** Horizontal and vertical idealized angular fields in degrees; visible counts invented points. */
export interface FrameChangeDetail { horizontal: number; vertical: number; visible: number; }
export type FrameChangeEvent = CustomEvent<FrameChangeDetail>;
declare global {
  interface DocumentEventMap { 'sora-frame-change': FrameChangeEvent; }
  interface HTMLElementEventMap { 'sora-frame-change': FrameChangeEvent; }
}
