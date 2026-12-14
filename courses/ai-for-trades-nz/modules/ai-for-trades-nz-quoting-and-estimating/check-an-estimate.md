# Check a material takeoff before pricing

Allow 8 minutes. You're going to use AI to question a list of materials and check a small calculation. The example is a fictional partial takeoff for a deck repair, not a design or a purchasing recommendation.

## Keep the estimator's source of truth

Use the measured site record or current drawing revision, your approved material specification, product information from the supplier and the firm's estimating spreadsheet. The estimator decides the quantities and allowances. The assistant can help spot missing units, possible duplicate entries, unexplained assumptions and arithmetic discrepancies.

![A perspective sketch of a rectangular deck beside three timber samples, a pencil and a calculator](./assets/takeoff-check.png)

Suppose the estimator has copied this small batch of repair notes from the job record. The lengths are invented for the exercise.

| Item | Estimator's verified input | Draft material list |
| --- | --- | --- |
| Deck board section A | 4 pieces, each 1.8 m | 7.2 m |
| Deck board section B | 3 pieces, each 2.4 m | 6.2 m |
| Fixings | Type and quantity pending | 1 box |
| Cuts and wastage | Allowance not yet approved | No allowance shown |

Check each line with your calculator. Section A is 4 × 1.8 = 7.2 m. Section B is 3 × 2.4 = 7.2 m, so the draft is short by 1 m. The combined lengths before cuts and wastage are 14.4 m. This does not tell you how many stock boards to buy: stock lengths, cutting layout and any approved allowance still need to be checked. Fixings cannot be confirmed from the notes.

## Ask for a reconciliation

Paste the following into ChatGPT, Claude or Microsoft Copilot. Use the fictional lines for this exercise.

```text
Review this partial material list against the estimator's input.
Show your arithmetic and keep the original units.
Return a table: source line, draft quantity, recalculated quantity,
discrepancy and question for the estimator.

A: 4 pieces at 1.8 m; draft 7.2 m
B: 3 pieces at 2.4 m; draft 6.2 m
Fixings: type and quantity pending; draft 1 box
Cuts and wastage: allowance not yet approved; no allowance in draft

Do not assume stock lengths, fixing requirements, wastage rates,
product suitability or prices. Mark unavailable facts as pending.
Do not calculate an order quantity.
```

Compare the response with your own calculation. If the assistant reports that all quantities match, it has missed the error. If it picks a fixing type or adds a standard allowance, remove that invented detail.

A useful discrepancy record looks like this:

| Source line | Finding | Action |
| --- | --- | --- |
| A | Matches | Retain verified length. |
| B | Draft 6.2 m; checked 7.2 m | Estimator to correct the spreadsheet. |
| Fixings | One box unsupported | Confirm specification and count. |
| Allowance | Missing | Confirm cutting plan and approved allowance. |

## Check a larger job

If you're checking a long schedule, work in manageable batches with the drawing reference, revision and units in each row. A pasted table can lose a column during copying. Compare row counts and headings with the original data before trusting a reconciliation. Do not mix metres and millimetres without making the conversion explicit.

Where your business approves the use of an AI tool with spreadsheet data, supply the columns necessary for the check. Work on a copy so original formulas and quantities are preserved. Don't paste a client's full plans, commercially sensitive pricing or subcontractor rates into an unapproved service.

A scanner or image-reading assistant may misread a dimension or omit a faint line. Have the estimator read the dimension on the approved drawing or check it on site. A list extracted from a plan is a draft until that review is complete.

## Try it: catch a unit error

A fictional plumbing materials note calls for a length of 600 mm. A draft list says 600 m. Ask the assistant to flag the mismatch without choosing an installation method or product. Check the original unit and correct the estimate in your normal system. Repeat this process with a draft line of your own using invented data.

Before the price leaves the office, check quantities, units, rates, labour, allowances and the final totals independently. Use the current supplier quote and the firm's approved rates, never an AI-generated price.
