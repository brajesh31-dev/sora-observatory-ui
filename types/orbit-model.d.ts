/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control element or a light-DOM ancestor before executing its deferred script.
 * Detail is a snapshot, not a setter. All astronomical displays are illustrative local models.
 */
/** Uniform educational geometry model; phase is a cycle fraction and period is seconds. */
export interface OrbitChangeDetail { phase: number; loops: number; period: number; shape: 'ellipse' | 'circle'; running: boolean; }
export type OrbitChangeEvent = CustomEvent<OrbitChangeDetail>;
declare global {
  interface DocumentEventMap { 'sora-orbit-change': OrbitChangeEvent; }
  interface HTMLElementEventMap { 'sora-orbit-change': OrbitChangeEvent; }
}
