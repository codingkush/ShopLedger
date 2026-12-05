# Ticket 1 — Invoice and GST Reconciliation

## Problem

The accountant invoice rendering and stored order-ledger totals were reported to disagree on invoice totals, discounts, and GST. The historical reconciliation report is evidence of the original issue; the exact Ticket 1 prompt text is not available in the reviewed records.

## Engineering approach and current implementation

The invoice calculation now follows the shared pricing path: `lib/invoice.js` `computeInvoiceFigures` calls `pricing.computeTotals` with the order items and coupon. The renderer uses those figures, while `lib/pricing.js` and `lib/tax.js` provide discount, taxable amount, and HSN-based GST calculations. This avoids a separate invoice-only total calculation.

These are current source paths. The checkout has no committed diff, so this report does not claim a Git-verified list of changed lines.

## Verification

`test/invoice-inventory.test.js` test `Ticket 1: invoice figures and GST reconciliation match all eight ledger orders` checks eight in-memory order fixtures against their ledger totals, line-tax sums, the reconciliation count, and the rendered mismatch notice. It does not read `data/db.json`.

The current `node --test` and `npm test` runs each passed all 16 tests in the suite. The direct reconciliation function is covered by the test; a live HTTP endpoint was not checked during public-repository preparation.

## Outcome and limits

The regression test confirms agreement for its eight fixtures. No production deployment or current live endpoint result is claimed. The exact original Ticket 1 prompt is unavailable; its prompt origin and a clearly labeled polished summary are described in `PROMPT_ENGINEERING_REPORT.md`.
