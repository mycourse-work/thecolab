# Seasonal staff and rosters

A crew may have a canopy job pencilled in while another is waiting for harvest confirmation. If a weather change moves the work, the roster needs another look. Use AI to lay out the available shifts and expose holes, with the agreements and actual availability beside you.

![Staff gather around a supervisor with a paper roster and phone in a shed beside fruiting kiwifruit vines.](./assets/roster.webp)

## Learning outcomes

- Draft a shift table with skill and availability constraints.
- Keep employment and immigration checks outside AI and identify what needs confirmation before assigning work.

## Recognised Seasonal Employer (RSE) scheme

Immigration New Zealand (INZ) explains that horticulture and viticulture employers can recruit from eligible Pacific countries through the Recognised Seasonal Employer (RSE) scheme. Employers need RSE status and an approved Agreement to Recruit (ATR) before recruiting through the scheme. Work under an RSE Limited Visa is restricted; read the worker's actual visa conditions and the current INZ guidance. INZ has announced staged scheme changes starting in early 2027, so recheck its site before planning recruitment.

If you work with a labour contractor, confirm who is responsible for each check. Do not assume that being on a crew list establishes a right to work on your job.

Ask AI for an admin checklist using this prompt and a public excerpt from the current [INZ employer guidance](https://www.immigration.govt.nz/work/for-employers/getting-accreditation-or-approval-to-hire/employing-workers-through-the-recognised-seasonal-employer-scheme/):

```text
Turn this public guidance into a checklist of questions for the
responsible employer before recruitment and work allocation.
Include employer status, recruitment approval, visa and agreement checks.
Add columns for the source, responsible person, evidence location
and status. Leave status as NOT CHECKED.
Do not decide whether any person qualifies or invent requirements.
[CURRENT GUIDANCE EXCERPT AND LINK]
```

For instance, the row for recruitment approval should ask for the approved Agreement to Recruit, identify the person who will check it and leave the status as NOT CHECKED. It should not say that approval is held. Check the full requirements on INZ and record the outcome privately.

Keep passports, visa copies, contact details, employment agreements, pay records and accommodation information out of general AI chats.

Use INZ for current scheme requirements and seek qualified advice if you are unsure about an individual case.

## Worked prompt: Claude

In this practice exercise, C1, C2 and C3 are temporary labels for staff. The rule about supervision is a constraint supplied for the exercise. There are no real people or staffing records here.

**Before:** "Make a roster for canopy work on Tuesday and Wednesday."

**After:** Enter this in Claude:

```text
Draft a roster for the following canopy inspection shifts.
Tuesday morning and Wednesday morning each need a lead and a helper.
C1: lead, available Tuesday and Wednesday.
C2: helper, available Tuesday; Wednesday not confirmed.
C3: helper, unavailable Tuesday and Wednesday.
The helper must be with the lead throughout the shift.
Show each shift, lead, helper and any gap. Mark unconfirmed cover
as UNCOVERED. Don't move people onto unavailable shifts.
This is a draft; do not make a legal compliance finding.
```

| Shift | Lead | Helper | Status |
| --- | --- | --- | --- |
| Tuesday morning | C1 | C2 | Draft, check before publishing |
| Wednesday morning | C1 | UNCOVERED | C2 has not confirmed; C3 unavailable |

The Wednesday row is useful precisely because it is unfinished. Call to confirm availability or arrange cover. Do not assign an absent worker to fill a cell.

## The manager's check

Read the draft down the page for each person. Check the job, actual start and finish times, agreed hours, breaks, days off and training or supervision requirements. Employment New Zealand's [rostering guidance](https://www.employment.govt.nz/pay-and-hours/hours-and-breaks/rostering) explains the need to meet employment agreement requirements; its [breaks guidance](https://www.employment.govt.nz/pay-and-hours/hours-and-breaks/rest-and-breaks) explains paid rest and unpaid meal entitlements. Use those pages and your agreements to check any changes, including a shift cancellation if the weather turns.

Check work rights and any additional RSE obligations with the responsible employer before assigning work. Discuss changes with the workers and update the published roster yourself. Use your approved staff channel for the final version with names and contact details added locally.

## Try it

C2 becomes unavailable on Tuesday too. Edit the practice prompt and ask for an updated table. Both mornings now lack a helper. If AI fills either slot, compare it with the availability list and correct it.

## Key takeaways

- Use staff codes, job skills and availability, without personal reasons.
- Leave a shift uncovered when no suitable worker is confirmed.
- Current official requirements and verified agreements govern staffing decisions.

## Sources

- [Immigration New Zealand: employing workers through the RSE scheme](https://www.immigration.govt.nz/work/for-employers/getting-accreditation-or-approval-to-hire/employing-workers-through-the-recognised-seasonal-employer-scheme/)
- [Immigration New Zealand: RSE Limited Visa](https://www.immigration.govt.nz/visas/recognised-seasonal-employer-limited-visa/)
- [Employment New Zealand: rostering](https://www.employment.govt.nz/pay-and-hours/hours-and-breaks/rostering)
- [Employment New Zealand: rest and breaks](https://www.employment.govt.nz/pay-and-hours/hours-and-breaks/rest-and-breaks)
