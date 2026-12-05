# Development Context Optimization

Context management was part of the ShopLedger software-development workflow: the ticket conversations were organized to keep AI-assisted engineering focused.

## Three focused development conversations

| Workstream | Conversation setup | Prompt source |
|---|---|---|
| Ticket 1 — Invoice/GST reconciliation | Separate focused conversation | Prompt independently created by the contributor |
| Ticket 2 — Order history/Khata settlements | Fresh, separate conversation dedicated to Ticket 2 | Codex Workshop prompt, used unchanged |
| Ticket 3 — Stock/cancellation behavior | Separate focused conversation | Prompt independently created by the contributor |

The contributor reports that Ticket 2 began with a fresh context and that unrelated Ticket 1 and Ticket 3 discussion was not intentionally carried into it. The three conversations are treated as independent contexts throughout this portfolio; they do not share conversational history. Their engineering outcomes are brought together only in the [evidence package workflow](TICKET_CONVERSATION_WORKFLOW.svg).

## Development practices that support efficient context use

- **Provide relevant ShopLedger context:** state the affected behavior, data format, and applicable modules so the conversation can focus on the ticket at hand. The Ticket 2 prompt directly documents dates, settlement inputs, and source-file boundaries; Ticket 1 and Ticket 3 prompt wording is not available for an exact-text review.
- **Separate independent tasks:** use a focused conversation for each ticket so unrelated ticket history does not need to be repeated or carried forward.
- **Start fresh when context is unrelated:** Ticket 2 used a new conversation, dedicated to its date and Khata work.
- **Use structured instructions:** specify acceptance behavior, technical scope, data-safety constraints, and test expectations.
- **Keep related phases together:** conduct investigation, implementation, testing, and fixing in the conversation for that issue so relevant decisions remain in context.
- **Validate results:** use regression tests and integrity checks to focus subsequent work on observed failures rather than restating the whole task.

Together, these practices demonstrate good token and context optimization during development: relevant project details are available to each focused task, while unrelated historical discussion and avoidable repetition are reduced. This is a qualitative workflow assessment, not a separately measured result.
