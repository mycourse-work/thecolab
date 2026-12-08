# Where pasted data goes and what to leave out

Allow 7 minutes, including the interactive check below.

When someone copies a customer email, a staff spreadsheet, or an invoice into an AI chat box, the text leaves the business's own systems and travels to the AI provider's servers. Knowing what happens on the other side of that text box helps your team get useful drafts without leaking private or commercial information.

![Over-the-shoulder view of an office worker in a navy knit sweater pausing with one hand on their chin and the other over a laptop keyboard, looking at an abstract chat screen beside a brown document folder, coffee mug, and spiral notebook.](./assets/pause-before-paste.png)

## What happens after you press Send

ChatGPT, Claude, and Microsoft Copilot all separate consumer accounts from commercial work plans, and their settings do different jobs:

- **Model training:** On consumer plans, providers may use prompts and outputs to improve models unless you opt out in privacy settings. On commercial plans such as ChatGPT Business or Enterprise, Claude Team or Enterprise, and Microsoft Copilot Chat with enterprise data protection, prompts and responses are excluded from model training by default. Clicking thumbs-up or thumbs-down feedback on a reply can still send that conversation for review or training under some plans, so avoid rating chats that hold real work material unless your policy allows it.
- **Storage and retention:** Turning off training does not mean zero storage. Providers still process the prompt on their servers and may retain logs for safety checks, abuse monitoring, or workplace audit records.
- **Temporary or incognito chats:** Temporary chats in ChatGPT and incognito chats in Claude keep conversations out of your sidebar history and out of model training. Both providers state that temporary or incognito chats can still be retained for up to 30 days for safety purposes (or longer under some organisation retention settings). A temporary chat is useful for tidy practice; it is never permission to enter restricted data.
- **Web search and memory:** If web search or memory features are turned on, fragments of a prompt can be sent to a search engine or saved across future chats.

| Account or feature | Excluded from model training by default? | Still processed and logged by provider? | Enough on its own for personal data? |
|---|---|---|---|
| Personal or free account (default settings) | No (check opt-out settings) | Yes | No |
| Temporary or incognito chat | Yes (while temporary) | Yes (up to 30 days for safety) | No |
| Approved commercial work plan | Yes (check feedback and add-on rules) | Yes (security, audit, and retention rules apply) | Only if workplace policy and Privacy Act checks allow it |

## Four categories to keep out of everyday AI chats

Before pasting work text into any AI tool, check whether it falls into one of these four categories:

1. **Passwords, API keys, and login tokens:** Never paste credentials, recovery codes, bank PINs, or private API keys into any AI chat, including an approved work plan. If you need help fixing a script or integration, replace the secret with a placeholder such as `[API_KEY]`.
2. **Identifiable personal information:** Names, email addresses, phone numbers, home addresses, dates of birth, IRD numbers, driver licence or passport details, photos, health or ACC notes, and HR or disciplinary records. Under the Privacy Act 2020, personal information is any information about an identifiable individual, even if their name is missing (for example, "our only apprentice in Greymouth who broke their wrist last Tuesday" still identifies one person).
3. **Client confidential and commercial secrets:** Signed contracts under NDA, unpublished pricing sheets, tender bids, supplier margins, unreleased designs, and legal advice. Sharing client documents with an unapproved tool can breach your client contract even when no personal details appear in the file.
4. **Payroll, banking, and tax records:** Bank account numbers, GST filings, wage summaries, and customer payment details.

> **Danger:** Never paste passwords, API keys, or login tokens into any AI tool. Rotate any credential immediately if it is pasted by accident.

## Check before you paste

Use the quick checker below on a real task you do each week, or tap one of the illustrative examples at the top.

:::widget paste-check
title: Should I paste this?
description: Check whether text is safe to paste, needs redacting, or must stay out of AI tools.
:::

## Before and after: strip the details, keep the job

Most office tasks work just as well without real identifiers. Compare these two illustrative examples for a New Zealand trades business.

### Illustrative example: replying to an unhappy customer

**Do not paste (contains personal details, address, and invoice reference):**

```text
Write a calm reply to Alex Example (alex.example@example.nz, 021 000 0199) at 42 Example Road, Hamilton.
The customer is angry about Invoice #4812 ($1,840 incl. GST) because our plumber arrived two hours late
on 3 November and left mud on the hallway carpet. Offer a $150 credit and carpet cleaning.
```

**Safe to paste (identifiers removed, facts kept):**

```text
Draft a short, polite reply in plain New Zealand English to a residential customer.
Facts:
- Our technician arrived two hours later than booked and tracked mud into the hallway.
- The customer has queried their invoice.
- We want to apologise clearly, offer a $150 credit off the invoice, and pay for a professional carpet clean.
Keep the tone calm and practical. Leave placeholders for [Customer Name] and [Invoice Number].
```

The second prompt produces the exact email structure you need. You paste the finished draft into your email app, fill in the real name and invoice number yourself, check every line, and send.

## Key takeaways

- Turning off model training or opening a temporary chat does not stop a prompt from leaving your device or being retained for safety logs.
- Passwords, API keys, and login tokens stay out of every AI chat, even on paid work workspaces.
- Remove names, IRD numbers, addresses, and unique identifying clues before you paste, then add real details back in your own app after reviewing the draft.

## Official sources

- [OpenAI Data Controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq)
- [OpenAI Temporary Chat in ChatGPT](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt)
- [Anthropic: Is my data used for model training (Consumer)](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)
- [Anthropic: Is my data used for model training (Commercial)](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)
- [Anthropic: Use incognito chats](https://support.claude.com/en/articles/12260368-use-incognito-chats)
- [Microsoft Copilot Chat privacy and protections](https://learn.microsoft.com/en-us/copilot/privacy-and-protections)
- [Personal Microsoft Copilot privacy controls](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls)

> **Important:** General information only, not legal advice. Check with your privacy officer, a lawyer, or the Office of the Privacy Commissioner if you are unsure.
