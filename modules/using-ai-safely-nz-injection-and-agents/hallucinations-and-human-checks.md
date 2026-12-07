# Hallucinations and human-in-the-loop checks

Allow 7 minutes.

Even with clean prompts and locked-down connectors, AI tools make things up. In the OWASP Top 10 for LLM Applications (`LLM09:2025 Misinformation`), OWASP lists **hallucination** as a main cause of misinformation: the model fills gaps using statistical language patterns and presents an invented answer in the same calm, confident tone as a real fact. When a busy staff member sends that output straight to a client, regulator, or bank, the business owns the mistake.

![A small business owner in a navy button-up shirt with rolled sleeves using a black pen to tick abstract checkboxes on a wooden clipboard at a timber desk beside an open silver laptop showing abstract geometric blocks, a desktop calculator, and a white coffee mug.](./assets/human-review-checklist.png)

## Why hallucinations happen in business-critical work

Language models predict plausible next words; they do not maintain a verified database of your company's current prices, New Zealand statutes, or a customer's history. Hallucinations show up most often in five high-risk workplace tasks:

1. **New Zealand law, tax, and employment rules:** Models frequently blend New Zealand rules with Australian, UK, or US law, cite outdated thresholds, or invent section numbers that do not exist.
2. **Quotes, GST, and spreadsheet figures:** An AI assistant can drop a line item, misapply 15% GST (confusing GST-inclusive and GST-exclusive totals), or invent a figure when a pasted table wraps poorly.
3. **Citations, case studies, and standards:** Asked for proof or a reference link, a model may generate a realistic-looking URL, report title, or compliance standard that leads nowhere.
4. **Product and marketing claims:** Left to polish website copy or social posts, an AI often adds flattering claims such as "NZ-made", "organic", "certified", or performance guarantees your business has not substantiated.
5. **Summaries of people or incidents:** When summarising meeting notes, performance discussions, or customer complaints, a model can attribute a comment to the wrong person or overstate a minor issue.

## Your New Zealand legal duties still apply to AI output

"The AI wrote it" is not a legal defence in New Zealand. Two everyday statutes make human checking essential for small and medium businesses:

- **Privacy Act 2020, Information Privacy Principle 8 (Accuracy):** Before you use or disclose personal information, you must take reasonable steps to check that it is accurate, up to date, complete, relevant, and not misleading. In its [AI and the Information Privacy Principles guidance](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf), the Office of the Privacy Commissioner (OPC) advises human review before acting on AI outputs, and treats accuracy (IPP 8) as relevant from input to output.
- **Fair Trading Act 1986, sections 9, 12A, and 13:** Under section 9, no business in trade may engage in conduct that is misleading or deceptive, or likely to mislead or deceive, even if the error was accidental. Under section 12A, you must not make an unsubstantiated representation about goods or services without reasonable grounds at the time you make it. Section 13 prohibits specific false or misleading representations about price, quality, origin, or guarantees. If an AI chatbot or AI-drafted webpage makes a wrong promise to a customer, your business is accountable under the Act.

> **Warning:** Under the Fair Trading Act 1986, you do not need to intend to mislead a customer to breach section 9, and making a claim without evidence at the time can breach section 12A even if it sounds plausible. Check every customer-facing AI draft against real proof before publishing.

## The five-point human-in-the-loop checklist

Human-in-the-loop means a qualified person checks the output before it leaves the business or triggers a decision. The checklist does not need to be slow; match the depth of checking to the stakes of the task.

