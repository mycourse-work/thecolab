# What to do if someone pastes sensitive data

Allow 7 minutes.

Mistakes happen in busy offices. Someone copies a full spreadsheet tab instead of one column, attaches the wrong PDF, or pastes a client email into a personal AI account before realising their mistake. What your team does in the first hour affects whether a slip stays minor or turns into a notifiable breach.

> **Important:** General information only, not legal advice. Check with your privacy officer, a lawyer, or the Office of the Privacy Commissioner if you are unsure.

![Two colleagues sitting side by side at a wooden office table in front of a bright harbour-view window, looking down as one points to a printed checklist beside a closed black notebook, a pen, and an open laptop.](./assets/breach-team-response.png)

## Speak up early, do not hide it

If staff worry they will be blamed for an accidental paste, they will delete the tab quietly and hope nobody notices. That prevents your business from rotating leaked credentials, checking vendor retention settings, or meeting statutory breach-notification duties on time. Make it clear across your team that reporting an accidental paste straight away is the right call.

## Four core breach response steps

The Office of the Privacy Commissioner's [Breach Management guidance](https://www.privacy.org.nz/responsibilities/poupou-matatapu-doing-privacy-well/breach-management/) sets out key breach response steps including **Contain, Assess, Notify, and Reflect** (alongside Prevention and Reporting):

### 1. Contain

Stop further exposure straight away:

- Stop using the chat thread and do not click thumbs-up or thumbs-down feedback on it.
- Record what was pasted, which AI tool and account were used (personal vs commercial), the date and time, and whether any file was attached. Do not copy the sensitive data into Slack or open email channels when escalating.
- Delete the conversation from chat history and check whether saved memory stored any facts from it. Remember that deleting a chat does not always erase provider safety logs immediately, so keep a record of the deletion.
- If a password, API key, or login token was pasted, **revoke and rotate it immediately** and check account access logs.
- Escalate internally to your privacy officer, manager, or IT support.

### 2. Assess

Work out whether the incident is a **privacy breach** (unauthorised or accidental access to, or disclosure, alteration, loss, or destruction of personal information) and whether it is a **notifiable privacy breach** under the Privacy Act 2020.

A breach is notifiable when it is reasonable to believe it has caused, or is likely to cause, **serious harm** to an affected individual. Under section 113 of the Privacy Act 2020 (summarised in OPC's [Breach Management guidance](https://www.privacy.org.nz/responsibilities/poupou-matatapu-doing-privacy-well/breach-management/)), you must consider factors including:

- Any action your business took to reduce the risk of harm (for example, deleting the thread quickly, confirming training was off, or rotating a credential).
- Whether the personal information is sensitive (such as health details, IRD numbers, financial records, or disciplinary notes).
- The nature of the harm that could result (for example, identity theft, financial loss, humiliation, or safety risk).
- Who obtained or could obtain the information (for example, a commercial AI workspace bound by zero-training terms and enterprise access controls versus a public shared link or a consumer model training pipeline).
- Whether the information was protected by a security measure.

You can use OPC's [NotifyUs tool](https://www.privacy.org.nz/responsibilities/privacy-breaches/notify-us/) to step through a self-assessment before deciding whether to submit a formal notification.

### 3. Notify

If the breach has caused or is likely to cause serious harm:

- **Notify the Privacy Commissioner (section 114):** You must notify OPC as soon as practicable after becoming aware that a notifiable privacy breach has occurred. OPC's operational expectation is notification **within 72 hours** as a guide to prompt reporting, even if your internal investigation is still underway. Submit via [NotifyUs](https://www.privacy.org.nz/responsibilities/privacy-breaches/notify-us/) without pasting the leaked personal records into the form.
- **Notify affected individuals (section 115):** You must also notify affected people as soon as practicable (unless a statutory exception applies), explaining what happened, what steps you have taken, what they can do to protect themselves, confirmation that OPC has been notified, and who to contact in your business.
- **Know the penalty for staying silent (section 118):** Failing to notify the Privacy Commissioner of a notifiable privacy breach without a reasonable excuse is an offence under section 118 of the Privacy Act 2020, liable on conviction to a fine of up to $10,000.

> **Warning:** Even when a paste incident does not reach the serious-harm threshold for NotifyUs, check whether a client contract, NDA, or cyber-insurance policy still requires you to notify a client or insurer.

### 4. Reflect

Once the incident is closed, record it in an internal incident log (OPC recommends logging both actual breaches and near misses) and fix the root cause:

- Did the person lack an approved commercial AI account?
- Was a shared template or checklist missing?
- Should browser settings, account permissions, or onboarding training be updated?

## Illustrative walk-through: accidental spreadsheet upload

Consider an illustrative example at a 12-person Wellington consultancy:

1. **Incident:** A coordinator uploads a CSV of 40 workshop attendees (names, personal emails, dietary and health notes) into a personal free AI chat to group attendance by region, then realises training is switched on.
2. **Contain:** They stop immediately, tell their manager within ten minutes, delete the chat and check saved memory, turn off model improvement on that personal account, and stop using personal accounts for work files.
3. **Assess:** The manager logs what fields were uploaded, checks the provider's data-retention and training rules, and runs the OPC NotifyUs self-assessment against section 113 factors (noting the sensitivity of the health notes and the fact that consumer training was enabled).
4. **Notify:** Because sensitive health notes were exposed to a consumer account with training enabled and cannot be confirmed erased from provider systems, the business consults its privacy adviser and uses NotifyUs to assess and, if assessed as likely to cause serious harm, notify OPC within the 72-hour guide and inform affected attendees.
5. **Reflect:** The business rolls out an approved commercial workspace, shares the "Should I paste this?" check at Monday stand-up, and adds a rule to strip personal columns before exporting CSVs for analysis.

## Check your own escalation path

<div class="reflection" data-id="using-ai-safely-nz-m1-escalation-check" data-min-chars="40">
<div class="reflection-prompt">Who in your business should you contact within 15 minutes if someone pastes customer data or a password into an AI tool by mistake? Write down the role (not a real person's private contact details) and the first two actions you would take.</div>
<div class="reflection-answer">

**Model response:** I would contact our Privacy Officer or Operations Manager (and IT support if a credential was pasted). My first two actions would be: (1) stop using the chat, record what tool, account, and data type were involved, and delete the chat/memory entry; (2) immediately revoke and replace any pasted password or API key, then start the Contain-Assess-Notify-Reflect checklist.

</div>
</div>

## Key takeaways

- Report accidental pastes quickly so your team can contain the damage and rotate any leaked credentials straight away.
- Follow OPC's breach response steps: **Contain, Assess, Notify, Reflect**.
- Under the Privacy Act 2020, breaches likely to cause serious harm must be notified to OPC (s 114, with a 72-hour operational guide via NotifyUs) and affected individuals (s 115) as soon as practicable. Failing to notify OPC without reasonable excuse carries a fine of up to $10,000 (s 118).
- Log near misses and fix the workflow gap so the same slip does not happen twice.

## Official sources

- [OPC: Sorting out privacy breaches](https://www.privacy.org.nz/responsibilities/privacy-breaches/)
- [OPC: NotifyUs of a serious privacy breach](https://www.privacy.org.nz/responsibilities/privacy-breaches/notify-us/)
- [OPC: Breach Management (Poupou Matatapu)](https://www.privacy.org.nz/responsibilities/poupou-matatapu-doing-privacy-well/breach-management/)
- [Privacy Act 2020 (New Zealand Legislation)](https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23223.html)
