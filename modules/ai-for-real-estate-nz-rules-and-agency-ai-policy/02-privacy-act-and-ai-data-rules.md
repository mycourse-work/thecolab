# Privacy Act 2020, overseas AI tools, and privacy breaches

Allow 7 minutes.

Every real estate office holds sensitive personal information every day: vendor contact records, ID copies collected for Anti-Money Laundering checks, open home registers, buyer finance conditions, tenancy applications, and rent arrears notes. When a staff member pastes any of those details into ChatGPT, Claude, or Microsoft Copilot, the [Privacy Act 2020](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23223.html) applies in full.

As the Office of the Privacy Commissioner (OPC) explains in its [Artificial Intelligence and the Information Privacy Principles guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/), the Privacy Act is technology-neutral. The same legal duties that apply to paper files and email apply to prompts, uploads, and outputs in generative AI tools.

## Learning outcomes

- Apply the key Information Privacy Principles (IPPs 5, 8, 10, and 12, plus IPP 3A for indirect third-party collection) to agency AI use.
- Classify real estate documents into Red, Amber, and Green handling tiers before anyone prompts an AI tool.
- Follow the Privacy Officer's obligations and the NotifyUs process when an accidental AI data leak happens.

## How the Information Privacy Principles apply to AI

The Privacy Act 2020 sets out 13 Information Privacy Principles (IPPs), plus **IPP 3A** (which took effect on 1 May 2026 under the Privacy Amendment Act 2025 to cover notification when collecting personal information indirectly from another source). See the full list on the [OPC Privacy Principles page](https://www.privacy.org.nz/privacy-principles/).

Six principles come up constantly in real estate AI workflows:

- **IPPs 1 to 4 and IPP 3A (Collection and notice):** Collect personal information for a lawful, necessary purpose, and tell people why you are collecting it and who will receive it. From 1 May 2026, IPP 3A adds a notification duty when you collect personal information indirectly from third parties (unless an exception applies). If your agency uses an AI tool in a way that affects clients or handles their personal information, OPC expects plain-language disclosure about how, when, and why the tool is used before collecting that information.
- **IPP 5 (Storage and security):** Protect personal information against loss, unauthorised access, use, or disclosure. OPC notes that this includes prompts and files typed or uploaded into AI tools.
- **IPPs 6 and 7 (Access and correction):** Individuals have the right to ask for access to personal information you hold and to request corrections. Uploading client records into unapproved personal AI accounts makes it hard or impossible to find, correct, or delete those records later.
- **IPP 8 (Accuracy before use):** Check that personal information is accurate, up to date, complete, relevant, and not misleading before using it. Generative AI tools regularly invent confident errors, so human verification is mandatory.
- **IPP 10 (Purpose limits):** Use personal information for the purpose you collected it for. If a free or consumer AI tool reuses prompts to train its models, pasting client data into that tool can breach IPP 10 as well as Code of Conduct Rule 9.17.
- **IPP 12 (Disclosure outside New Zealand):** Most major AI tools process prompts on overseas servers. Under [OPC Principle 12 guidance](https://www.privacy.org.nz/privacy-principles/12/), an agency may disclose personal information to a foreign entity when that entity carries on business in New Zealand and is subject to the Privacy Act, is subject to comparable privacy laws or a prescribed country or binding scheme, has comparable contractual safeguards (such as OPC model contract clauses), or when the individual expressly authorises the disclosure after being informed that protections may not be comparable.

> **Important:** Both OPC and REA state the practical default clearly. In its [Generative Artificial Intelligence guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/), OPC advises agencies not to input personal or confidential information into a generative AI tool unless it has been explicitly confirmed that the provider will not retain or disclose it (or the data is stripped of anything that allows re-identification). On its AI overview page, OPC adds: if in doubt, do not use AI tools to handle personal information.

## What OPC expects before an agency adopts AI

Before rolling out ChatGPT, Claude, or Microsoft Copilot across a real estate office, OPC sets eight clear expectations for organisations:

1. **Senior leadership approval:** The principal or directors review the risks and explicitly approve which AI tools staff may use.
2. **Necessity and proportionality:** Check whether an AI tool is genuinely needed or whether a standard template or CRM feature already does the job with less privacy risk.
3. **Privacy Impact Assessment (PIA):** Complete a PIA before adopting a generative AI tool that touches personal information, check how the vendor handles retention and training, and update the PIA regularly.
4. **Plain-language transparency:** Tell clients clearly how, when, and why AI is used if it affects them or their personal information.
5. **Engagement with Māori:** Consider potential impacts on Māori communities and information, and build clear procedures for managing those risks.
6. **Accuracy, access, and correction procedures:** Document how staff check AI outputs and handle client access or correction requests.
7. **Human review before acting:** A human must review every AI output before sending an email, publishing copy, or acting on a summary.
8. **No provider retention or model training on client data:** Confirm contractual non-training and non-disclosure settings, or strip all identifying details before prompting.

## Red, Amber, and Green data tiers for NZ agencies

A simple three-colour rule prevents guesswork at the desk:

| Tier | Examples in a real estate office | Allowed AI handling |
|---|---|---|
| **Red (Never paste into external AI)** | AML identity documents (passports, driver licences), bank account details, trust account records, private vendor financial distress notes, tenant medical or family-violence details, signed sale and purchase agreements with personal details. | Keep inside approved NZ CRM, AML, or trust accounting systems. Do not paste or upload into public or unapproved AI chats. |
| **Amber (De-identify before prompting)** | Vendor motivation emails, buyer offer feedback, property inspection complaints, tenancy arrears histories, LIM or builder's report excerpts linked to an identifiable owner. | Replace names, phone numbers, email addresses, exact street addresses, and unique identifiers with placeholders (`[Vendor]`, `[Address]`, `[Tenant]`), and check overseas transfer rules (IPP 12) plus a completed PIA before using a paid business account with training turned off. |
| **Green (OK in approved AI tools)** | Generic templates, public suburb guides, blank open home checklists, de-identified property feature lists, plain-English rewrites of public REA or Tenancy Services rules. | Safe to draft in agency-approved ChatGPT, Claude, or Microsoft Copilot accounts, followed by human fact-checking before publishing. |

![Hands in a charcoal wool sleeve neatly arrange matte red, amber, and sage green cardboard folders on a sunlit light oak desk beside a closed silver laptop and white coffee mug, with Auckland harbour and the Sky Tower visible through the window](./assets/privacy-data-sorting-desk.png)

## Privacy Officer duties and notifiable privacy breaches

Under section 201 of the Privacy Act 2020 (explained on the [OPC Privacy Officers page](https://www.privacy.org.nz/responsibilities/privacy-officers/)), every New Zealand organisation that handles personal information must appoint at least one **Privacy Officer**. You do not need to register that person with OPC, though listing their contact details in your privacy policy helps clients and OPC reach them. In a smaller agency, the principal or branch manager often holds this role and serves as the agency's breach lead; larger agencies may assign a compliance manager.

The Privacy Officer oversees compliance with the IPPs, handles client complaints and access or correction requests, and acts as the agency's liaison with OPC.

What if a salesperson accidentally uploads an unredacted vendor appraisal, open home sign-in sheet, or AML passport scan into a personal public AI account? Treat it immediately as a potential privacy breach under the [OPC privacy breach guidance](https://www.privacy.org.nz/responsibilities/privacy-breaches/):

1. **Contain:** Stop further sharing, delete the chat or uploaded file where the tool allows, and check account sharing and training settings.
2. **Escalate internally:** Notify your agency's Privacy Officer and supervising branch manager or principal straight away.
3. **Assess serious harm:** Use the statutory factors in section 113 of the Privacy Act 2020 (within the notifiable breach rules in sections 112 to 117) to assess whether the breach has caused, or is likely to cause, **serious harm** (such as identity theft, financial fraud, blackmail, psychological harm, or physical safety risks, considering any vulnerable individuals such as victims of family violence).
4. **Notify OPC and affected people:** If serious harm has occurred or is likely, you have a legal duty to notify OPC through the [NotifyUs tool](https://www.privacy.org.nz/responsibilities/privacy-breaches/notify-us/) and tell affected individuals as soon as practicable. OPC expects notification **ideally within 72 hours** of becoming aware of a notifiable breach, even if your internal investigation is still underway. Do not include the leaked personal information itself inside your NotifyUs submission.

## Worked example: before and after

All names and details below are invented for practice.

### Before: pasting raw client details into a public chat

```text
Summarise this email from my vendor Sarah Patel (021 555 0194, 42 Harbour View Rd, Nelson) who is going through a messy divorce and needs a quick sale before her bank forces a mortgagee sale next month, and draft a reply reassuring her.
```

**Why this fails:** That prompt exposes a named individual's full contact details, street address, marital dispute, and acute financial distress to an external AI provider. It risks breaching Code of Conduct Rule 9.17 and Privacy Act IPPs 5, 10, and 12.

### After: stripping identifiers before prompting

Run this prompt in ChatGPT, Claude, or Microsoft Copilot:

```text
Draft a calm, supportive reply email in plain New Zealand English from a real estate salesperson to a residential vendor.

Context (de-identified):
- The vendor has asked to prioritise a prompt sale due to personal timing pressures.
- Confirm we can review realistic pricing and marketing timelines together at a private meeting tomorrow.
- Remind the vendor that we will not share their personal reasons for selling with prospective buyers unless they instruct us in writing.
- Recommend they keep their lawyer informed on timing and settlement options.

Rules:
- Keep it under 130 words.
- Use placeholders [Vendor name], [Meeting time], and [Salesperson name].
- Do not make promises about achieving a specific sale price or timeframe.
```

**Reviewed AI draft:**

> Kia ora [Vendor name],
>
> Thank you for letting me know your preferred timing. Let us meet privately at [Meeting time] to look through current comparable sales, realistic pricing options, and a marketing timeline that suits your schedule.
>
> Your personal circumstances stay confidential, and we will not share your reasons for selling with prospective buyers unless you ask us to in writing. I also recommend keeping your lawyer updated as we plan settlement dates and conditions.
>
> Please let me know if [Meeting time] works, or suggest another time that suits you.
>
> Kind regards,
> [Salesperson name]

The model produced a clean, practical reply without ever seeing a client name, address, phone number, or sensitive personal situation.

## Try it yourself

Take an invented scenario where a property manager wants to ask ChatGPT, Claude, or Microsoft Copilot to rewrite a tense email about a tenant who is two weeks behind on rent after a medical hospital stay. Write a de-identified prompt using square-bracket placeholders that leaves out the tenant's name, address, and health details.

<div class="reflection" data-id="re-nz-m4-privacy-deidentify" data-min-chars="45">
<div class="reflection-prompt">Which details did you strip out before prompting, and which Information Privacy Principles and breach steps would apply if someone accidentally pasted the tenant's medical note into a free public AI chat?</div>
<div class="reflection-answer">

**Model response:** Replace or remove the tenant's full name, address, contact details, rent ledger account numbers, and any medical or health information. Pasting a tenant's identifiable health note into an unapproved public AI tool risks breaching IPP 5 (security), IPP 10 (purpose limits), and IPP 12 (overseas disclosure). If it happened, staff should immediately escalate to the agency's Privacy Officer to contain the chat, assess whether serious harm is likely using the section 113 factors (within sections 112 to 117), and notify OPC via NotifyUs (ideally within 72 hours) and the affected tenant if it meets the notifiable breach threshold.

</div>
</div>

## Key takeaways

- The Privacy Act 2020 is technology-neutral: IPPs 1 to 13 apply to AI prompts, uploads, and outputs, and IPP 3A (effective 1 May 2026) adds notification duties when collecting client details indirectly from third parties.
- Check IPP 12 and complete a Privacy Impact Assessment before letting personal information reach overseas AI providers; when in doubt, strip identifiers or keep the data out of AI tools.
- Every New Zealand agency must appoint a Privacy Officer and prepare a breach plan using OPC's NotifyUs workflow (targeting notification within 72 hours for serious-harm breaches).
