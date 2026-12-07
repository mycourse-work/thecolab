# Prepare a safe month-end extract

At month end, a full ledger export can contain far more information than you need to investigate a difference. Before using AI, decide what the task actually requires. A generic checklist may need no figures at all.

By the end of this lesson, you can prepare a limited working extract, identify information that must stay in the practice system, and check that an extract still means what you think it means.

## Start in the accounting system

Whether you work with Xero or MYOB, use the report or export process approved by your firm. Choose the entity, period, account and reporting basis in the accounting system. Keep the original report unchanged in the approved workspace. Note the run date, filters and report version so you can repeat the comparison.

![A laptop with an obscured spreadsheet, a closed blue folder and a blank sheet on a desk overlooking Auckland](./assets/minimal-export.png)

Make a separate working copy. If your job is to investigate unmatched receipts, you probably do not need the payroll register, the entire customer list or every account in the ledger. For a generic AI-assisted review checklist, describe the fields rather than send the export.

ChatGPT, Claude and Microsoft Copilot are examples of tools for drafting a checklist or explaining a calculation, subject to your firm's approval of the tool, account and task. Use the same brief with whichever approved tool you choose.

## Reduce the data before you share anything

Inspect the working copy locally. Removing the customer name column may leave the customer identifiable through another field.

| Look for | What to do in the working copy |
| --- | --- |
| Bank account numbers, names, addresses and IRD numbers | Remove them. |
| Invoice references, employee details and free-text bank descriptions | Remove or replace with neutral placeholders. |
| Rare amounts, distinctive dates or combinations of fields | Consider whether someone could still recognise the record. If they could, do not share it. |
| Hidden sheets, comments, formulas, links and file metadata | Check these too. Prepare a fresh minimal extract rather than sending the original workbook. |

Use neutral row labels such as [ROW A] and [ROW B]. Keep any mapping to the original records in the approved practice system. A label alone does not make an extract anonymous. If you cannot establish that sharing the information is permitted and safe, use the approved process without AI.

The [Office of the Privacy Commissioner's guidance on generative AI](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/) notes the risk that a provider retains or discloses information submitted to its tools. The Commissioner expects agencies to avoid entering personal or confidential data unless they have explicitly confirmed that the provider will do neither. It suggests removing information that would allow re-identification as an alternative, and checking output for re-identification risk. Your firm's restrictions may be stricter.

## Confirm the meaning of the columns

A report total can differ because you selected the wrong period or compared amounts on different bases. Before comparing anything, check the source report and its settings:

- Confirm the cut-off date and whether a transaction date or posting date controls inclusion.
- Check the currency, whether amounts include GST, and how the report expresses debits, credits and reversals.
- Check the exported row count and relevant totals locally against the report. Look for duplicate headers, totals included as transaction rows, and blanks that are not zero.

Do not ask an AI tool to fix a malformed export by filling missing amounts or dates. Return to the source. If the scope or data changes, run your checks again.

## Try a prompt without any client data

A safe starting brief for preparing a reconciliation checklist could be:

```text
Help me plan a month-end review of unmatched receipts.
My local report has row label, transaction date, posting date,
signed amount and status columns. I am not providing its rows.
Suggest checks for duplicates, cut-off and missing references.
Give a short checklist with the evidence I should inspect.
Do not invent transactions, amounts or accounting adjustments.
```

A vague request such as "reconcile my export" gives the tool no boundary and invites it to make decisions. The revised prompt asks for a checklist you can apply yourself, without exposing the records.

## Practise

Choose a month-end report you use regularly. Without uploading it, write down the question you need to answer, the fields strictly needed for that question, and the fields that would have to be removed. If the task is drafting a checklist, see whether a description of the column names is enough. Ask the responsible person at your firm to confirm the permitted approach before using any real extract.
