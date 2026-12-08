# The Privacy Act 2020 rules that apply to AI prompts

Allow 8 minutes.

New Zealand does not have a separate "AI Privacy Act". The Office of the Privacy Commissioner (OPC) states plainly that the **Privacy Act 2020** applies to every New Zealand business, sole trader, and organisation using AI tools whenever personal information is involved.

> **Important:** General information only, not legal advice. Check with your privacy officer, a lawyer, or the Office of the Privacy Commissioner if you are unsure.

![Overhead view of a wooden office desk beside a sunlit harbour window showing a paper document with black redaction bars next to a black marker, a closed dark notebook with a pen, and the edge of a silver laptop.](./assets/redaction-desk.png)

## Why everyday prompts trigger the Act

Under the Privacy Act 2020, personal information means information about an identifiable individual. It covers customer records, job applications, staff rosters, complaint emails, health notes, and photos. If you remove a person's name but leave enough context to work out who they are (such as a rare job title at a five-person firm, a unique street address, or an IRD number), the text is still personal information.

The Privacy Act sets out Information Privacy Principles (IPPs) in section 22. Three principles come up every time a team member considers pasting personal information into ChatGPT, Claude, or Microsoft Copilot: **IPP 5**, **IPP 11**, and **IPP 12**.

## IPP 5: Storage and security of personal information

