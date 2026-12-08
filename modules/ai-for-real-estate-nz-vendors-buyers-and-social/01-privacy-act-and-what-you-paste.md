# Privacy Act 2020 and what you paste into AI

Allow 7 minutes.

Real estate offices handle sensitive personal details every day: vendor contact records, open home registers, buyer pre-approval conversations, and private reasons for selling. When you open ChatGPT, Claude, or Microsoft Copilot to draft an email or summary, it is easy to paste a whole email thread into the chat box without pausing.

Under New Zealand law, the Privacy Act 2020 applies to everyone using AI tools. As the Office of the Privacy Commissioner (OPC) explains, the Act is technology-neutral: the same Information Privacy Principles (IPPs) that govern paper files and CRMs apply when you enter a prompt, receive an output, and act on it.

## Learning outcomes

- Identify which Information Privacy Principles (IPPs) apply when you paste client or buyer notes into ChatGPT, Claude, or Microsoft Copilot.
- Explain why personal and confidential client details must stay out of consumer and unpaid AI tools.
- De-identify real estate notes with square-bracket placeholders before prompting, then check the output for re-identification risk.

## Which Privacy Act 2020 principles govern your AI prompts

The Privacy Act 2020 contains Information Privacy Principles (IPPs 1 to 13, including IPP 3A for indirect collection, which took effect in May 2026). Six principles come up directly when salespeople, property managers, and admin staff use generative AI for client communication:

| Principle | What it requires | How it affects AI prompts |
|---|---|---|
| **IPP 1 (Purpose of collection)** | Collect personal information for a lawful purpose connected with your agency's work, and do not require identifying details if they are not needed. | Keep your notes minimal. Do not copy extra personal background into a drafting prompt. |
| **IPP 3 (Telling people)** | Tell individuals directly why you are collecting their information, who will receive it, and their access and correction rights. | If your agency uses an AI system that handles client personal information, OPC expects plain-language transparency before collection. |
| **IPP 5 (Storage and security)** | Protect personal information with reasonable security safeguards against unauthorised access, use, modification, or disclosure. | OPC warns that prompts in external AI tools can be retained or seen by the provider. Treat unapproved public chats as insecure for client records. |
| **IPP 8 (Accuracy)** | Take reasonable steps to check personal information is accurate, up to date, complete, relevant, and not misleading before using or disclosing it. | Generative AI tools produce confident errors. Review every drafted message against your agency records before sending. |
| **IPP 10 (Limits on use)** | Use personal information for the purpose you collected it, unless an exception applies (such as authorisation or non-identifying form). | Reusing client details to train a third-party AI model is outside the purpose for which a vendor or buyer gave you their contact details. |
| **IPP 11 and IPP 12 (Disclosure and overseas transfers)** | Limit disclosure to others, and do not send personal information overseas unless comparable privacy safeguards apply or the person gives express informed authorisation. | Under section 11 of the Privacy Act 2020, if an overseas AI provider uses your prompts for its own purposes (such as model training), that is treated as a disclosure, triggering IPP 11 and IPP 12. |

