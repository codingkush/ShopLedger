# Testing and Verification

## Current automated test run

On 2026-12-05, `node --test` and `npm test` each completed with **16 tests passed, 0 failed, 0 skipped**. These runs were performed during public-repository preparation. Coverage includes the three workshop tickets, the separate database initialization improvement, and configured/missing admin-key authorization.

| Area | Coverage |
|---|---|
| Ticket 1 — Invoice/GST | Eight order fixtures check invoice figures against the shared pricing calculation, including subtotal, discount, tax, total, line tax sums, and reconciliation counts. |
| Ticket 2 — Dates/Khata | Mixed `DD/MM/YYYY` order dates check newest-first ordering and inclusive picker-style `YYYY-MM-DD` filters. Settlement tests check numeric and string amounts plus zero, negative, and non-numeric inputs. |
| Ticket 3 — Inventory/cancellation | Tests cover remaining sellable stock, over-quantity rejection, reservations, one-time stock restoration, and Khata reversal on cancellation. |
| Additional database improvement | Temporary-directory tests cover initial creation, repeated initialization preserving existing bytes, filesystem errors, and import safety. |

The order, invoice, and inventory tests use in-memory fixtures. Store initialization tests use temporary directories. Tests do not read or write the local `data/db.json`.

## Other checks and limits

`package.json` configures `npm test` to run `node --test`. No separate lint or build script is documented in `package.json`. A local GST reconciliation endpoint was not checked in this evidence update. No production deployment is claimed.

The current checkout contains `.git` metadata but no commits. The evidence therefore identifies source and test files rather than claiming a committed diff or commit hash. The local database was preserved; its contents are not reproduced in this portfolio.

## Historical results

Earlier conversation history reported a temporary-copy reproduction/fix and a live reconciliation result. Those results are historical and were not independently reproduced in this final evidence update. The 13-test result above is the newly verified result for this update; the earlier nine-test count is superseded.
