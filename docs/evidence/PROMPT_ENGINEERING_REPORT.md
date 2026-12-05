# Prompt Engineering Report

## Three independent engineering workstreams

The contributor's account identifies three separate tickets, each handled in a separate focused conversation:

| Workstream | Prompt source | Conversation context |
|---|---|---|
| Ticket 1 — Invoice totals and GST reconciliation | Prompt independently created by the contributor | Separate focused conversation for Ticket 1 |
| Ticket 2 — Order history dates and Khata settlements | Codex Workshop prompt, used without changing its original wording | Completely new conversation dedicated to Ticket 2 |
| Ticket 3 — Stock availability and cancellation restoration | Prompt independently created by the contributor | Separate focused conversation for Ticket 3 |

Ticket 2's fresh-session decision was intentional. Unrelated discussion and development history from the Ticket 1 and Ticket 3 conversations were not intentionally carried into it. The [workflow diagram](TICKET_CONVERSATION_WORKFLOW.svg) shows independent lanes and a consolidated portfolio destination; it does not show shared conversation context.

## Original wording and polished presentation

### Ticket 1 — Contributor-authored prompt

**Original wording:** The exact original prompt was not present in the available records, so it is not quoted or reconstructed as verbatim text.

**Polished task summary (not the original prompt):** Investigate the differences between stored order-ledger figures and accountant invoice figures. Trace invoice pricing and GST calculations, correct the source of mismatch with a focused change, and verify that invoice totals and reconciliation agree across the eight order cases represented in the regression-test fixtures.

### Ticket 2 — Codex Workshop prompt

**Original wording and publication limit:** The contributor confirms that the workshop prompt was used unchanged in a fresh, dedicated conversation. The locally retained prompt artifact includes a named customer and balance example. Because those details cannot be independently confirmed as fictional or authorized for public release, the artifact is excluded from the proposed public baseline and is not reproduced here. The workshop page was inspected, but its currently visible setup/submission content did not expose the Ticket 2 prompt; direct retrieval also did not provide the prompt. Therefore verbatim accuracy could not be independently compared with the workshop source.

**Polished task summary (not a replacement prompt):** First characterize order-date and settlement behavior with in-memory tests; then reproduce the issue safely, add correct-behavior tests, implement the smallest authorized fix, and verify behavior and data integrity. This summary explains the prompt's structure; it does not claim to reproduce verbatim text.

### Ticket 3 — Contributor-authored prompt

**Original wording:** The exact original prompt was not present in the available records, so it is not quoted or reconstructed as verbatim text.

**Polished task summary (not the original prompt):** Investigate why the last sellable unit could be rejected and why cancellation could fail to restore committed stock. Apply a focused correction and verify last-unit purchase, reservation preservation, stock restoration, and repeated-cancellation behavior with regression tests.

## Evidence of effective prompt engineering

The available Ticket 2 prompt directly demonstrates several effective practices. It supplies representative dates, picker input formats, settlement values, invalid-amount cases, source-file boundaries, data-safety constraints, and verification steps. The repository's invoice and inventory regression tests provide concrete fixture evidence for Tickets 1 and 3, but they do not establish the exact wording of those unavailable prompts.

Across the available instructions and project evidence, the following practices are present:

- **Problem framing:** identify the user-facing failure and relevant business behavior.
- **Concrete acceptance criteria:** Ticket 2 specifies date and settlement cases; the test fixtures make the invoice and stock behaviors measurable.
- **Technical context:** name relevant routes, library modules, and expected data formats.
- **Scope control:** constrain allowed source changes and prohibit unrelated refactors or dependencies.
- **Test-first workflow:** characterize current behavior, add a correct-behavior test, observe the regression, and rerun the suite after the fix.
- **Data integrity:** prohibit tests from touching the live JSON store, request checksums, and use a temporary copy for reproduction.
- **Evidence-driven review:** ask for test output and final verification rather than accepting an unsupported claim.
- **Context isolation:** give each independent ticket its own conversation; use a fresh session for Ticket 2 and keep it dedicated to that ticket.

These practices make AI-assisted work more testable and reviewable: requirements become concrete, the change boundary is easier to enforce, and the output is checked against behavior rather than accepted on trust. Applying the unchanged workshop prompt also demonstrates use of an established prompting method in its intended independent ticket context.

## Focused development context

The three separate conversations are part of the engineering method: each task receives relevant ShopLedger context and its own requirements, while unrelated ticket history is not intentionally carried across sessions. Ticket 2's fresh context is the clearest example. Keeping related investigation, implementation, testing, and fixing within the relevant ticket conversation reduces unnecessary repetition and context overhead, supporting efficient token utilization during development. This describes the workflow, not a measured savings result.

## Provenance and limits

Prompt origins and conversation separation are documented from the contributor's account. Complete exports of all three conversations were not available for independent conversation-boundary auditing. The exact Ticket 1 and Ticket 3 prompt wording is unavailable. No edited summary is presented as an original prompt. Context optimization is presented as a development practice rather than a quantified outcome.
