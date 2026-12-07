# AI agents, connectors, and least-privilege permissions

Allow 8 minutes.

ChatGPT, Claude, and Microsoft Copilot have all moved beyond plain text chat. Through connected apps, workspace integrations, agent modes, and browser or computer-use tools, an AI assistant can search your files, read your calendar, browse live websites, click buttons, and draft or trigger actions in external apps. Those capabilities save real admin time when configured well, and create serious exposure when granted broad, unchecked access.

![Over-the-shoulder view of two colleagues at a wooden office desk looking at an open laptop displaying abstract chart panels and three toggle switches (two green and one grey), with one colleague gesturing toward the switches beside tortoiseshell glasses and a closed black notebook with a silver pen.](./assets/agent-permissions-review.png)

## From chat box to agent: what changes

A plain chat window only sees what you paste into it, and its output stops at text on your screen. An AI agent or connected assistant crosses two new boundaries:

- **Wider read reach:** Connectors can pull files from cloud drives, chat channels, email threads, SharePoint libraries, or customer databases automatically.
- **Ability to act:** Browser tools, computer-use tools, and write-enabled connectors can fill out web forms, modify files, create calendar invites, post messages, or send emails.

In the OWASP Top 10 for LLM Applications, granting too many tools, permissions, or unattended actions is tracked as **Excessive Agency** (`LLM06:2025`). OWASP splits that problem into three clear causes:

1. **Excessive functionality:** Giving an agent a connector that includes edit or delete tools when it only needs to read files.
2. **Excessive permissions:** Connecting an agent under a full-access admin or owner account so it inherits access to payroll, HR records, and every client folder.
3. **Excessive autonomy:** Letting an agent send messages, change bookings, or submit forms without a person reviewing and approving the action first.

## Why permission debt catches small businesses out

Microsoft's privacy documentation for Microsoft Copilot highlights an everyday trap that applies across every cloud suite, not only Microsoft 365: an AI assistant inherits the permissions of the signed-in user. If your business has old "everyone in the company" folders, overshared Google Drive or SharePoint links, or staff using a shared admin login, a connected AI tool can find and surface sensitive documents in seconds.

When you combine overshared folders with indirect prompt injection from the previous lesson, the risk multiplies. Security researcher Simon Willison calls this combination the ["lethal trifecta"](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/): **private data access + untrusted external input + ability to communicate externally**. Remove or gate at least one of those three, and the blast radius shrinks sharply.

| Setup choice | Higher-risk setup | Safer least-privilege setup |
|---|---|---|
| **Account connected** | Business owner's full admin account with access to finance, HR, and all client folders | Scoped work account with access only to the folders needed for that workflow |
| **Connector permissions** | Read, write, send, and delete enabled by default | Read-only first; write or send enabled only when justified and approved |
| **External actions** | Agent sends emails, updates CRM records, or submits web forms automatically | Agent creates a draft or queues a proposed change; a person reviews and clicks send |
| **Browser and computer use** | Agent runs inside your main signed-in browser with saved banking and admin logins | Separate clean profile or isolated workspace with no saved passwords or admin sessions |

> **Danger:** Never let an AI browser tool or computer-use agent run inside a browser profile that stays logged in to online banking, IRD myIR, payroll software, or company admin consoles.

## Practical controls across ChatGPT, Claude, and Microsoft Copilot

The exact menu names evolve over time, yet the same four control checks apply whichever platform your team uses:

- **Review permissions before clicking Connect:** OpenAI's Connected Apps guide instructs users to review the requested services and permissions during setup and connect only the account that needs access. Do the same in Claude integrations and Microsoft Copilot connectors.
- **Audit existing folder permissions first:** Before switching on workspace search or file connectors, check who can view HR, payroll, legal, and client folders. Under New Zealand's Privacy Act 2020, **Information Privacy Principle 5 (IPP 5)** requires reasonable security safeguards against unauthorised access or disclosure. Tightening shared folder permissions protects your business whether AI is turned on or not.
- **Keep human confirmation on for write actions:** OpenAI and Anthropic both recommend explicit user confirmation before agents execute consequential actions across external services or websites. Do not switch off confirmation prompts just to save two clicks.
- **Use stricter isolation for sensitive tasks:** Turn off unused connectors, disable live web access when working with confidential files, and review connected apps quarterly (and immediately whenever a staff member leaves or changes role).

### Illustrative example: scoping a quote-prep assistant

A small Wellington signage business wants an AI assistant to help prepare standard quotes faster.

- **Over-permissioned setup:** The director connects their own full email, accounting, and cloud drive accounts with send permission turned on so the agent can read enquiries and email quotes straight back to prospects. If an incoming enquiry contains a prompt injection or the AI misreads a dimension, the wrong quote goes straight out or unrelated financial folders are exposed.
- **Least-privilege setup:** The business places its standard price list and past approved templates into one dedicated read-only folder. The assistant reads that folder and drafts a reply text for the sales coordinator. The coordinator checks every measurement, total, and GST line, then pastes the final wording into the company's email app and sends it.

The team still saves drafting time, while zero confidential HR or accounting files are connected and zero unreviewed emails reach customers.

<div class="reflection" data-id="using-ai-safely-nz-m3-agent-audit" data-min-chars="50">
<div class="reflection-prompt">Think of one tool or folder you might connect to an AI assistant at work (such as email, shared drives, calendar, or a CRM). What is the smallest read-only scope you would start with, and which actions would still require a human click?</div>
<div class="reflection-answer">

**Model response:** Start by connecting only one non-sensitive folder (such as approved product guides or public FAQ templates) with read-only access, using a standard staff account rather than an owner or admin login. Keep email sending, file deletion, CRM updates, and financial approvals strictly human-controlled so the AI only produces drafts for review.

</div>
</div>

## Key takeaways

- Connected apps, agents, and browser tools extend AI from reading pasted text to accessing workplace folders and taking real actions.
- Apply least privilege: fix overshared folders first, connect only what the task needs, start read-only, and never run browser agents in profiles logged into banking, payroll, or admin portals.
- Keep human confirmation enabled before any agent sends an email, edits a record, deletes a file, or submits an external form.

## Official sources

- [OWASP Top 10 for LLM Applications: LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
- [OpenAI Help Center: Connected apps in ChatGPT](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt)
- [OpenAI: Introducing ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/)
- [Anthropic: Computer use tool (safety precautions)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- [Microsoft Learn: Data, Privacy, and Security for Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy)
- [Office of the Privacy Commissioner: Principle 5 (Storage and security)](https://www.privacy.org.nz/privacy-principles/5/)
- [Simon Willison: The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)

> **Important:** General information only, not legal advice. Check with your privacy officer, a lawyer, or the relevant New Zealand regulator if you are unsure.
