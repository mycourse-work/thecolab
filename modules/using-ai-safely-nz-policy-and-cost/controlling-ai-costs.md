# Control AI seats, usage caps, and API spend

Allow 7 minutes.

Uncontrolled AI bills rarely come from one big invoice. They creep in from three directions: paying for duplicate or idle per-seat subscriptions, leaving pay-as-you-go add-ons or API keys uncapped, and staff expensing separate personal AI tools on company cards. Setting up clean billing rules takes under an hour and prevents nasty surprises on the monthly statement.

![Over-the-shoulder view of a business manager in a dark blazer seated at a timber desk, looking at a silver laptop displaying an abstract budget dashboard with blue progress bars and muted amber blocks. A stoneware coffee mug, reading glasses, and a ruled notepad with a pen rest on the desk beside sunlit office windows overlooking Auckland harbour and the Sky Tower.](./assets/ai-cost-review-nz.png)

## Understand the three ways AI tools charge

ChatGPT, Claude, and Microsoft Copilot each mix fixed seats with usage-based charges in slightly different ways. Before approving a plan, check which billing model you are signing up for:

| Billing model | How it works across major providers | Main cost risk for an SME | Control to put in place |
|---|---|---|---|
| Per-seat subscriptions | Flat monthly or annual fee per named user (for example ChatGPT Business Standard or Premium seats, Claude Team standard or higher-capacity seats, or Microsoft 365 Copilot licences). | Paying for unused seats, buying heavy-user tiers for occasional users, or forgetting to remove leavers. | Start with standard seats for regular users, check active usage quarterly, and tie seat removal to offboarding. |
| Workspace credits and pay-as-you-go | Extra usage billed beyond included seat limits, such as shared workspace credits in ChatGPT Business or pay-as-you-go Copilot Chat agents billed through an Azure subscription. | Heavy agent workflows or multi-step prompts burning through credits faster than expected, especially when auto-reload is on. | Set monthly credit caps, review Azure Cost Management budgets, and require approval before enabling pay-as-you-go agents. |
| Developer API billing | Usage-based billing charged per token processed (OpenAI API platform or Anthropic Console), billed separately from chat seat subscriptions. | A buggy automation loop, shared API key, or runaway script racking up high spend overnight. | Use prepaid credits with auto-reload reviewed carefully, isolate keys into separate projects or workspaces, and set hard monthly spend limits. |

## Separate chat seats from API billing

One common mix-up in small businesses is assuming that a team chat subscription covers API integrations, or that turning off a chat seat stops an API key. Both OpenAI and Anthropic bill their API platforms separately from ChatGPT Business and Claude Team subscriptions, and Microsoft bills pay-as-you-go Copilot consumption through a linked Azure subscription rather than your standard Microsoft 365 seat invoice.

Keep these controls on every API or pay-as-you-go account:

1. **Enforce hard monthly spend caps:** In the OpenAI API platform, configure organisation and project spend limits and turn on [hard limits](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform) so requests stop with a quota error instead of billing indefinitely. In the Anthropic Console, create a dedicated custom workspace for each integration or team project and assign a workspace monthly spend cap rather than leaving keys inside the default workspace.
2. **Watch auto-reload settings:** Prepaid API billing stops when credits run out only if automatic recharge is off or capped. If you enable auto-reload for a live customer workflow, pair it with a strict monthly hard ceiling so a stuck loop cannot trigger repeated top-ups.
3. **Set early budget alerts:** Soft email alerts (such as 50% and 80% of monthly budget in Azure Cost Management or your API console) warn you days before a hard cap interrupts live work. Remember that usage dashboards and hard-cap enforcement can lag slightly behind real-time traffic, so set your cap slightly below your true maximum budget.
4. **Keep one key per integration:** Give each automation or script its own API key inside a scoped project or workspace. If costs spike, you can see which tool caused it and revoke that single key without breaking everything else.

