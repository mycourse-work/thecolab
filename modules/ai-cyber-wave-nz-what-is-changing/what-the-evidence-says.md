# What the evidence says, and what to do about it

People talk about a "coming wave" of AI-powered cyber attacks. This page sets out what public reports actually show, where the evidence is still thin, and the few changes that matter most for a household or a small team.

![A man on a couch in a New Zealand living room at dusk watches a software update progress bar on his laptop, while his phone on the side table shows a loading circle.](./assets/updates-at-home.jpg)

## 1. Flaws are being used faster

When a software maker fixes a security flaw, it publishes an update. Attackers then race to use the flaw on devices that have not been updated yet, and some flaws are used before any fix exists at all. Either way, the time defenders have is getting shorter.

Mandiant, a security company that is part of Google, tracks how long it takes before flaws it sees attackers using are exploited. In its October 2024 report:

| Period | Average time to exploit (Mandiant) |
|---|---|
| 2018 to 2019 | 63 days |
| 2020 to early 2021 | 44 days |
| 2021 to 2022 | 32 days |
| 2023 | 5 days |

Three cautions from the report itself: the average leaves out unusual cases (with them included, the 2023 average is 47 days); Mandiant calls its numbers "conservative estimates"; and most of the flaws in its 2023 data (97 of 138, about 70%) were exploited before a fix existed. For flaws used after a fix was available, Mandiant found 29% were exploited within a week and more than half (56%) within a month. The direction is still clear.

The UK's National Cyber Security Centre said the same in May 2025: "The time between disclosure and exploitation has shrunk to days and AI will almost certainly reduce this further."

## 2. The list of exploited flaws is growing

The US Cybersecurity and Infrastructure Security Agency (CISA) keeps the Known Exploited Vulnerabilities catalog: a public list of security flaws that CISA has confirmed attackers are using. CISA's page for the catalog data describes its requirements for adding a flaw as "fairly strict".

We counted the catalog entries by the date CISA added them (catalog version 2026.12.09):

| Year added | Flaws added |
|---|---|
| 2023 | 187 |
| 2024 | 186 |
| 2025 | 245 |
| 2026 (1 January to 9 December) | 337 |

That is fewer than four a week in 2023 and 2024, about 4.7 a week in 2025 and about seven a week in 2026. The catalog held 1,821 flaws as at 9 December 2026.

Read these numbers carefully:

- **2023 and 2024 were flat.** The rise is in 2025 and 2026, so it is not true that every year has been faster than the last.
- **The catalog started in November 2021** and loaded older flaws first, so the 2021 and 2022 totals (311 and 555) are not comparable.
- **It counts confirmed, listed flaws, not attacks.** A longer list means more flaws confirmed as exploited. It does not measure how many attacks happened.

What it does tell you: the number of known holes that attackers are already using keeps climbing, while the time defenders have to close each one has shrunk.

## 3. What public reports say about attackers using AI

These are the main public sources this lesson relies on. Each is a government agency or a security company reporting on what it has seen in its own work.

![A woman at an office desk by a window overlooking green hills and houses reads a printed report with bar charts, holding a yellow highlighter, with a mug of tea beside her.](./assets/reading-the-reports.jpg)

**New Zealand's NCSC, Cyber Threat Report 2026 (September 2026).** "AI capabilities are already in the hands of malicious actors and are being used to enhance the speed and scale of cyber attacks, create deep-fakes, execute targeted phishing attacks, and undertake reconnaissance at scale." The NCSC also says that "by early 2027, malicious actors may have access to advanced AI capabilities currently available only through leading frontier AI models."

**New Zealand's NCSC, Cyber Threat Report 2025.** "Generative models can create personalised phishing emails in flawless English or te reo Māori, assemble convincing deepfakes for extortion or romance scams, and even write or adapt malicious code." And: "AI doesn't reinvent cybercrime, but it supercharges methods and scale."

**UK NCSC (January 2024 and May 2025).** In January 2024 the UK NCSC said AI would "almost certainly increase the volume and heighten the impact of cyber attacks" over the following two years, and that it lets attackers write convincing messages "without the translation, spelling and grammatical mistakes that often reveal phishing."

**Anthropic (November 2025).** The AI company reported a spying campaign that misused its own coding tool. It said the attackers used AI "to perform 80-90% of the campaign", tried "roughly thirty global targets and succeeded in a small number of cases."

