/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control element or a light-DOM ancestor before executing its deferred script.
 * Detail is a snapshot, not a setter. All astronomical displays are illustrative local models.
 */
export type ChartStar = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
/** Click-order path on the fictional chart, not observed celestial coordinates. */
export interface ChartChangeDetail { stars: ChartStar[]; }
export type ChartChangeEvent = CustomEvent<ChartChangeDetail>;
declare global {
  interface DocumentEventMap { 'sora-chart-change': ChartChangeEvent; }
  interface HTMLElementEventMap { 'sora-chart-change': ChartChangeEvent; }
}
