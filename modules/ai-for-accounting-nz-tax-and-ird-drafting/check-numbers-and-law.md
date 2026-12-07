# Check tax dates, amounts, and law

Tax drafting often includes details that are easy to miss in a fluent paragraph. A generated date may look familiar. A rate might be from another country or year. A section number could be real but deal with a different subject. In this lesson, you will check the substance before editing the wording.

## What you will practise

- Spot an overgeneralised rule and repair the wording.
- Separate verifying the figures from deciding the tax treatment.
- Keep unverified dates, amounts, and legal conclusions out of released drafts.

## Worked example: a GST reminder

Suppose an AI proposes this sentence for a general reminder:

> GST payment and filing are always due on the 28th of the month following the taxable period.

Stop at the word "always". [IRD's Paying GST page](https://www.ird.govt.nz/gst/filing-and-paying-gst-and-refunds/paying-gst) gives the usual deadline as the 28th of the following month, with the following two taxable-period exceptions.

| Taxable period ends | Date in IRD's general guidance |
| --- | --- |
| 31 March | 7 May |
| 30 November | 15 January |

The table shows why the draft's universal statement is unreliable. It is an extract of the general guidance, not a schedule for a particular year or client.

The actual reminder still needs the verified filing and payment date. Check the year-specific dates in the current IRD information and the relevant period in the approved practice records. Do not calculate a deadline from the general rule without checking the applicable date.

A draft ready for internal review might read:

> Please provide the remaining GST records for [taxable period] by [agreed records deadline]. The return and payment deadline is [confirmed due date].

The records deadline is the practice's agreed date. Keep it separate from the IRD due date. Do not type an approximate date into either placeholder just to make the draft look complete.

## Check every figure

Use the approved ledger, GST report, return working papers, and supporting records. You might be using a Xero or MYOB report within the practice's approved workflow. Do the numerical checks there, not by asking the AI to supply figures.

For each amount in a draft:

1. Find the working paper or report it comes from. Check the entity, period, and whether the amount is tax-inclusive or tax-exclusive.
2. Compare the amount with the approved calculation. Recalculate any derived total in the approved system.
3. Check whether the amount represents a liability, credit, estimate, or amount already paid. Make sure the draft does not change what the figure means.
4. Have the qualified reviewer assess the tax treatment and any adjustments.

If a figure has no supporting record, mark it as unverified. A plausible-looking dollar amount is not evidence. Correct arithmetic does not establish eligibility, classification, or the right tax treatment.

## Review the legal wording separately

Look for statements such as "you are entitled to", "you must", "IRD will accept", or "under section [reference]". These may assert a legal obligation, an entitlement, or a decision that has not yet been made.

Check the source in full, including dates and conditions. For legislation, locate the exact provision in the relevant version of the Act on the official legislation site. Check whether the source supports the statement for the scope of your question. If it needs interpretation, refer it to the qualified reviewer. Avoid softening an unsupported conclusion into a guess, such as "you are probably entitled to". Remove it or flag the open question internally.

## Ask AI to identify claims

Use this prompt with a de-identified outline and verified public material. Keep the actual amounts and records outside the tool.

```text
Review this draft as a checklist of claims to verify.

List every statement containing a date, rate, amount,
legal reference, obligation, or entitlement.
For each one, identify the supporting passage in the
public source text I supply, or mark "not verified".
Do not add new figures, dates, legal conclusions, or sources.
Keep placeholders unchanged.

Draft outline: [insert outline]
Checked public text: [insert text with title and URL]
```

The output is another draft. Read the original yourself to find claims the tool missed or misclassified. For each gap, decide whether you need an updated source, a record from the practice system, or a qualified tax judgement.

## Apply it

Take the GST reminder at the top of this lesson. Write a note to the colleague who drafted it explaining why you would hold it for review. Identify the two dates you need to check: when the practice wants records and when the return and payment are due. Leave both as placeholders, as no client or actual year-specific deadline has been supplied.

## Key takeaways

- Even commonly used tax rules can have exceptions.
- A source check, a numerical check, and a tax treatment review are different tasks.
- Hold the draft if information is missing.

### References

- Inland Revenue, [Paying GST](https://www.ird.govt.nz/gst/filing-and-paying-gst-and-refunds/paying-gst), checked on 7 December 2026.