**Google Threat Intelligence Group (November 2026).** Google's threat researchers describe a shift "towards intrusions occurring at machine speed". They add: "While the mechanics of the intrusions remain the same, such as using compromised credentials and targeting unpatched systems, the speed and scale at which frameworks can exploit these known weaknesses introduces a new defensive challenge."

## 4. Where the evidence is thin

It is easy to overstate this topic. Here is what the same sources say about the limits:

- **Some AI malware is still experimental.** When Google reported malware that asks an AI model to rewrite itself (found in June 2025, reported in November 2025), it said that "the current state of this malware does not demonstrate an ability to compromise a victim network or device."
- **AI tools make mistakes for attackers too.** Anthropic reported that its tool "occasionally hallucinated credentials or claimed to have extracted secret information that was in fact publicly-available."
- **Fast attacks are noisy.** Google says today's automated attack tools "trade stealth for velocity": they are quick, but they leave traces.
- **Mostly faster, not new.** The UK NCSC expects AI to increase attacks "through evolution and enhancement of existing TTPs [tactics, techniques and procedures], rather than creating novel threat vectors."

So the fair summary is: attackers are using AI to do familiar things faster, cheaper and at larger scale. Big new kinds of attack are possible, and agencies are watching for them, but most of what is reported today is the old playbook running faster.

## 5. What that means for you

If the methods are the same, so are the defences. New Zealand's NCSC puts it this way: "The best defence against cyber attacks, by humans or AI, continues to be effective cyber security controls. What has changed is the urgency and resourcing to deliver and maintain these controls."

For a household or small team, three controls cover a lot of ground.

**A worked example (illustrative).** Imagine a home router has a flaw that ends up on the exploited list. In Mandiant's 2023 data, of the flaws attackers used after a fix was available, about 3 in 10 were exploited within a week and more than half within a month. If the router updates itself, the fix arrives without anyone remembering. If the router is so old that its maker no longer sends updates, there is no fix to install at all, and the router needs replacing.

### Quick self-check

- [ ] Automatic updates are on for my phone, computer and apps.
- [ ] I know which of my devices (phone, laptop, router, smart TV) still get security updates.
- [ ] Two-factor authentication (2FA) is on for my email, banking and social media.
- [ ] I have a plan to replace any device that no longer gets updates.

## Do this week

1. **Turn on automatic updates** for your phone, computer and apps (usually in Settings). Own Your Online: "the sooner your system is updated, the more secure you are."
2. **Find devices that no longer get updates** and plan to replace them. NCSC: "Unsupported systems are easy targets."
3. **Turn on two-factor authentication** for email, banking and social media. Own Your Online recommends choosing an option other than text message if you can, while noting that text codes are still safer than no 2FA.

> General information, not professional security advice. Based on publicly available guidance and reports from NCSC NZ, Own Your Online, the UK NCSC, CISA, Mandiant, Google and Anthropic. These organisations have not reviewed or endorsed this course.

## Sources

All checked 11 December 2026 (NZ time).

- NCSC NZ, [Cyber Threat Report 2026](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/) (September 2026), Judgement 1.
- NCSC NZ, [Cyber Threat Report 2025](https://www.ncsc.govt.nz/assets/insights/cyber-threat-report/NCSC-CyberReport2025-FINAL.pdf) (PDF), page 15.
- CISA, [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog); counts computed from CISA's published [catalog data](https://github.com/cisagov/kev-data), version 2026.12.09.
- Mandiant (Google Cloud), [How Low Can You Go? An Analysis of 2023 Time-to-Exploit Trends](https://cloud.google.com/blog/topics/threat-intelligence/time-to-exploit-trends-2023) (16 October 2024).
- UK NCSC, [The near-term impact of AI on the cyber threat](https://www.ncsc.gov.uk/report/impact-of-ai-on-cyber-threat) (24 January 2024).
- UK NCSC, [Impact of AI on cyber threat from now to 2027](https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027) (7 May 2025).
- Anthropic, [Disrupting the first reported AI-orchestrated cyber espionage campaign](https://www.anthropic.com/news/disrupting-AI-espionage) (13 November 2025).
- Google Threat Intelligence Group, [Advances in Threat Actor Usage of AI Tools](https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools) (6 November 2025).
- Google Threat Intelligence Group, [Agentic Threat Activity Crosses a Significant Threshold](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold) (17 November 2026).
- Own Your Online, [Five quick steps to online security](https://www.ownyouronline.govt.nz/personal/get-protected/guides/five-quick-steps-to-online-security/).
