# Vetting an AI vendor or tool before you sign up

Allow 8 minutes, including the reflection exercise below.

Every week a new AI app promises to automate quotes, summarise calls, or draft reports. Before you put a business credit card down or let staff connect work data, spend ten minutes checking six areas. You do not need to be a security engineer to spot the difference between a mature commercial vendor and a risky weekend wrapper.

![Over-the-shoulder view of an office manager in an olive button-up shirt with their chin resting on one hand while holding a black pen, looking at a silver laptop screen displaying an abstract two-column checklist with blue and green status dots beside a speckled mug, kraft string-tie folder, and blurred printed notes.](./assets/vendor-vetting-desk.png)

## The six-point AI vendor vetting checklist

Check each of these six areas on the vendor's official privacy policy, terms of service, and trust centre before approving the tool for work.

### 1. Data use and model training

- **What to check:** Does the specific plan you are buying exclude your prompts, uploads, and outputs from model training by default?
- **Watch out for:** Vendors that exclude training on "Enterprise" plans while still training on "Starter", "Pro", or free plans, or tools that send conversations to human reviewers when someone clicks a thumbs-up or thumbs-down button.
- **Red flag:** Vague marketing lines such as "we respect your privacy" without a clear written statement in the terms or Data Processing Addendum (DPA).

### 2. Retention and deletion

- **What to check:** How long does the vendor store prompts, uploaded files, and outputs after a user deletes a chat or cancels the account?
- **Watch out for:** Safety and abuse-monitoring logs. Even when a deleted chat disappears from your screen straight away, commercial providers commonly keep backend copies for a set window (for example, up to 30 days on deleted chats or longer if an automated safety filter flags a policy violation). Check whether zero-data-retention (ZDR) or custom retention settings are available if you handle sensitive material.
- **Red flag:** No stated deletion timeline, or terms that let the vendor keep uploaded files indefinitely after you cancel.

### 3. Data location, sub-processors, and the Privacy Act 2020

- **What to check:** Where are the servers located, and which underlying AI model providers (sub-processors) receive your prompts? Many niche AI apps are wrappers that send your text on to OpenAI, Anthropic, Google, or another cloud API behind the scenes.
- **How New Zealand law applies:** Under [section 11 of the Privacy Act 2020](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23318.html), sending personal information to an overseas provider that stores or processes it strictly on your behalf (and never uses it for its own purposes) is treated as still held by you rather than a cross-border disclosure under [Information Privacy Principle 12 (section 22)](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23342.html), though your Principle 5 security duties still apply in full. If the vendor or a sub-processor can use personal information for its own purposes (such as model training), that is a disclosure under IPP 11, and IPP 12 also applies if it is offshore, so you must verify comparable safeguards, model contract clauses, Privacy Act coverage, or informed authorisation.
- **Practical tip:** For tools that will handle meaningful personal information, the Office of the Privacy Commissioner's [AI guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/) recommends doing a proportionate Privacy Impact Assessment (PIA) before you start.

### 4. Security posture and independent assurance

- **What to check:** Does the vendor publish a security or trust page stating encryption in transit (TLS 1.2 or higher) and at rest (such as AES-256), plus independent third-party assurance?
- **Plain-English guide to two common reports:**
  - **SOC 2 Type II:** An independent auditor tested the vendor's security controls over a period of time (not just on one day) against recognised trust criteria such as security and confidentiality.
  - **ISO/IEC 27001:** An independent certification showing the vendor operates a formal Information Security Management System. Some AI vendors also hold ISO/IEC 42001 (AI management systems) or ISO/IEC 27018 (cloud privacy).
- **Watch out for:** A vendor claiming "SOC 2 compliant" without stating whether it is Type I (point in time) or Type II (tested over months), or without clarifying which products and plans are in scope. A certificate is a helpful floor, not a guarantee on its own.

### 5. Admin and access controls

- **What to check:** Can you manage individual user seats from an admin console, enforce MFA or SAML Single Sign-On (SSO), and remove a departing employee's access in seconds?
- **Watch out for:** Some tools lock SSO, audit logs, or workspace data export behind expensive enterprise tiers. Know what controls your chosen plan actually includes before committing, and make sure MFA works cleanly on the tier you are buying.

### 6. Contract terms, ownership, and exit

- **What to check:** Do the commercial terms state that your business owns its inputs and outputs (to the extent permitted by law)? How much notice does the vendor give before changing privacy terms? Can you export your data and delete the workspace if you leave?
- **Red flag:** Consumer click-through terms with no Data Processing Addendum, unilateral rights to reuse uploaded content for marketing or product development, or no way to bulk-delete company data on exit.

## Where to verify the major AI providers

Never rely on blog posts or hearsay when plan rules change often. Check the official vendor trust and privacy pages directly on the day you buy:

