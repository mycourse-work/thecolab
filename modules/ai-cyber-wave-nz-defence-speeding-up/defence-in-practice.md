# Defence is speeding up too

Attackers are using AI, and New Zealand's National Cyber Security Centre (NCSC) is clear that this raises the speed and scale of attacks. This lesson looks at the other side: the ways defence is getting faster, what AI is already doing for defenders, and what it cannot do yet. It ends with three things you can do this week.

> **Important:** General information only, not professional security advice. Based on publicly available guidance from the NCSC and the other publishers listed under Sources. These organisations have not reviewed or endorsed this course.

## Speed is the new problem, and the new answer

In its advice of 27 November 2026, the NCSC wrote:

> "At present, AI-enabled attacks are not necessarily more sophisticated than traditional cyber attacks. What makes them significant is their speed and scale."

The same page says: "The NCSC is consistently observing that AI is compressing attackers' timelines. Therefore, defenders should look to utilise AI to compress their own defender timeline."

That is the idea behind this lesson. Most of the fastest defences are not new or clever. They are settings you can switch on today.

## 1. Let the fixes in

When a software maker learns of a weakness, it changes the code and ships the fix as an update. Own Your Online, the NCSC's public advice site, puts it simply: "Timing is important here – the sooner your system is updated, the more secure you are."

**At home**
- Turn on automatic updates for your phone, tablet and computer, and for your apps. Own Your Online: "The easiest way to do this is by going to settings and turning on automatic updates."
- Remove apps you no longer use, so there is less to keep updated.

**At work**
- The NCSC's Quarter Three Cyber Security Insights 2026 says: "Install critical software patches ideally within 24 to 48 hours to restrict the exposure window."
- The same report explains why the window matters: frontier AI "can scan and identify software vulnerabilities in a matter of minutes rather than weeks or months, drastically shrinking the patch-to-exploitation window."
- If someone else looks after your IT, ask them one question: "How long does it take us to install a critical patch, from release to done?"

### Worked example (illustrative)

![A café owner with glasses sits at a wooden table in her café, chin on her hand, watching a progress bar on her laptop screen, with a flat white beside it and a small-town main street through the windows.](./assets/cafe-updates.jpg)

A café owner in Whanganui runs the till on a laptop and does the books in an online accounting service. Updates on the laptop were set to "notify me", so they piled up for weeks. She switches them to automatic, and asks her IT provider to confirm in writing how fast critical fixes go on the till's software. Total time: about 20 minutes.

## 2. Logins that are hard to phish: passkeys

![A woman in a cardigan stands at the kitchen bench of a weatherboard house, pressing her thumb on her phone screen, which shows a fingerprint symbol. An open laptop beside her shows a fingerprint symbol too, and green hills with houses are visible through the window.](./assets/passkey-sign-in.jpg)

Many attacks still start with a stolen login. The NCSC says "AI-assisted attacks often rely on compromised credentials to gain initial entry."

A **passkey** replaces the password on accounts that support it. The FIDO Alliance, the standards body behind passkeys, describes them as "FIDO cryptographic credentials that are tied to a user's account on a website or application." You approve a sign-in "with the same process they use to unlock their device (for example, biometrics, PIN, or pattern)."

Why that helps against AI-written phishing: FIDO says passkeys are "phishing-resistant" and "With passkeys there are no passwords to steal". A convincing copy of your bank's login page has no password to collect.

The NCSC's Cyber Threat Report 2026 lists passkeys alongside "multi-factor authentication, long strong passwords" and "software allow lists" as tools for the "simple actions" that could prevent most common cybercrime.

**How to start**
1. Pick one important account: your main email is a good first choice.
2. Open its security settings and look for "passkey" or "sign in without a password".
3. If it offers one, create it on your phone. Keep your existing two-factor authentication on as well until you are comfortable.
4. If it does not offer passkeys yet, make sure two-factor authentication is on.

## 3. AI working for defenders: what the evidence says

Here are three named, public reports. Read them as early signs, not proof that defenders are winning.

