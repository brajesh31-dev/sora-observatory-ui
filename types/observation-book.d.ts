/** Type-only contract for the existing IIFE; no runtime exports.
 * Listen on the control element or a light-DOM ancestor before executing its deferred script.
 * Detail is a snapshot, not a setter. All astronomical displays are illustrative local models.
 */
/** Total local journal count, not filtered count. Entries themselves are not emitted. */
export interface LedgerChangeDetail { count: number; }
export type LedgerChangeEvent = CustomEvent<LedgerChangeDetail>;
declare global {
  interface DocumentEventMap { 'sora-ledger-change': LedgerChangeEvent; }
  interface HTMLElementEventMap { 'sora-ledger-change': LedgerChangeEvent; }
}