| Provider | Official privacy and commercial terms | Official trust and compliance portal | What to verify for your plan |
|---|---|---|---|
| **OpenAI (ChatGPT)** | [Enterprise privacy at OpenAI](https://openai.com/enterprise-privacy/) | [OpenAI Trust Portal](https://trust.openai.com/) | Confirm Business or Enterprise seat scope, training exclusion, DPA availability, MFA/SSO support, and SOC 2 Type II / ISO scope |
| **Anthropic (Claude)** | [Anthropic Privacy Center](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) | [Anthropic Trust Center](https://trust.anthropic.com/) | Confirm Team or Enterprise commercial terms, retention rules, SAML SSO availability, and SOC 2 Type II / ISO 27001 scope |
| **Microsoft (Copilot)** | [Microsoft Copilot Chat Privacy and Protections](https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections) | [Microsoft Trust Center](https://www.microsoft.com/en-us/trust-center) | Confirm staff sign in with commercial Microsoft Entra ID so Enterprise Data Protection, DPA terms, and Entra MFA/Purview policies apply |

### Vetting smaller third-party AI apps and wrappers

Smaller niche tools (meeting recorders, quoting helpers, industry add-ons) need extra care because they often combine their own database with a third-party model API:

1. Check their sub-processor list to see which AI model APIs receive your prompts.
2. Confirm they connect to those model APIs under commercial no-training terms (not a consumer plan).
3. If a small vendor has no trust page, no clear privacy policy, no deletion timeline, and no named company or support contact behind it, treat it as **Tier 3 (Not allowed for work data)** until it proves otherwise.

## Copyable 10-minute vendor vetting checklist

Copy this table into a shared folder and fill in one row per tool before approving it:

```markdown
Tool name and URL:
Business purpose and data types involved:
Plan tier being evaluated:
Checked by / Date:

1. Training off by default on this plan? (Yes / No + source URL):
2. Retention and deletion timeline stated? (Yes / No + details):
3. Hosting location & sub-processors checked (IPP 5 / s 11 / IPP 11 / IPP 12)? (Yes / No + notes):
4. Encryption & independent assurance (SOC 2 Type II / ISO 27001)? (Yes / No + scope):
5. Individual seats, MFA/SSO, and clean offboarding supported? (Yes / No + notes):
6. Commercial terms / DPA, output ownership, and exit deletion clear? (Yes / No + notes):

Decision: [ ] Tier 1 Approved   [ ] Tier 2 Approved with redaction only   [ ] Tier 3 Do not use
Next review date (6-12 months):
```

## Practise on a real tool

<div class="reflection" data-id="using-ai-safely-nz-m2-vendor-check" data-min-chars="60">
<div class="reflection-prompt">Pick one AI tool, browser extension, or AI add-on that someone in your workplace already uses or has asked for. Which two of the six vetting checks are still unanswered for that tool today, and what will you check first?</div>
<div class="reflection-answer">

**Model response:** For an illustrative AI meeting note-taker requested by our sales team, two checks are still unanswered today: (1) whether the paid starter tier excludes transcripts from model training and names its underlying AI sub-processors, and (2) whether an admin can enforce MFA and delete all past recordings when a staff member leaves. Before approving it, I will read the vendor's commercial privacy page and sub-processor list, verify deletion timelines, and check whether our team can announce recording clearly under Privacy Act Principles 3 and 4.

</div>
</div>

## Key takeaways

- Vet every new AI tool against six areas before work data enters it: training defaults, retention and deletion, location and sub-processors, independent security assurance, admin and access controls, and contract terms.
- Check official vendor trust portals directly for the exact plan tier you are buying, because consumer and commercial rules differ sharply.
- Under Privacy Act 2020 section 11, IPP 11 and IPP 12, confirm whether an overseas vendor acts strictly as your processor or uses data for its own purposes, and complete a Privacy Impact Assessment when meaningful personal information is involved.
- Treat small AI wrappers with no clear privacy terms, sub-processor list, or deletion rules as off-limits for business data.

## Official sources

- [OpenAI: Enterprise privacy at OpenAI](https://openai.com/enterprise-privacy/)
- [OpenAI Trust Portal](https://trust.openai.com/)
- [Anthropic: Is my data used for model training (Commercial)](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)
- [Anthropic: How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
- [Anthropic Trust Center](https://trust.anthropic.com/)
- [Microsoft Learn: Microsoft Copilot Chat Privacy and Protections](https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections)
- [Microsoft Trust Center](https://www.microsoft.com/en-us/trust-center)
- [Office of the Privacy Commissioner: Artificial Intelligence and the IPPs](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/)
- [Office of the Privacy Commissioner: Disclosing personal information outside New Zealand](https://www.privacy.org.nz/responsibilities/disclosing-personal-information-outside-new-zealand/)
- [Office of the Privacy Commissioner: Privacy Impact Assessments](https://www.privacy.org.nz/responsibilities/privacy-impact-assessments/)
- [Privacy Act 2020, section 11 (Legislation New Zealand)](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23318.html)
- [Privacy Act 2020, section 22 - Information privacy principles / IPP 11 & IPP 12 (Legislation New Zealand)](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23342.html)
- [Privacy Act 2020 (Legislation New Zealand)](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23223.html)

> **Important:** General information only, not legal advice. Check with your privacy officer, IT adviser, or a lawyer if you are unsure.
