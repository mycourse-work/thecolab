# Storyboard: Why cyber security is everyone's problem (cyber-safe-society-nz, lesson 1)

16:9, 1920x1080, 30 fps. Narration in vo/script.json; timings in scenes/timing.js (generated). Every card enters on its words: use `at(scene, 'phrase')` from lib/soc.js, never hand-typed seconds. Content stays inside y 60..790. Body text >= 36 px, card titles >= 44 px, one line of <= 12 words per card. Source + date line on every fact scene via `source()` (26 px). On-screen text below is final: use it word for word; add no fact, number or name.

Visual system: TheColab cream (C.bg), ink, one accent blue (C.accent). Alert/compromise colour = STATUS.stop.solid (#B91C1C) used sparingly, only for "compromised / scam". Safe/action colour = STATUS.safe.solid. Flat shapes drawn in code (no clip-art icons standing in for ideas). One focal point per scene; something carries through and transforms rather than restarting.

Chapters (header eyebrow + pills): 1 Why it matters (s01-s03), 2 Shared systems (s04-s05), 3 Borrowed devices (s06-s07), 4 Reporting helps (s08-s10), 5 This week (s11-s12).

## s01 Hook (chapter 1)
Full-bleed photo assets/img/home-router-evening.jpg (couple on couch, white router on sideboard, right side). Slow push 1.00->1.05. Dark gradient on the left 45% for text.
- On "router": a soft accent ring pulses around the router (approx at 80% x, 70% y of the image: locate it in the frame).
- On "attack someone else": a thin red line (#B91C1C) draws from the router out of the right edge of frame, with a small label "to someone else" near the edge (36 px white on dark pill).
- Left text (white on dark): headline "Your router could be used against someone else" (Playfair 72 px, 2-3 lines) enters at "Your".
- On "This is Protect our communities": text block swaps (headline fades) to course title card on the left: eyebrow "PROTECT OUR COMMUNITIES", title "Why cyber security is everyone's problem" (Playfair 76 px), "Lesson 1 · The Colab" (36 px). Logo bottom-left of the dark panel.
- No source line (no figure). No header pills on s01.

## s02 Reports (chapter 1)
Header title: "What New Zealand reported in a year".
Focal: big count-up number "4,673" (Playfair 200 px, lining numerals) with label "reports to the NCSC, year to 30 June 2026" (40 px) starting at "received" and finishing by "reports".
Then on "individuals": a horizontal stacked bar (full width 1680, height 90) fills: segment 1 "Individuals 3,627" (accent, ~78%), segment 2 "Organisations 671" (ink2), segment 3 "Not specified 375" (lineStrong). Labels under each segment, 36 px. Individuals label emphasised.
Source: "Source: NCSC Cyber Threat Report 2026 · checked 11 Dec 2026"

## s03 National significance (chapter 1)
Header title: "The serious end is growing".
The stacked bar from s02 shrinks up to a thin strip at the top (carry-over), then two vertical bars rise: "2024/25: 331" and "2025/26: 369" (accent), with values 72 px, on "369" / "up from 331". Caption under bars: "Incidents of potential national significance" (40 px).
On "illustrative": a calm note card (STATUS.info) "NCSC: figures are illustrative, not complete" (40 px).
Source: "Source: NCSC Cyber Threat Report 2026 · checked 11 Dec 2026"

## s04 Shared supplier (chapter 2)
Header title: "One supplier, many organisations".
Centre node: rounded rect "Shared supplier" (accent fill, white 44 px). Around it, 6 organisation nodes appear on "outside platforms, suppliers and services" (staggered 0.2 s): "Council", "School", "Medical centre", "Pharmacy", "Sports club", "Small business" (36 px in white cards), each connected by a line to the centre.
On "one failure": the centre node turns red (#B91C1C) with label "Compromised".
On "cascade": red pulses travel along each line outward one after another; each org card gets a red outline as its pulse arrives (do NOT label any org as breached; the outline only).
Bottom card (y ~700): "One failure can cascade into multiple compromises" (40 px).
Source: "Source: NCSC Cyber Threat Report 2026, Judgement 4 · checked 11 Dec 2026"

## s05 26,000 logins (chapter 2)
Header title: "Stolen logins have a long tail".
Focal: a field of small dots (e.g. 26 columns x 10 rows = 260 dots, each = 100 people; key "each dot = 100 people", 30 px... must be >= 30 px) fills from left to right on "contacted 26,000".
Number "26,000" Playfair 160 px + label "New Zealanders warned their logins were stolen by malware" (40 px, wraps to 2 lines) + date chip "December 2025".
On "resold": three small arrows/lines branch out from the dot field to the right labelled "Resold" (36 px), and a line "The risk lingers" (44 px).
Source: "Source: NCSC Cyber Threat Report 2026, Judgement 3 · checked 11 Dec 2026"

## s06 Covert networks (chapter 3)
Header title: "Attackers borrow ordinary devices".
A loose grid/street of 12 small house shapes (simple flat houses, each with a tiny router box). On "compromised home and small office routers": 7 of the routers turn red one by one and thin red lines connect them into a chain (a network).
On "hide where attacks really come from": a dashed line runs from the left edge into the chain, hops through 4 red routers, and exits to the right to a target box "Target" (36 px); a label near the left "Real source hidden" (36 px).
Chip top: "NCSC alert · 24 April 2026" (30 px).
Labels: "Mainly home and small office routers" (40 px) on "routers".
Source: "Source: NCSC alert, 24 April 2026 · checked 11 Dec 2026"

## s07 Fix your router (chapter 3)
Header title: "Your router is part of the picture".
Left: a large drawn white router (rounded box, 3 status lights, antenna-free), ~560 px wide, with a soft shadow. On "without you noticing": a faint red line leaves it to the right edge and then fades (your device used for someone else), plus a small quote card "Own Your Online: your devices could join an attack on someone else" (36 px, 2 lines).
Right: checklist of 3 items, each with a tick that draws on its words:
1. "Change the default login" (on "change your router's default login")
2. "Keep it updated" (on "keep it updated")
3. "No updates? Ask your provider" (on "ask your provider")
Ticks use STATUS.safe.solid. When item 1 ticks, the red line disappears.
Source: "Source: Own Your Online, Secure your home network · checked 11 Dec 2026"

## s08 Scam call (chapter 4)
Header title: "Scams borrow trust too".
Left 50%: photo card assets/img/scam-call-kitchen.jpg (older man at kitchen table looking at his phone), slow push.
Right: a drawn phone call screen card (dark): "Incoming call" (30 px), caller "Says: NCSC" (48 px). Enters on "scam calls".
On "pretending": a red stamp-like pill "Scam" appears on the call card (no ban icon).
On "does not generally make unsolicited calls": card below "The NCSC does not generally make unsolicited calls" (38 px).
On "Hang up": two action pills "Hang up" and "Report it" (STATUS.safe solid) on "report it".
Chip: "NCSC alert · 29 July 2026".
Source: "Source: NCSC alert, 29 July 2026 · checked 11 Dec 2026"

## s09 Phishing pipeline (chapter 4)
Header title: "What happens to a phishing report".
Top: a single half-filled bar or 2 equal halves "Almost half of reports are about phishing" (40 px) on "Almost half".
Then a left-to-right pipeline of 4 rounded steps connected by arrows, each lighting up on its words:
"Reported" (on "reported link") -> "Confirmed phishing" (on "confirmed") -> "Blocked by subscribed providers" (on "block") -> "Takedown requested" (on "take it down").
A small envelope/link token travels along the pipeline as each step lights.
Source: "Source: NCSC, Report an incident page · checked 11 Dec 2026"

## s10 One report protects many (chapter 4)
Header title: "One report protects the next person".
Centre: one accent dot "Your report"; on "protects the next person" concentric ripples expand and 20-30 small person dots around it turn from grey to safe-green as the ripple passes.
On "alerts and advice": two chips appear beside the ripple: "NCSC alerts" and "Advice for everyone" (36 px).
Source: "Source: NCSC Cyber Threat Report 2026 · checked 11 Dec 2026"

## s11 Do this week (chapter 5)
Header title: "This week, do three things".
Three numbered cards stacked vertically (each full-width 1680 x 150, number in accent circle 64 px), entering on their words:
1. "Check your router: change the default login, keep it updated" (on "Check your router")
2. "Turn on two-factor authentication for your email" (on "Turn on")
3. "Report scams at ncsc.govt.nz/report" (on "And report")
Keep all within y <= 790. Hold the finished state.

## s12 Close (chapter 5)
Cream end card, centred: The Colab logo (logoCentre) top, "General information only, not professional security advice." (40 px), then "Next: The services we all rely on" (Playfair 64 px) on "Next". Small line "Based on publicly available guidance from the NCSC and Own Your Online" (30 px). No pills needed beyond header pills (header with no title is fine).
