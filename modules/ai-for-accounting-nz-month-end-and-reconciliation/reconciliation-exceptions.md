# Investigate reconciliation exceptions

A bank receipt can appear to match an invoice in the ledger and still be the wrong transaction. The customer may have paid several invoices together, the payment may include a fee or the dates may refer to different reporting periods. A matching amount is a clue. Confirm the transaction using the source evidence.

By the end of this lesson, you can ask AI for a plan to investigate exceptions and use the original records to decide what can be resolved.

## Keep the source of truth clear

Work from the bank statement and the ledger in your approved accounting workspace. Perform the reconciliation there using your firm's process. AI can suggest checks, organise open questions or draft notes for the qualified reviewer. It cannot confirm a match without reliable evidence.

For each exception, keep an internal record of the items considered, the evidence you inspected, the decision or unresolved question and who checked it. Do not send the record to an AI tool if it contains information that is not permitted for that purpose.

## Work through a possible match

The example below uses placeholders, not a real client or ledger.

| Evidence in the practice system | Question to investigate |
| --- | --- |
| Bank receipt [BANK ROW] | Is the amount signed correctly, and what does the original bank reference show? |
| Ledger receipt [LEDGER ROW] | Does it link to an invoice or remittance? |
| Both amounts appear equal | Does the evidence establish that this payment belongs to this ledger receipt? |
| Ledger posting date differs from bank date | Is the difference explained by processing time, period cut-off or an error? |

The apparent match needs investigation. Check the supporting invoice or remittance locally, as well as any other potential ledger matches. Keep the item open if the evidence does not resolve it.

## Ask for a plan, not a posting instruction

A broad instruction like "match these and clear the exceptions" could produce confident but unsupported suggestions. Use this brief instead, with placeholders as supplied.

```text
Help prepare a review checklist for a bank reconciliation.
[Bank row] and [Ledger row] appear to have equal amounts.
Their posting dates differ. No supporting evidence has been
provided to you.
List plausible explanations as hypotheses, not facts.
For each hypothesis, list the source record I should inspect.
Return a table: possible issue | evidence to check | open question.
Do not declare a match, invent a transaction or propose a journal.
```

A useful response might list a timing difference and ask you to check the statement date and ledger posting. It could suggest looking for a duplicate and ask you to inspect the ledger references. Neither suggestion establishes that a timing difference or duplicate has occurred.

## Verify each suggestion locally

For a bank reconciliation, check opening and closing balances against the relevant records. Recalculate the reconciliation under your firm's sign convention, including outstanding items and any approved adjustments. Confirm each item appears in the correct period and is counted once. An apparent zero difference alone does not establish that the entries are correct.

If the AI suggests an adjustment to make the totals agree, stop. Find the evidence of the error and obtain the approval from the qualified reviewer before any change to the records. Never accept an unverified match, create a journal or change a GST code because the AI suggests it. Leave unresolved exceptions visible for the qualified reviewer.

## Prepare a review note

Keep the note with your working papers in the approved workspace. You could use this blank structure:

```text
Exception: [INTERNAL REFERENCE]
Evidence checked: [SOURCE AND VERSION]
Result: [CONFIRMED FINDING OR OPEN QUESTION]
Action proposed: [NEXT CHECK OR REVIEW REQUEST]
Qualified reviewer: [QUALIFIED REVIEWER]
```

Insert checked details locally. Ask the qualified reviewer to check the evidence and resolve or approve outstanding items before sign-off.

For practice, pick a generic exception such as a possible duplicate payment. Write the two records you would need to compare, an additional source you would check and the question you would leave open if the evidence were inconclusive. No actual transaction details are needed.
