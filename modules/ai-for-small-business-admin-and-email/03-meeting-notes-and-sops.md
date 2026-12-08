# Meeting notes, actions, and simple SOPs

Allow 8 minutes, including practice. All meetings, team roles, and workplace procedures in this lesson are illustrative examples.

Small businesses run on half-written notes: a few scribbled lines after a Monday catch-up, a phone memo recorded in the van, or a messy whiteboard photo after a supplier call. Decisions get forgotten because nobody has 20 minutes to type them up properly, and key processes live only in the owner's head.

ChatGPT, Claude, and Microsoft Copilot excel at taking unstructured notes and turning them into two high-value documents: a crisp action list right after a meeting, and a repeatable Standard Operating Procedure (SOP) or checklist your team can follow without asking you twice.

![A wooden-framed corkboard holding three neat columns of blank blue, cream, and ochre sticky notes above a timber bench with a closed silver laptop, packing tape, scissors, a ceramic mug, and stacked cardboard shipping boxes by a window overlooking a harbour and fern](./assets/notes-to-sop-board.png)

## What you will practise

- Tell attendees openly before recording or transcribing a meeting under New Zealand's Privacy Act 2020.
- Turn rough meeting notes into a clean table of decisions, actions, owners, and open questions.
- Convert voice memos or rough bullet points into a step-by-step SOP or checklist without letting AI invent steps.

## Before you record or transcribe a meeting in New Zealand

If you record a team meeting, supplier call, or client catch-up to feed a transcript into an AI note-taker or chat tool, stop and be upfront first.

Under Information Privacy Principle 3 of New Zealand's Privacy Act 2020 (explained on the Office of the Privacy Commissioner's [Principle 3 page](https://www.privacy.org.nz/privacy-principles/3/)), when you collect personal information directly from someone, you must take reasonable steps so they know why it is being collected, who will receive it, whether giving it is compulsory or voluntary, and what happens if they do not provide it.

In practice for a small business meeting:

- **Tell everyone before you hit record or switch on a transcription tool.** State plainly that you are recording to draft meeting notes and say who will see the summary or transcript.
- **Offer an opt-out as good practice.** If a client or staff member prefers not to be recorded, take normal written notes instead.
- **Keep private HR, health, or confidential customer issues out of AI tools.** Use the same redaction habit you learned in the previous lessons, and check the Office of the Privacy Commissioner's [AI guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/) and our *Using AI safely at work* course for the full Privacy Act rules.

> **Important:** General information only, not legal advice. If you are unsure about recording a sensitive conversation or using a specific transcription tool, check [privacy.org.nz](https://www.privacy.org.nz/privacy-principles/3/) or ask a lawyer.

## Turning rough meeting notes into clear actions

You do not need a full recording to save time. Five minutes of rough dot points typed during a catch-up is plenty.

### Illustrative messy notes (before)

```text
Mon morning catch-up (garden-care team) - Owner, Ops Lead, Front Desk.
Supplier A bark price went up again, Ops Lead to ask Supplier B for price list by Wed.
Front Desk had 2 enquiries about Saturday work - not adding Saturday crews yet, check winter demand first.
Printer toner low, order 2 black cartridges today (Front Desk).
Website contact form didn't email Owner on Fri - IT contractor to look at it, need to confirm cost first.
```

### Structured prompt (after)

Use this in ChatGPT, Claude, or Microsoft Copilot with role titles instead of real staff names:

```text
Turn these illustrative meeting notes into a clean summary in plain New Zealand English.

Notes:
[Paste the rough notes above]

Output format:
1. Decisions made (only what is explicitly decided in the notes).
2. Action list as a markdown table with columns: Action | Owner | Due | Status / Question to confirm.
3. Open questions not yet decided.

Rules:
- Keep every unconfirmed detail visible; mark missing due dates as "[TBC]".
- Do not invent owners, deadlines, prices, or extra actions that are not in the notes.
```

### Checked output

**Decisions made**
- Saturday work will not be added yet while winter demand is reviewed.

**Action list**

| Action | Owner | Due | Status / Question to confirm |
| --- | --- | --- | --- |
| Request updated price list from Supplier B | Ops Lead | Wednesday | Compare against Supplier A bark price increase |
| Order 2 black printer toner cartridges | Front Desk | Today | Confirm stock level |
| Check why website contact form failed to email Owner | IT contractor | [TBC] | Confirm repair cost before work starts |

**Open questions**
- Should we add Saturday work after winter demand is reviewed?
- What is the IT contractor's cost to fix the contact form?

Notice how the prompt prevented the AI from making up a Friday deadline for the IT contractor or claiming the team decided to switch to Supplier B.

## Turning head-knowledge into a simple SOP or checklist

Many small business owners repeat the same instructions every time a new casual worker starts: how to open the shop, how to pack an online order, or how to log a warranty claim. Dictating the steps onto your phone (using built-in voice-to-text) and asking an AI tool to organise them into a checklist takes five minutes.

```mermaid
flowchart LR
    A[Rough notes or voice memo] --> B[Remove private details]
    B --> C[Structured SOP prompt]
    C --> D[Human review against real process]
    D --> E[Save in shared team folder]
```

### Illustrative SOP prompt

Run this in ChatGPT, Claude, or Microsoft Copilot using an illustrative end-of-day trailer and tool check for the same garden-care business:

```text
Turn these rough notes into a one-page Standard Operating Procedure (SOP) checklist for a new staff member in plain New Zealand English.

Rough notes:
Count all hedge trimmers, blowers, and hand tools back into the locked toolboxes.
Tip green waste at the transfer station and file the weighbridge docket in the cab folder.
Check fuel cans are capped tightly and strapped upright in the trailer cage.
Test trailer brake lights, indicators, and safety chains before unhitching.
Hose mud off mower decks and clear air filters if dusty.
If any tool is damaged or missing, stop and message Ops Lead before locking up.

Format:
- Purpose (1 sentence)
- Step-by-step numbered checklist (short action verbs)
- "Stop and escalate if..." box for exceptions
- Add "[TO CONFIRM]" anywhere a detail seems missing instead of guessing.
```

When the draft comes back, walk through it physically at the trailer and yard or ask a crew member to test it once. AI is good at clean numbering and plain verbs, while only your team knows which shed key locks the fuel cage or where the weighbridge dockets are filed.

## Using ChatGPT, Claude, or Microsoft Copilot for notes and SOPs

- **ChatGPT** and **Claude** can convert typed notes, cleaned transcripts, or a photo of an anonymised whiteboard into tables and checklists in one prompt.
- **Microsoft Copilot** can summarise Teams meetings (once attendees know transcription is on) or format SOP drafts in Word depending on your Microsoft 365 plan (see [Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview), as at December 2026), and it also works in the browser with the same prompts above.

Keep your finished SOPs in your own shared folder (such as SharePoint, Google Drive, or a printed folder in the yard office) with a "Last reviewed" date at the top so the team always works from one current version.

## Key takeaways

- Under Privacy Act 2020 Principle 3, tell attendees before recording or transcribing a meeting so they know why it is collected and who will receive it; offer an opt-out as good practice.
- Ask AI to separate confirmed decisions, assigned actions, and open `[TBC]` questions so guesses never slip into your meeting follow-up.
- Turn rough voice memos into one-page SOP checklists, then test every step in the real workplace before handing it to staff.
