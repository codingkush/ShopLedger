# Ticket 3 — Stock Availability and Cancellation

## Problem

The reported issue included rejecting a purchase of the exact remaining sellable unit, mishandling stock reserved for quotes, and failing to restore stock when a pending order was cancelled.

## Engineering approach and current implementation

- `lib/inventory.js` `getSellableStock` subtracts quote-reserved quantity from physical stock.
- `lib/inventory.js` `check` rejects requested quantity only when it exceeds sellable stock, so a request equal to the remaining sellable quantity is allowed.
- `lib/inventory.js` `reserve` deducts committed quantities from physical stock. `release` restores committed quantities and supports line items identified by either `id` or the older `productId` field.
- `lib/orders.js` `cancel` changes the order status, releases its stock, and reverses a Khata debit when applicable. It rejects repeated cancellation, preventing a second stock restoration.

## Verification

`test/invoice-inventory.test.js` contains two Ticket 3 tests. The first checks that one unit can be bought when one unit remains sellable, that quote reservations are subtracted, and that exceeding the sellable amount is rejected. The second checks that cancellation restores stock once, preserves reserved quantity, and reverses the in-memory customer debit.

The current `node --test` and `npm test` runs each passed all 16 tests in the suite. These tests use in-memory fixtures and do not read `data/db.json`.

## Outcome and limits

The regression tests cover the reported last-unit, reservation, and one-time restoration cases. They do not establish production behavior or inventory history beyond those fixtures. Ticket 3 prompt origin and the independent-conversation account are documented in `PROMPT_ENGINEERING_REPORT.md`.