Alongside the Privacy Act 2020, **Rule 9.16** of the Real Estate Agents Act (Professional Conduct and Client Care) Rules 2012 (Code of Conduct) prohibits using confidential client information for the benefit of another person or yourself. **Rule 9.17** prohibits disclosing confidential personal information relating to a client unless the client consents in writing, disclosure is required by law or to defend a complaint, or it is consistent with the IPPs in section 22 of the Privacy Act 2020 (Rule 9.17's text still refers to section 6 of the repealed Privacy Act 1993, which now reads as the 2020 principles). **Rule 9.18** limits any permitted disclosure to the appropriate recipient and to the extent necessary.

![A New Zealand real estate salesperson sits at a timber office desk beside an open laptop, a notebook with a pen, and a printed property sheet covered with yellow sticky notes](./assets/privacy-deidentify-desk.png)

## Why client details never go into consumer AI tools

Consumer and unpaid tiers of generative AI tools often retain chat histories and may use prompts to train future models, unless your agency has a verified business agreement and privacy settings that explicitly prohibit retention and training.

Both regulators set a clear baseline:

- **Office of the Privacy Commissioner:** Do not input personal or confidential information into a generative AI tool unless it has been explicitly confirmed that inputted information is not retained or disclosed by the tool provider. OPC notes an alternative is stripping input data of any information that enables re-identification, and states: if in doubt, do not use AI tools to handle personal information.
- **Real Estate Authority (REA):** In its Generative AI guidance (paragraphs 20 and 21), REA warns that an AI provider may be able to see both inputs and outputs, and points to government guidance recommending against inputting personal and client information into external AI tools.

Even if your agency provides a paid workspace in ChatGPT, Claude, or Microsoft Copilot with confirmed business privacy terms, follow your agency's written AI policy and Privacy Impact Assessment before entering any identifiable records. For day-to-day drafting of emails and posts, de-identifying your notes is fast, safe, and works in any approved tool.

## What to strip before you prompt

Personal information under the Privacy Act 2020 covers any information about an identifiable living person. A name is not the sole identifier: combining a street address, a unique family circumstance, and a settlement date can still identify someone.

Strip all of these before pasting notes into ChatGPT, Claude, or Microsoft Copilot:

- Full names of vendors, buyers, tenants, solicitors, or mortgage advisers.
- Street addresses, unit numbers, and Record of Title references.
- Phone numbers, email addresses, bank details, and ID document numbers.
- Financial positions, such as a buyer's pre-approved limit, a vendor's reserve price, or mortgage arrears.
- Personal circumstances, such as separation, ill health, estate sales, or overseas relocation dates.

Replace specific details with clean square-bracket placeholders such as `[Vendor name]`, `[Buyer name]`, `[Property address]`, and `[Inspection date]`, then paste the real details back inside your agency CRM or email client.

## Worked example: before and after

All scenarios in this module are invented for practice. Never paste real client or buyer records into practice chats.

### Before: pasting raw client notes into a chat

```text
Write a polite email to Sarah and Mark Patel at 42 Rata Street, Lower Hutt. Tell them the couple from Sunday's open home, David Chen (021 555 0142, pre-approved to $880k with ANZ), liked the garage but worried about the roof after Sarah mentioned they need a quick sale because Mark starts a new job in Christchurch next month.
```

Count the privacy and confidentiality risks in that single prompt:

- Identifies both vendors by full name and street address.
- Exposes private vendor motivation (job move and urgency to sell), which is confidential client information under Rule 9.16 and Rule 9.17.
- Exposes a buyer's full name, mobile number, lender, and borrowing limit without consent (IPP 5, IPP 10, IPP 11, and potentially IPP 12).

### After: stripping personal and confidential details before prompting

```text
Draft a brief, calm email update to a vendor in plain New Zealand English.

De-identified facts to include:
- Property: [Property address]
- Open home summary: [Number] groups attended on Sunday.
- Key feedback theme: one interested buyer group liked the garaging and asked about the age and condition of the roof.
- Next step: we will follow up with that buyer group once we confirm any roof maintenance receipts or paperwork you hold on file.

Rules:
- Keep it under 120 words.
- Use placeholders [Vendor name] and [Agent signature].
- Do not mention any buyer names, financial limits, or personal reasons for selling.
- Keep the tone factual, supportive, and free of sales hype.
```

**Reviewed AI draft (ready for your check in the agency CRM):**

> Kia ora [Vendor name],
>
> Thank you for having [Property address] ready for Sunday's open home. We welcomed [Number] groups through the property.
>
> One interested group commented positively on the garaging and asked about the age and condition of the roof. If you have any recent roof maintenance records or inspection notes on file, please send them through so we can share accurate details before they take their interest further.
>
> I will call you tomorrow afternoon to run through the full week's enquiry and discuss next steps.
>
> Kind regards,
> [Agent signature]

Notice how nothing in the prompt could identify a living person or reveal confidential motivation, yet the draft saves time and is ready for your quick human check.

## Check outputs for re-identification and breaches

OPC recommends reviewing AI outputs as well as inputs to make sure the result cannot inadvertently re-identify someone. If staff ever accidentally paste sensitive client records into an unapproved tool, treat it as a potential privacy incident and escalate to your agency Privacy Officer or branch manager straight away. Under the Privacy Act 2020, if a privacy breach has caused or is likely to cause serious harm, the agency must notify the Privacy Commissioner (via NotifyUs) and affected people as soon as practically able (OPC notes within 72 hours).

## Try it yourself

Take this invented practice note and rewrite it as a de-identified prompt for ChatGPT, Claude, or Microsoft Copilot:

> "Buyer Alex Turner (alex.t@example.nz) came to 18 Kauri Road, Tauranga on Saturday. He wants to know if the vendor Mrs Reid will take $710,000 before her divorce settlement on 15 June."

<div class="reflection" data-id="re-nz-m2-privacy-redaction" data-min-chars="45">
<div class="reflection-prompt">List every personal or confidential item you removed from the practice note above, and write the safe placeholder version you would actually paste into an AI tool.</div>
<div class="reflection-answer">

**Model response:** Remove the buyer's name and email address (`Alex Turner`, `alex.t@example.nz`), the street address (`18 Kauri Road, Tauranga`), the vendor's name (`Mrs Reid`), the confidential personal circumstance and deadline (`divorce settlement on 15 June`), and any specific price tied to identifiable people. A safe prompt asks for a neutral reply to `[Buyer name]` about `[Property address]` explaining that any offer must be submitted in writing for the vendor's consideration, without disclosing the vendor's personal situation or acceptable price.

</div>
</div>

> **Warning:** Never paste vendor motivation, reserve prices, buyer finance limits, or identifying personal details into consumer AI chats. Under both the Privacy Act 2020 and Code of Conduct Rules 9.16 and 9.17, you and your agency remain accountable for unauthorised disclosure.

## Sources

- [OPC: Privacy Act 2020 and the Information Privacy Principles](https://www.privacy.org.nz/privacy-principles/)
- [OPC: Artificial Intelligence and the Information Privacy Principles](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/)
- [OPC: Generative Artificial Intelligence](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/)
- [OPC: Sending information overseas (IPP 12 and section 11)](https://www.privacy.org.nz/responsibilities/disclosing-personal-information-outside-new-zealand/)
- [OPC: Sorting out privacy breaches](https://www.privacy.org.nz/responsibilities/privacy-breaches/)
- [REA: Generative AI guidance](https://www.rea.govt.nz/real-estate-professionals/industry-guidance-and-information/generative-ai-guidance/)
- [REA: Code of Conduct (Rules 9.16, 9.17, and 9.18)](https://www.rea.govt.nz/real-estate-professionals/obligations/the-code-of-conduct/real-estate-agents-act-professional-conduct-and-client-care-rules-2012/)