> **Warning:** A soft budget alert only sends an email; it does not stop charges on its own. Always pair budget alerts with a hard spend limit or capped prepaid balance on API and pay-as-you-go accounts.

## Spot and consolidate shadow subscriptions

Shadow AI is not just a privacy problem; it is a quiet budget leak. When a business has not provided an approved work tool, staff often pay for individual consumer plans on personal cards and submit expense claims, or put separate monthly charges onto different company credit cards.

Run a quick 20-minute subscription audit across your accounting software and card statements:

```mermaid
flowchart LR
    A[Export 3 months of card and expense lines] --> B[Flag AI vendors and add-on apps]
    B --> C{Needed for work?}
    C -->|No or duplicate| D[Cancel and remove auto-renew]
    C -->|Yes| E[Move onto one central workspace]
    E --> F[Log owner, seat count, and monthly cap]
```

### Illustrative example: consolidating scattered AI spend

Imagine an illustrative 12-person New Zealand consultancy that checks three months of credit card and expense claims. They discover:

- Four staff expensing individual consumer AI subscriptions separately, each storing work prompts under personal logins.
- Two annual seats still renewing for contractors who finished six months earlier.
- Three overlapping note-taking and writing apps doing jobs already covered by their main work platform.
- One developer API key running an internal script with auto-reload turned on and no monthly ceiling.

By cancelling the duplicate tools, removing the two lapsed seats, moving the active staff onto one central commercial workspace with standard seats, and putting a capped project budget on the API key, the business cuts wasted spend and gains proper commercial privacy controls at the same time.

## Match plans to real work habits

You rarely need to buy the highest-tier seat for every person on day one:

- **Light or occasional users:** May only need included work chat features (such as Microsoft Copilot Chat included with eligible Microsoft 365 plans) or a standard business seat once they have a clear weekly use case.
- **Daily office and admin users:** Standard commercial seats usually cover everyday drafting, summarising, and document work.
- **Heavy technical or specialist users:** Upgrade only the few people who consistently hit standard usage limits, and review those upgrades at your next quarterly check.

Keep a simple one-sheet AI register (a basic spreadsheet is plenty) listing each approved tool, the billing owner, seat count, billing cycle, and monthly API or credit cap.

## Key takeaways

- AI costs split into three buckets: flat per-seat subscriptions, pay-as-you-go credits or add-ons, and separate developer API billing.
- Always pair budget alerts with hard monthly spend caps and dedicated project or workspace limits on API accounts, and check auto-reload settings carefully.
- Audit card statements and expense claims to replace scattered personal subscriptions with one central commercial workspace matched to actual usage.

## Official sources

- [OpenAI: Managing billing for ChatGPT and the API platform](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform)
- [OpenAI: Managing billing and seats in ChatGPT Business](https://help.openai.com/en/articles/8792536-managing-billing-and-seats-in-chatgpt-business)
- [OpenAI: Managing credits and spend controls in ChatGPT Business](https://help.openai.com/en/articles/20001155-managing-credits-and-spend-controls-in-chatgpt-business)
- [OpenAI: Setting up and managing prepaid API billing](https://help.openai.com/en/articles/8264644-setting-up-and-managing-prepaid-api-billing)
- [OpenAI: Managing projects in the API platform](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform)
- [Anthropic: What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)
- [Anthropic: Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)
- [Anthropic: How do I pay for my Claude API usage?](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage)
- [Anthropic Docs: Workspaces and spend limits](https://platform.claude.com/docs/en/manage-claude/workspaces)
- [Microsoft Learn: What you need to use Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options)
- [Microsoft Learn: Microsoft Copilot Pay-as-You-Go overview](https://learn.microsoft.com/en-us/copilot/plan/pay-as-you-go-overview)
- [Microsoft Learn: Create and manage budgets in Azure Cost Management](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets)

> **Important:** General information only, not financial or legal advice. Check current vendor terms and pricing directly with each provider or your accountant before changing plans.
