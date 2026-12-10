# Storyboard: The services we rely on (cyber-safe-society-nz, lesson 2)

16:9, 1920x1080, 30 fps. Narration in vo/script.json; timings in scenes/timing.js (generated). Every card enters on its words: use `at(scene, 'phrase')` from lib/soc.js. Content inside y 60..790. Body >= 36 px, card titles >= 44 px, one line of <= 12 words per card. Source + date line on every fact scene via `source()` (26 px). On-screen text below is FINAL: use it word for word; add no fact, number, name or date. NEVER name or depict a real organisation, platform, brand or logo; never label any specific council, school or provider as vulnerable or breached.

Visual system: same as lesson 1 (cream, ink, accent blue). Red (E.STATUS.stop.solid) only for compromised/disrupted; green (E.STATUS.safe.solid) only for actions/ticks. Header chapters for this video: pass `{ chapters: CH2 }` as the 4th argument of header(), where `const CH2 = ['Why it matters', 'Shared suppliers', 'What good looks like', 'Where you come in', 'This week'];`

Chapters: 1 Why it matters (s01-s03), 2 Shared suppliers (s04-s06), 3 What good looks like (s07-s08), 4 Where you come in (s09-s10), 5 This week (s11-s12).

## s01 Hook (chapter 1)
Full-bleed photo assets/img/country-town-main-street.jpg (small NZ town main street, verandah shops left, school field and hills far right), slow push 1.00->1.05. Dark gradient band on the left 40% for text (like lesson 1 s01).
- Four small white label pins appear one by one on the words of the first clip: "Water" (on "water"), "School" (on "school"), "Medical centre" (on "medical centre"), "Pharmacy" (on "pharmacy"). Place them over plausible spots in the photo (pharmacy/medical centre on the shopfronts at left-middle, school over the distant field at right, water near the road/hills). Pins: white rounded label 36 px ink text with a short stem and dot. They stay generic: no names.
- Left text (white on dark), on "Many of these services": eyebrow "PROTECT OUR COMMUNITIES" (34 px, #B5DFF6), title "The services we rely on" (Playfair 80 px, 2 lines), "Lesson 2 · The Colab" (40 px).
- Before that title, at t ~0.3, a short hook line on the left: "One ordinary week" (Playfair 80 px) which gives way to the title.
- No header pills, no source.

## s02 Hardest hit (chapter 1)
Header title: "Three sectors hit hardest".
Subline under title (40 px) on "In the year": "Incidents of potential national significance, year to 30 June 2026".
Three large ranked cards (each ~520 x 300, side by side, top y ~330), entering on their words in the second clip, numbered 1-3 in accent circles:
1. "Public administration" + small line "includes local councils" (36 px) (on "Public administration")
2. "Health and social assistance" (on "Health")
3. "Education and training" (on "education and training")
Source: "Source: NCSC Cyber Threat Report 2026 · checked 11 Dec 2026"

## s03 A third, and doubling (chapter 1)
Header title: "A third, and doubling".
Left: a large donut (radius ~200) for public administration: one third filled in accent, sweeping in on "a third"; centre text "1/3" written as "A third" (Playfair 64 px) and label below "Public administration" (40 px).
Right: two rows, each a small bar that doubles in length (bar grows from length L to 2L, with a "x2" badge, 44 px) on "double": "Health care" and "Education" (44 px labels). Use the label "Attacks doubled" (44 px) above the bars.
Source: "Source: NCSC Cyber Threat Report 2026 · checked 11 Dec 2026"

## s04 Shared supplier: medication platform (chapter 2)
Header title: "A common way in: a shared supplier".
Centre-left: one platform node "Medication management platform" (accent card, white text 40 px, 2 lines). Chip above "February 2026".
On "aged care facilities, hospices and community pharmacies": three groups of small building cards fan out to the right, connected to the platform: "Aged care" (x3 small cards), "Hospices" (x2), "Community pharmacies" (x3), labels 36 px.
On "hacked": the platform node turns red with label "Hacked" pill.
On "disrupted": lines go dashed grey and the building cards dim slightly with a small "Disrupted" label (36 px) above the group (generic, no names).
On "Some patient records were altered": a small record card (lines of grey text bars, no readable data) with one bar turning red and a label "Some records altered" (40 px).
Source: "Source: NCSC Cyber Threat Report 2026, Judgement 3 · checked 11 Dec 2026"

## s05 Learning platform (chapter 2)
Header title: "One platform, many campuses".
Chip "May 2026". A platform node "Learning platform" (accent card) on the left; on "used by some major tertiary providers" four generic campus cards appear on the right ("Tertiary provider" x4, small, 36 px labels, no names) connected by lines.
On "breached": the platform turns red ("Breached" pill).
On "an estimated": big number "110,000–120,000" (Playfair 120 px, lining numerals; use an en dash) with label "students and staff: data taken (estimate)" (40 px).
Source: "Source: NCSC Cyber Threat Report 2026, Judgement 3 · checked 11 Dec 2026"

## s06 Straight at the service (chapter 2)
Header title: "Some attacks go straight at the service".
Chip "Joint advisory · December 2025".
Left: a drawn control-room style panel (flat: a dark screen card ~700x420 with simple gauge shapes and a valve/pump diagram made of lines; no text other than labels below). Label under it: "Infrastructure control system" (40 px).
Right: "Internet" cloud-free representation: a simple globe-like circle outline labelled "Internet" (40 px).
On "poorly secured remote connections": a connection line draws from the Internet circle to the panel with an open padlock shape drawn at the midpoint (red outline), label "Poorly secured remote connection" (40 px).
On "in the US and elsewhere": small note "Advisory covers the US and elsewhere" (36 px).
Source: "Source: NCSC alert, 15 December 2025 · checked 11 Dec 2026"

## s07 Simple actions (chapter 3)
Header title: "Most common cybercrime is preventable".
Quote card (STATUS.info background, 40 px): "Most common cybercrime could be prevented with simple actions" with "NCSC" attribution (30 px) on "most common".
Then a 2x2 grid of action tiles that tick (green) on their words:
- "Multi-factor authentication" (on "multi-factor")
- "Long, strong passwords" (on "long, strong passwords")
- "Access only for those who need it" (on "access only")
- "Patching" (on "patching")
Source: "Source: NCSC Cyber Threat Report 2026, Judgements 3 and 4 · checked 11 Dec 2026"

## s08 Privacy Act (chapter 3)
Header title: "When personal information leaks".
A horizontal flow of 3 steps with arrows, entering on words:
1. "Privacy breach" (card, on "privacy breach")
2. "Serious harm caused or likely?" (amber STATUS.warn card, on "has caused")
3. Two stacked green-outline cards: "Tell the Privacy Commissioner" (on "Privacy Commissioner") and "Tell the people affected" (on "people affected")
Under the flow, a line (44 px) on "as soon as": "By law: as soon as practicable" (the Act's words, voice re-recorded in the polish round), with "Privacy Act 2020, section 114" (40 px) beside it. No top-right badge.
Source: "Source: Office of the Privacy Commissioner · checked 11 Dec 2026"

## s09 Boards and committees (chapter 4)
Header title: "Questions any board can ask".
Left 46%: photo card assets/img/school-board-meeting.jpg (five people at a library table, woman pointing at an agenda), slow push.
Right: two question cards entering on their words (44 px titles, quote style):
1. "Do we check a supplier's security before we sign?" (on "do we check")
2. "Have we planned for that supplier being breached?" (on "have we planned")
Small label above cards on "suggests": "Questions the NCSC suggests leaders ask" (36 px).
Source: "Source: NCSC Cyber Threat Report 2026, Judgement 4 · checked 11 Dec 2026"

## s10 Patients, parents, ratepayers (chapter 4)
Header title: "After a breach: check, change, watch".
Left: a drawn phone (S.phone or own drawing) showing an incoming text bubble "Your details were in a breach. Check here:" with a link bar (grey) and a small "Example message" tag (30 px) on "know how your services contact you"; a green label beside the phone "Check it through the official website or number" (36 px) appears.
Right: three steps with ticks entering on words of the second clip:
- "Change affected passwords" (on "change the affected passwords")
- "Watch out for phishing" (on "watch out for phishing")
Plus a first step that appears with the phone: "Know how your services contact you" (on "know how").
Source: "Source: Own Your Online · checked 11 Dec 2026"

## s11 Do this week (chapter 5)
Header title: "This week, do three things".
Three numbered cards (like lesson 1 s11), entering on their words:
1. "On a board or committee? Ask how cyber risks reach the table" (on "On a board")
2. "Check how your school, clinic and council contact you" (on "Check how")
3. "Report online at ncsc.govt.nz/report or call 0800 114 115" (on "And report"; voice says the URL and the number)
All within y <= 790.

## s12 Close (chapter 5)
Like lesson 1 s12: logo centre, "General information only, not professional security advice." (40 px), "Next: Who does what in New Zealand" (Playfair 64 px) on "Next", small line "Based on publicly available guidance from the NCSC, Own Your Online, the Privacy Commissioner and the Ministry of Education" (30 px, may wrap to 2 lines).