| Check | What to verify | When it is mandatory |
|---|---|---|
| **1. Numbers and maths** | Recalculate totals, GST, discounts, dates, and quantities in your own calculator or accounting app. | Every quote, invoice, roster, payroll note, or financial summary. |
| **2. Names, people, and facts** | Compare names, roles, and quoted statements against the original email, recording, or file. | Every customer reply, HR note, reference, or meeting summary (IPP 8). |
| **3. Laws, tax, and rules** | Verify any legal, tax, employment, or health-and-safety point directly on `legislation.govt.nz`, `ird.govt.nz`, `privacy.org.nz`, or with a qualified adviser. | Any compliance, HR, contract, or regulatory wording. |
| **4. External claims and links** | Click every URL the AI provides and check that every product or service claim has evidence on file (Fair Trading Act s 12A). | Website pages, ads, proposals, and social posts. |
| **5. Tone and authority** | Confirm the draft does not promise refunds, warranties, deadlines, or approvals you did not authorise. | Any message sent to a customer, supplier, or regulator. |

### Illustrative example: catching a hallucinated website draft

A Christchurch garden-supplies business asks an AI tool to rewrite a product page for a bagged compost blend.

- **Unchecked AI draft:** "100% certified organic New Zealand-made compost, guaranteed to double vegetable yields in 14 days, backed by our lifetime satisfaction guarantee."
- **What the human review catches:** The blend is not formally certified organic, no trial backs a "double yields in 14 days" claim (Fair Trading Act section 12A risk), and the store's actual policy is a standard 30-day return policy, not a lifetime guarantee.
- **Checked final copy:** "Locally blended in Canterbury from screened green waste and bark fines. Suitable for vegetable beds and general garden planting. See our standard returns policy in store or online."

That two-minute review removes three separate Fair Trading Act risks while keeping the copy clear and useful.

## Prompts that make checking easier

You can design prompts so errors stand out faster during review:

- **Ask the AI to flag uncertainty:** Add *"Use only the facts provided below. If a detail is missing, write `[VERIFY]` instead of guessing."*
- **Separate source facts from drafting:** Supply your exact price list, policy text, or dates in the prompt rather than asking the model to recall them from memory.
- **Keep low-stakes and high-stakes paths distinct:** Internal brainstorming can move quickly with a quick skim. Legal terms, HR letters, quotes, tax figures, and public claims always require full source verification before sign-off.

## Key takeaways

- Hallucinations sound just as confident as real facts, especially on New Zealand law, GST maths, citations, and marketing claims.
- Your business remains responsible for accuracy under the Privacy Act 2020 (IPP 8) and the Fair Trading Act 1986 (sections 9, 12A, and 13).
- Require a human-in-the-loop check on numbers, people, legal rules, product claims, and commitments before any business-critical AI output goes out, and prompt AI tools to mark missing facts with `[VERIFY]`.

## Official sources

- [OWASP Top 10 for LLM Applications: LLM09:2025 Misinformation](https://genai.owasp.org/llmrisk/llm092025-misinformation/)
- [Office of the Privacy Commissioner: Principle 8 (Accuracy of personal information)](https://www.privacy.org.nz/privacy-principles/8/)
- [Office of the Privacy Commissioner: Artificial Intelligence and the Information Privacy Principles (PDF)](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf)
- [Commerce Commission New Zealand: Making accurate claims](https://www.comcom.govt.nz/business/dealing-with-typical-situations/making-accurate-claims/)
- [Fair Trading Act 1986, section 9 (legislation.govt.nz)](https://www.legislation.govt.nz/act/public/1986/0121/latest/DLM96903.html)
- [Fair Trading Act 1986, section 12A (legislation.govt.nz)](https://www.legislation.govt.nz/act/public/1986/0121/latest/DLM6156605.html)
- [Fair Trading Act 1986, section 13 (legislation.govt.nz)](https://www.legislation.govt.nz/act/public/1986/0121/latest/DLM96908.html)
- [Inland Revenue (IRD): GST (goods and services tax)](https://www.ird.govt.nz/gst)
- [Digital.govt.nz: Artificial intelligence guidance](https://www.digital.govt.nz/standards-and-guidance/technology-and-architecture/artificial-intelligence/)

> **Important:** General information only, not legal advice. Check with your privacy officer, a lawyer, or the relevant New Zealand regulator if you are unsure.
