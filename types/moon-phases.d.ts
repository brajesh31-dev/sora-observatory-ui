/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control element or a light-DOM ancestor before executing its deferred script.
 * Detail is a snapshot, not a setter. All astronomical displays are illustrative local models.
 */
export type MoonPhaseLabel = 'New moon' | 'Waxing crescent' | 'First quarter' | 'Waxing gibbous' | 'Full moon' | 'Waning gibbous' | 'Last quarter' | 'Waning crescent';
/** phase and illuminatedFraction are 0–1, not dates or actual observational predictions. */
export interface PhaseChangeDetail { phase: number; illuminatedFraction: number; label: MoonPhaseLabel; }
export type PhaseChangeEvent = CustomEvent<PhaseChangeDetail>;
declare global {
  interface DocumentEventMap { 'sora-phase-change': PhaseChangeEvent; }
  interface HTMLElementEventMap { 'sora-phase-change': PhaseChangeEvent; }
}