| Report | What it says | How strong is it? |
|---|---|---|
| Google Project Zero, "From Naptime to Big Sleep" (2024) | Google's Big Sleep agent found "an exploitable stack buffer underflow in SQLite", which was fixed "on the same day" and before "an official release, so SQLite users were not impacted." | Google's own report about its own tool. Google itself says "these are highly experimental results". |
| Google Cloud blog (18 July 2025) | "We believe this is the first time an AI agent has been used to directly foil efforts to exploit a vulnerability in the wild." | Google's own claim about its own tool. |
| DARPA AI Cyber Challenge results (August 2025) | AI systems "discovered 54 unique synthetic vulnerabilities in the Final Competition's 63 challenges. Of those, they patched 43." Teams also found "18 real, non-synthetic vulnerabilities". | A US government agency's own results, but on prepared competition code with planted ("synthetic") flaws. |

The NCSC says it is "focusing our efforts on understanding how these frontier AI models can support cyber defence" and "will publish further advice on how to best utilise AI for defensive and detection measures." Check the NCSC site for that advice. In the meantime, the basics in sections 1 and 2 are things you can do today.

A caution from the NCSC's 20 November 2026 advice: some "AI security tools originally developed to help defenders" are being "repurposed by cybercriminals". A tool is not automatically on your side because it was built for defence.

## 4. An honest look at our own experiment

TheColab runs an independent experiment called the Cyber Defence Commons: a swarm of AI agents that reads **published security advisories and records** (the US CISA list of exploited vulnerabilities, NCSC alerts, CVE records and software makers' own advisories) and drafts a wiki for New Zealand defenders. It only reads public pages from an approved list of security publishers, such as CISA, the NCSC and Own Your Online, OWASP, FIRST, GitHub advisories and the NZISM. It never scans, probes or tests anyone's systems.

By 11 December 2026 it had drafted **5,801** pages, including **3,047** pages on single vulnerabilities. At 1:30 am on 11 December 2026 its checking agents had re-checked **466** pages and marked **247** as needing a correction. No person has reviewed those calls yet. These counts are a snapshot: they change as the checking goes on.

We also found an error ourselves while writing this lesson: a draft page said Exchange Server 2016's extended support ended in 2020. Microsoft's lifecycle page gives the mainstream end date as October 2020 and the extended end date as October 2025.

What this shows:
- **AI makes drafting fast.** It produced thousands of draft pages.
- **The checking step is what makes it usable.** A fast draft is only a starting point until it has been checked against the source.
- **The source still decides.** Every page in the swarm tells readers to verify against the vendor's own advisory. Treat any AI summary, ours included, as a lead to confirm with the original publisher.

All its pages are drafts, and as at 11 December 2026 most had not been re-checked. The swarm is not an NCSC service and is not endorsed by any agency.

## Do this week

- [ ] Turn on automatic updates on your phone and computer.
- [ ] Set up a passkey on one important account that offers it. If it does not, check that two-factor authentication is on.
- [ ] At work, ask how fast critical patches are installed. The NCSC's guide is ideally within 24 to 48 hours.

## Sources

All checked 11 December 2026 (NZ time).
- NCSC, [Defending against AI-assisted cyber attacks](https://www.ncsc.govt.nz/protect-your-organisation/defending-against-ai-assisted-cyber-attacks/) (published 27 November 2026)
- NCSC, [Businesses and organisations need to plan now for AI disruption](https://www.ncsc.govt.nz/protect-your-organisation/businesses-need-to-plan-now-for-ai-disruption/) (published 20 November 2026)
- NCSC, [Navigating the new vulnerability landscape](https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-three-cyber-security-insights-2026/navigating-the-new-vulnerability-landscape/), Quarter Three Cyber Security Insights 2026
- NCSC, [Cyber Threat Report 2026](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/) and [Judgement 3](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/judgement-3/)
- Own Your Online, [Five quick steps to online security](https://www.ownyouronline.govt.nz/personal/get-protected/guides/five-quick-steps-to-online-security/)
- FIDO Alliance, [Passkeys](https://fidoalliance.org/passkeys/)
- Google Project Zero, [From Naptime to Big Sleep](https://projectzero.google/2024/10/from-naptime-to-big-sleep.html) (1 November 2024)
- Google Cloud, [Cloud CISO Perspectives: Our Big Sleep agent makes a big leap](https://cloud.google.com/blog/products/identity-security/cloud-ciso-perspectives-our-big-sleep-agent-makes-big-leap) (18 July 2025)
- DARPA, [AIxCC results](https://www.darpa.mil/news/2025/aixcc-results) (2025)
- Microsoft, [Exchange Server 2016 lifecycle](https://learn.microsoft.com/en-us/lifecycle/products/exchange-server-2016)

The café example is illustrative, not a real business.
