# Drafting clear quotes and proposals

Allow 8 minutes, including practice. All jobs, prices, and business situations in this lesson are illustrative examples.

After a busy site visit or discovery call, most small business owners end up with messy notes: half a page on a clipboard, a few dot points on a phone, and three follow-up questions in their head. Turning those notes into a clear written quote or proposal often gets pushed to Sunday night.

AI tools can take your rough scope notes and arrange them into a clean, readable document in minutes. The crucial rule is simple: **let AI organise the wording, never the pricing or legal commitments**.

![Two colleagues seated at an oak table in a bright office overlooking a sunlit courtyard, looking down at a blank clipboard alongside a yellow tape measure, a calculator, a ceramic mug, and a tablet showing abstract colourful chart blocks](./assets/quote-review-table.png)

## What you will practise

- Tell the difference between a binding quote and an estimate under New Zealand rules.
- Turn rough job notes into a structured proposal with clear inclusions, exclusions, and open questions.
- Catch invented warranties, missing exclusions, or guessed numbers before anything reaches a customer.

## Quotes and estimates in New Zealand: know the difference

Before you ask an AI tool to put a heading at the top of your document, make sure you choose the right word. According to the Commerce Commission's guidance on [quotes, estimates and invoicing](https://www.comcom.govt.nz/business/dealing-with-typical-situations/quotes-estimates-and-invoicing/):

- **A quote** is an offer to do a job for a certain price. Once the customer accepts it, there is a contract to do the work for that price. If extra work comes up that was not covered in the original quote, you must get the customer's agreement to change the price.
- **An estimate** is the nearest price, or range of prices, you can give based on past experience. It must be made honestly on reasonable grounds, and any limits, conditions, or reasons the price might vary significantly must be spelled out clearly.
- **GST and fees:** Quotes and estimates should be inclusive of GST, and if you charge a fee just to prepare a quote or estimate, you must tell the customer before agreeing to provide it.
- **Specific products:** If you quote for a specific product, you must supply that product unless the customer agrees to an alternative.

AI tools often mix up the words "quote" and "estimate" or quietly add language like "all-inclusive" or "guaranteed turnaround". In New Zealand, careless wording on a quote can lock you into costs you did not intend.

> **Important:** General information only, not legal advice. Check the Commerce Commission's [quotes, estimates and invoicing](https://www.comcom.govt.nz/business/dealing-with-typical-situations/quotes-estimates-and-invoicing/) guide or speak with a lawyer if you are unsure about your contract terms.

## Worked example: turning rough notes into a structured proposal

Suppose you are using the same illustrative small commercial garden-care business in Christchurch. You walk around a café courtyard and type quick notes on your phone:

```text
Courtyard tidy up - 2 staff, probably 1 full day.
Trim hedges along back fence, clear leaves from drains, weed pavers, top up bark mulch (client to confirm colour/type).
Green waste removal included up to 1 trailer load.
Not doing irrigation repairs or tree work over 3m.
Need water tap access + side gate unlocked by 8am.
Price still to calculate once bark cost confirmed.
Valid 14 days.
```

### Weak prompt (before)

```text
Turn these notes into a professional quote for a café courtyard tidy up.
```

An unchecked prompt like this commonly invents details to make the quote look finished:

- It may guess a dollar price, or decide for you whether GST is included. Commerce Commission guidance says quotes and estimates should be inclusive of GST, so choose how GST is shown yourself and make it clear on the quote.
- It may promise "complete removal of all green waste" instead of your limit of one trailer load.
- It may drop your exclusions (no irrigation repairs, no tree work over 3 m) or add a made-up "100% satisfaction guarantee".

### Structured prompt (after)

Run this prompt in ChatGPT, Claude, or Microsoft Copilot (without pasting the customer's real name, street address, or contact details):

```text
Turn these illustrative site-visit notes into a clean written ESTIMATE (not a fixed quote) in plain New Zealand English.

Notes:
- Job: commercial courtyard tidy-up, estimated 2 staff for 1 full day.
- Included: trim hedges along back fence, clear leaves from courtyard drains, weed pavers, top up bark mulch (type/colour still to be confirmed by customer).
- Green waste: removal included up to 1 standard trailer load.
- Excluded: irrigation repairs; tree work above 3 metres.
- Site access needed: working water tap and side gate unlocked by 8 am.
- Pricing: leave [ESTIMATED RANGE INCL. GST] as a placeholder until bark supply cost is confirmed.
- Validity: [EXPIRY DATE, e.g. 14 days from issue].

Formatting rules:
- Use clear headings: Summary, What is included, What is excluded, Site access and assumptions, Pricing and next steps.
- List any unconfirmed items under "Details to confirm before booking".
- Do not invent prices, warranties, timelines, payment terms, or extra services.
- Keep language clear and practical for a New Zealand business.
```

### Checked draft comparison

| Unchecked AI draft risk | Checked draft result |
| --- | --- |
| Calls the document a "Fixed Quote" and guesses $950 + GST | Clearly titled "Estimate", leaves `[ESTIMATED RANGE INCL. GST]` for you to calculate in your pricing sheet |
| Promises "full green waste removal" | States "Green waste removal up to 1 standard trailer load; additional loads quoted separately with your approval" |
| Hides exclusions in fine print or omits them | Puts "Excluded: irrigation repairs and tree work above 3 metres" in its own clear bullet section |
| Assumes mulch type is agreed | Flags "Bark mulch colour and grade" under "Details to confirm before booking" |

## A five-point check before you send any quote or proposal

Before you copy the draft into your quoting or accounting software (or Word template) and hit send, run this quick check:

1. **Quote or estimate?** Make sure the title and wording match whether the price is fixed or an honest range.
2. **Your own numbers:** Calculate materials, labour, margin, and GST yourself in your spreadsheet or quoting app, never from an AI guess.
3. **Clear exclusions and assumptions:** Confirm every limit from your notes survived the rewrite.
4. **Exact products and variations:** Check that named materials or brands are accurate, and explain how variations will be agreed before extra work starts.
5. **Real customer details added locally:** Put the customer's name, business address, validity date, and your terms in your own document app.

## ChatGPT, Claude, and Microsoft Copilot for proposals

- **ChatGPT** and **Claude** work well when you paste rough phone notes and your standard section headings, then copy the clean text into your quoting software.
- **Microsoft Copilot** can apply the same structured prompt inside Word depending on your Microsoft 365 plan (see [What is Microsoft Copilot?](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview), as at December 2026), or in the browser on an approved account.

Whichever tool you pick, keep a master prompt with your standard sections (Summary, Inclusions, Exclusions, Assumptions, Pricing placeholders, Next steps) so every proposal goes out in a consistent format.

## Try it with your own blank template

Pick a job you quote for often. Write six rough dot points using invented job details (never a real client's name or address), include two clear exclusions, and run the structured prompt above. Check whether the AI kept every exclusion intact and left every price as a placeholder.

## Key takeaways

- Under Commerce Commission guidance, an accepted quote is a binding contract for that price, while an estimate is an honest nearest price or range with limits spelled out clearly.
- Use AI to turn rough notes into clear sections (inclusions, exclusions, assumptions, questions to confirm), while keeping pricing, GST, and final terms in your own hands.
- Always prompt with placeholders like `[PRICE INCL. GST]` and explicitly forbid invented warranties or extra scope.
