# Spreadsheets, formulas, and invoice questions

Allow 8 minutes, including practice. All tables, figures, and customer references in this lesson are illustrative examples.

Spreadsheets and invoices sit at the heart of small business admin: tracking overdue bills, checking job margins, sorting supplier price lists, or figuring out why a formula in an old workbook suddenly shows `#VALUE!`.

ChatGPT, Claude, and Microsoft Copilot are genuinely helpful at explaining formulas, writing new ones, and drafting polite payment reminders. At the same time, this is one of the easiest areas to make an expensive mistake if you ask an AI tool to do arithmetic or tax work it was never built to guarantee.

## What you will practise

- Separate spreadsheet and invoice tasks AI handles well from tasks that belong in your accounting software.
- Write a prompt that produces a testable Excel or Google Sheets formula using invented sample rows.
- Apply Inland Revenue's taxable supply information and record-keeping basics when checking invoice workflows.

## Where AI helps (and where it does not)

| Task | Good use of AI? | Why |
| --- | --- | --- |
| Explaining an existing Excel or Google Sheets formula in plain English | Yes | You can read the explanation and verify it against your sheet |
| Writing a formula (`SUMIFS`, `XLOOKUP`, `IFERROR`) from a sample header row | Yes | Once pasted into Excel or Google Sheets, the spreadsheet calculates the exact result |
| Drafting polite 7-day and 21-day overdue invoice reminder templates | Yes | Saves writing time while you insert real amounts and dates locally |
| Calculating your GST return, payroll, or final invoice totals directly in chat | No | Language models predict text and can make arithmetic or tax-rule errors |
| Uploading full customer ledgers or bank CSVs with real names and account numbers | No | Exposes personal and financial data unnecessarily outside your accounting software |

The rule is straightforward: **use AI to build the formula or wording, and let your spreadsheet or accounting software do the maths**.

## Worked example 1: writing and testing a spreadsheet formula

Imagine the same illustrative garden-care business tracking unpaid invoices in Excel or Google Sheets. The columns are:

- Column A: `Invoice_Ref` (e.g. `INV-001`)
- Column B: `Status` (`Paid`, `Unpaid`, `Disputed`)
- Column C: `Days_Overdue` (number, e.g. `0`, `12`, `35`)
- Column D: `Amount_Incl_GST` (currency)

You want one formula that adds up all `Unpaid` invoices that are more than 14 days overdue, without uploading your real ledger.

### Weak prompt (before)

```text
Give me an Excel formula to add overdue invoices.
```

Because you did not name the columns, sheet layout, or status labels, the AI has to guess cell ranges and column letters, which usually throws an error when you paste it.

### Structured prompt (after)

Run this in ChatGPT, Claude, or Microsoft Copilot using only column headers and invented sample data:

```text
I am using Excel (and may also use Google Sheets).
My sheet has headers in row 1 and data in rows 2 to 200:
- Column B: Status ("Paid", "Unpaid", or "Disputed")
- Column C: Days_Overdue (whole numbers)
- Column D: Amount_Incl_GST (dollar amounts)

Write one formula to sum Column D where Column B is "Unpaid" AND Column C is greater than 14.
Also explain how the formula works in two short sentences and give me a 3-row test check so I can verify it returns the right number.
```

### Checked output

```text
=SUMIFS(D2:D200, B2:B200, "Unpaid", C2:C200, ">14")
```

Before trusting any formula on a real workbook, work on a copy and test it on three invented rows where you already know the exact answer in your head (for example: one `Unpaid` row at 20 days for $100, one `Unpaid` row at 10 days for $50, and one `Paid` row at 30 days for $200; the formula must return `$100`).

> **Tip:** If an old spreadsheet throws `#N/A`, `#REF!`, or `#VALUE!`, paste just the formula and your column headers (never real client names or bank numbers) and ask the AI to explain what each part does and list the top three causes of that error.

## Worked example 2: polite overdue invoice reminders

Chasing late payments is awkward, so it often gets delayed. You can ask ChatGPT, Claude, or Microsoft Copilot to write two calm templates (a gentle 7-day nudge and a firmer 21-day follow-up) with placeholders:

