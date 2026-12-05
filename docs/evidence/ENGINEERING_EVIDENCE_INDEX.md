# Engineering Evidence Index

## Three workshop tickets

| Report | Engineering scope | Primary source and test evidence |
|---|---|---|
| [Ticket 1 — Invoice and GST Reconciliation](TICKET_1_INVOICE_GST.md) | Align accountant invoice totals with stored order pricing and GST | `lib/invoice.js`, `lib/pricing.js`, `lib/tax.js`; `test/invoice-inventory.test.js` |
| [Ticket 2 — Order History and Khata](TICKET_2_ORDER_HISTORY_KHATA.md) | Sort/filter `DD/MM/YYYY` orders correctly and safely record settlements | `lib/orders.js`, `lib/dates.js`, `lib/ledger.js`, `routes/customers.js`; `test/orders-ledger.test.js` |
| [Ticket 3 — Stock Availability and Cancellation](TICKET_3_STOCK_CANCELLATION.md) | Permit the last sellable unit and restore stock once on cancellation while preserving reservations | `lib/inventory.js`, cancellation in `lib/orders.js`; `test/invoice-inventory.test.js` |

The contributor reports independent conversations for all three tickets. Ticket 2 used the unchanged Codex Workshop prompt in a fresh, dedicated conversation. Prompt provenance and the publication limitation are documented in [PROMPT_ENGINEERING_REPORT.md](PROMPT_ENGINEERING_REPORT.md). The locally retained prompt artifact is excluded from the proposed public baseline because it contains a named financial example whose publication status is unverified.

## Additional improvement, separate from the workshop tickets

| Report | Engineering scope | Primary source and test evidence |
|---|---|---|
| [Database Initialization Reliability](DATABASE_INITIALIZATION_RELIABILITY.md) | Initialize an ignored local JSON database safely on direct startup without overwriting an existing database | `data/db.example.json`, `lib/store.js`, `server.js`; `test/store.test.js` |

## Cross-cutting portfolio documents

| Document / artifact | Role |
|---|---|
| [ENGINEERING_ACHIEVEMENTS.md](ENGINEERING_ACHIEVEMENTS.md) | Executive overview of the three tickets and the separate reliability improvement. |
| [PROMPT_ENGINEERING_REPORT.md](PROMPT_ENGINEERING_REPORT.md) | Prompt origins, independent conversation structure, and original-versus-polished wording. |
| [AI_MODEL_UTILIZATION.md](AI_MODEL_UTILIZATION.md) | AI platform/model attribution, development tasks, and review boundaries. |
| [TOKEN_AND_CONTEXT_EFFICIENCY.md](TOKEN_AND_CONTEXT_EFFICIENCY.md) | Development-specific context optimization across the three ticket conversations. |
| [TESTING_AND_VERIFICATION.md](TESTING_AND_VERIFICATION.md) | Current test result and verification boundaries. |
| [TICKET_CONVERSATION_WORKFLOW.svg](TICKET_CONVERSATION_WORKFLOW.svg) | Three separate conversations feeding one evidence portfolio; no shared ticket context is implied. |
| [../architecture.svg](../architecture.svg) | Application architecture overview. |

## Evidence boundaries

The latest test results are from fresh `node --test` and `npm test` runs for public-repository preparation. No customer records, transaction data, credentials, or contents of `data/db.json` are included in the proposed public reports. The local database remained unchanged. The current Git workspace has no commits, so the documentation describes current source paths and test behavior, not a committed diff. No production deployment, external submission, or prize result is claimed.