Under [Information Privacy Principle 5](https://www.privacy.org.nz/privacy-principles/5/), an organisation that holds personal information must protect it with security safeguards that are reasonable in the circumstances against loss, unauthorised access, use, modification, disclosure, or other misuse.

IPP 5 also includes a second part that catches many small businesses off guard: if it is necessary to give personal information to another organisation to provide a service to you, you must do everything reasonably within your power to prevent unauthorised use or disclosure of that information.

In practice for AI tools, IPP 5 means:

- Do not paste customer or employee records into an unapproved personal or free AI account whose terms allow training or broad reuse.
- Check that your business uses an approved commercial account with clear data-handling terms, proper access controls, and staff rules on what may be uploaded.
- Prefer removing personal identifiers altogether whenever the task still works without them. If personal information never enters the prompt, it cannot leak from the chat.

## IPP 11: Limits on disclosure

Under [Information Privacy Principle 11](https://www.privacy.org.nz/privacy-principles/11/), an organisation must not disclose personal information to another person or organisation unless an exception applies. Common exceptions include:

- Disclosure is one of the purposes for which you collected the information, or is directly related to that purpose.
- The individual concerned authorises the disclosure.
- The information is used in a form in which the individual is not identified.

Suppose a customer emails their phone number and home address so you can deliver an order (illustrative example). They expect you to use those details to fulfil the delivery. They do not expect those details to be fed into a consumer AI tool that uses prompts to train future models. Removing identifying details before you paste brings the task outside the personal-information risk entirely.

## IPP 12: Disclosing personal information outside New Zealand

Most mainstream AI tools process prompts on servers outside New Zealand. [Information Privacy Principle 12](https://www.privacy.org.nz/privacy-principles/12/) sets rules whenever a New Zealand business discloses personal information to a foreign person or organisation.

**Section 11** of the Privacy Act 2020 draws a practical line between an overseas processor acting strictly on your behalf and an overseas provider using your data for itself:

```mermaid
flowchart TD
    A[Personal info sent to overseas AI provider] --> B{Does provider only store or process on your behalf?}
    B -->|Yes, no own-purpose use or model training| C[Section 11 agent rule: treated as held by you, IPP 12 does not apply, IPP 5 security still applies]
    B -->|No, provider may train models or use for own purposes| D[Cross-border disclosure: IPP 11 and IPP 12 apply in full]
    D --> E[Must verify comparable safeguards, model clauses, NZ Privacy Act coverage, or informed authorisation]
```

- **When the overseas AI vendor acts strictly as your agent (section 11):** If an overseas cloud or AI provider stores or processes personal information solely on your behalf and does not use or disclose it for its own purposes (such as training its own models), OPC guidance explains that this is treated as your business still holding the information. IPP 12 does not apply to that transfer, although you remain fully responsible for security under IPP 5 and for handling any privacy breach.
- **When the overseas AI vendor can use your prompts for its own purposes:** If the tool's terms allow the provider to use your prompts to train its models or for its own independent purposes (common on consumer or free accounts without opt-out, or when thumbs-up/down feedback is submitted under some terms), sending personal information is a cross-border disclosure. IPP 11 and IPP 12 apply in full.

Under IPP 12, you may disclose personal information to an overseas organisation (under a permitted IPP 11 ground) only if at least one of these stand-alone conditions is met:

1. The individual concerned authorises the disclosure **after** you expressly inform them that the overseas organisation may not be required to protect their information in a way that, overall, provides comparable safeguards to New Zealand's Privacy Act.
2. The receiving organisation carries on business in New Zealand and you believe on reasonable grounds that it is subject to the New Zealand Privacy Act for that information.
3. You believe on reasonable grounds that the receiving organisation is subject to privacy laws (including of a prescribed country) or a prescribed binding scheme that, overall, provide comparable safeguards to New Zealand's Privacy Act.
4. You otherwise believe on reasonable grounds that the receiving organisation is required to protect the information with overall comparable safeguards, for example under an agreement using the OPC's [model contract clauses](https://www.privacy.org.nz/responsibilities/disclosing-personal-information-outside-new-zealand/).

> **Tip:** The Office of the Privacy Commissioner provides a free online Principle 12 Decision Tree and Model Contract Clauses Agreement Builder on its [Sending information overseas](https://www.privacy.org.nz/responsibilities/disclosing-personal-information-outside-new-zealand/) page.

## Two other Privacy Act points worth noting

- **Do a short Privacy Impact Assessment (PIA) before rolling out a tool:** OPC's [Artificial Intelligence guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/) recommends completing a PIA before deploying an AI tool that handles personal information, and reviewing outputs with human oversight so inaccurate AI claims do not harm people (IPP 8 accuracy). For a small New Zealand firm, a PIA can be a clear one-page record of what data enters the tool, what the vendor's terms say, and who signed it off.
- **Indirect collection (IPP 3A):** [Information Privacy Principle 3A](https://www.privacy.org.nz/privacy-principles/3a/) requires agencies that collect personal information indirectly (from a source other than the individual themselves) to notify that person, unless a listed exception applies. Avoid pasting scraped profiles or third-party data about individuals into AI tools without checking whether you have a lawful purpose (IPP 1) and a plan to meet IPP 3A and a notification plan.

## Pause and practise

<div class="reflection" data-id="using-ai-safely-nz-m1-redaction-plan" data-min-chars="50">
<div class="reflection-prompt">Think of one regular document or email in your workplace that contains personal information (do not enter real names here). Which details would you remove before using an AI tool to draft or summarise it?</div>
<div class="reflection-answer">

**Model response:** For a customer complaint summary (illustrative example), I would remove the customer's full name, email address, phone number, street address, invoice or account number, and any unique detail that identifies them in a small town. I would keep only the general issue, timeline, and desired outcome, then re-insert the real details in our own email system after checking the draft.

</div>
</div>

## Key takeaways

- The Privacy Act 2020 applies to every New Zealand business using AI with personal information.
- IPP 5 requires reasonable security safeguards and requires you to take reasonable steps to prevent unauthorised use or disclosure by service providers.
- IPP 11 limits disclosure to purposes connected to collection or authorised by the person, while IPP 12 adds cross-border rules whenever an overseas AI provider uses data for its own purposes (such as model training).
- Removing identifying details before pasting is the quickest way to reduce Privacy Act exposure in daily work.

## Official sources

- [Privacy Act 2020 (New Zealand Legislation)](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23223.html)
- [OPC: Information Privacy Principles overview](https://www.privacy.org.nz/privacy-principles/)
- [OPC: Principle 5 - Storage and security of information](https://www.privacy.org.nz/privacy-principles/5/)
- [OPC: Principle 11 - Disclosure of personal information](https://www.privacy.org.nz/privacy-principles/11/)
- [OPC: Principle 12 - Disclosure outside New Zealand](https://www.privacy.org.nz/privacy-principles/12/)
- [OPC: Sending information overseas (decision tree and model clauses)](https://www.privacy.org.nz/responsibilities/disclosing-personal-information-outside-new-zealand/)
- [OPC: Principle 3A - Collection of information from another source](https://www.privacy.org.nz/privacy-principles/3a/)
- [OPC: Artificial Intelligence and the Information Privacy Principles](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/)