```text
Write two short overdue-invoice reminder emails in plain New Zealand English:
1. Friendly nudge at 7 days overdue.
2. Polite but firm follow-up at 21 days overdue, asking for a payment date or a quick call if there is an issue with the invoice.

Use placeholders [Customer Name], [Invoice Ref], [Due Date], [Amount Incl. GST], and [Your Name].
Keep each email under 80 words. Do not threaten debt collection or invent late fees.
```

Save those two checked templates in your accounting software or email drafts, and always verify in your bank feed that the customer has not already paid before sending a reminder.

## New Zealand invoicing and record-keeping basics (IRD)

If you ask an AI tool "what has to go on a New Zealand GST invoice?", check the answer directly against Inland Revenue (IRD) rather than trusting an older training dataset.

Under IRD's [How taxable supply information for GST works](https://www.ird.govt.nz/gst/tax-invoices-for-gst/how-taxable-supply-information-for-gst-works) rules (which replaced the old single "tax invoice" document rule):

- **Taxable supply information** can be held across records such as invoices, bank statements, supplier agreements, and contracts.
- **What must be shown depends on the supply value:**
  - **$200 or less:** seller's name or trade name, date, description of goods or services, and amount paid or payable.
  - **More than $200 and up to $1,000:** adds the seller's GST registration number (and GST details).
  - **More than $1,000:** adds the buyer's name or trade name and buyer details.
- **28-day timeframe:** for supplies over $200, taxable supply information must be provided to GST-registered buyers within 28 days of a request (or by another date agreed by both parties).
- **7-year record keeping:** under IRD's [Record keeping](https://www.ird.govt.nz/managing-my-tax/record-keeping) rules, businesses must keep all tax records (including electronic records) for at least **7 tax years**, in English or Māori unless IRD approves another language.

> **Warning:** General information only, not tax, financial or legal advice. Check with IRD, an accountant or a licensed adviser before changing your invoicing, GST, or record-keeping setup.

## ChatGPT, Claude, and Microsoft Copilot with spreadsheets

- **ChatGPT** and **Claude** are handy for writing formulas, troubleshooting spreadsheet errors, and drafting invoice reminder templates from column headers and small anonymised samples.
- **Microsoft Copilot** can also help build formulas directly inside Excel depending on your Microsoft 365 plan (see [Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview), as at December 2026), or via browser chat. Even inside Excel, test every generated formula on a copy before saving over your live file.

If you want step-by-step setup and workspace tips for a specific tool, explore *ChatGPT at work: a free introduction for NZ businesses*, *Claude for NZ work: a free introduction*, or *Microsoft 365 Copilot: a free introduction for NZ businesses* in the catalogue. For full privacy and account-safety rules, see *Using AI safely at work*.

<div class="reflection" data-id="sb-m2-admin-workflow" data-min-chars="40">
<div class="reflection-prompt">Pick one admin job from this module (email replies, quotes, meeting notes/SOPs, or spreadsheet formulas) that eats up your week. Write down the exact placeholder inputs you would give an AI tool and the one human check you will always do before using the output.</div>
<div class="reflection-answer">

**Model response:** Weekly quote follow-ups and draft proposals. Inputs: job type, site-visit dot points, explicit exclusions, and placeholders `[Customer Name]` and `[PRICE INCL. GST]`. Human check: calculate all labour, material costs, and GST in my own quoting app and confirm the wording matches quote vs estimate rules before sending.

</div>
</div>

## Key takeaways

- Use AI to write and explain spreadsheet formulas or draft payment reminder templates, while keeping real arithmetic, GST, and ledgers inside Excel, Google Sheets, or your accounting software.
- Test every AI-written formula on a copy with three simple sample rows whose answer you already know.
- Verify New Zealand GST and invoice rules directly against [ird.govt.nz](https://www.ird.govt.nz/gst/tax-invoices-for-gst/how-taxable-supply-information-for-gst-works) (including taxable supply information thresholds and 7-year record keeping) or your accountant.
