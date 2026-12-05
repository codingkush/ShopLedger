# Ticket 2 — Order History and Khata

## Problem

Order history sorting and date filtering for stored `DD/MM/YYYY` dates were reported broken. Settlement amounts carried as strings in JSON request bodies could also corrupt customer arithmetic.

## Conversation and prompt

Per the contributor's account, Ticket 2 was handled in a fresh, separate conversation dedicated to this workstream, using the Codex Workshop prompt unchanged. Ticket 1 and Ticket 3 were handled in their own conversations. Prompt provenance and the decision to withhold the sample-containing prompt artifact from public inclusion are documented in `PROMPT_ENGINEERING_REPORT.md`.

## Engineering approach and current implementation

- `lib/dates.js` `normalizeDateKey` normalizes picker dates, and `toSortableDateKey` produces comparable calendar keys.
- `lib/orders.js` `list` uses those keys for newest-first ordering and inclusive `from`/`to` filters.
- `lib/ledger.js` `recordSettlement` converts non-empty numeric strings to numbers and rejects non-finite or non-positive amounts before updating the ledger.
- `routes/customers.js` passes the submitted amount to the ledger, returns HTTP 400 for a rejected settlement, and persists only successful results. This route was not part of the reported source changes.

## Verification

`test/orders-ledger.test.js` covers calendar ordering, picker-style `YYYY-MM-DD` boundaries, date normalization, numeric and string settlement amounts, and zero, negative, and non-numeric amounts. The fixtures are in memory and do not call the store.

The current `node --test` and `npm test` runs each passed all 16 tests in the suite.

## Outcome and limits

The current tests verify the fixed date and settlement behavior. `normalizeDateKey` and `toSortableDateKey` are conversion/comparison helpers, not strict validation of every possible malformed calendar date. No database records or customer details are included in this report.
