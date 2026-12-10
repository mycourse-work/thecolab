# Find, shut and lock your front doors

Many small businesses in New Zealand use an outside IT provider and never see the boxes in the comms cupboard. That's fine. You don't need to configure a firewall. You do need to know which doors your business has onto the internet, and to ask the right questions about them.

![A small weatherboard shopfront office on an empty New Zealand main street at dusk, its glass front door standing slightly open with warm light and desks visible inside.](./assets/front-door.jpg)

## The three common ways in

Own Your Online, the NCSC's public advice site, lists the most common ways ransomware attackers get into a business:

1. **Stolen usernames and passwords**, often tricked out of someone by phishing or guessed.
2. **Weaknesses in systems exposed to the internet**, like email or remote-access systems.
3. **Malware in email attachments.**

This lesson is about the second one, and about how the first one uses the same doors. A stolen password is only useful to an attacker if there's a login page they can reach.

## What counts as a front door

The NCSC calls these systems **edge devices**: firewalls, routers, VPN gateways, internet-of-things devices, internet-facing servers and internet-facing operational technology. For a small business, we'd add a few more to your list of front doors:

| Front door | What it does | A question for your IT provider |
|---|---|---|
| Firewall and router | Connects the office to the internet and filters traffic | Is its software current, and is its admin page closed to the internet? |
| VPN or remote-access gateway | Lets staff reach office systems from home | Does every VPN login need two-factor sign-in? |
| Remote-support tool | Lets your IT provider fix computers from their office | Which tool is it, who can use it, and how fast is it updated? |
| Email server (if you run your own) | Sends and receives mail | Do we still run our own mail server, and is it supported? |
| File-sharing or file-transfer server | Shares documents with clients or staff outside the office | Does it need to face the internet at all? |
| Website and customer portal | Your public site, booking or client login | Who updates it, and does the login need two-factor sign-in? |
| Cameras, storage boxes and other smart devices | Security cameras, network storage (NAS), printers | Are any of these reachable from the internet? |

The NCSC's joint guidance with its Five Eyes partners says these agencies "have observed an increase in targeted attacks on edge devices", and that "failing to secure these network entry points is like leaving the doors open".

## What New Zealand's own alerts show

The NCSC publishes alerts when a flaw could significantly affect systems used in New Zealand. A selection of its alerts about front-door products since 2023 (alerts from before mid-2024 were issued by CERT NZ, now part of the NCSC):

| NCSC alert date | Product type | Example |
|---|---|---|
| 12 June 2023 | Firewall with SSL-VPN | Fortinet FortiGate SSL-VPN |
| 11 January 2024 | VPN gateway | Ivanti Connect Secure and Policy Secure |
| 21 February 2024 | Remote-support tool | ConnectWise ScreenConnect |
| 12 April 2024 | Firewall VPN | Palo Alto Networks PAN-OS GlobalProtect |
| 9 September 2024 | Firewall | SonicWall firewalls |
| 3 April 2025 | File-transfer server | CrushFTP |
| 24 June 2025 | Remote-access gateway | Citrix NetScaler ADC and Gateway |
| 21 July 2025 | Document and intranet server (on-premises, internet-facing) | Microsoft SharePoint Server |
| 23 December 2025 | Firewall VPN | WatchGuard Fireware OS |
| 15 July 2026 | Remote-access appliance | SonicWall SMA1000 |
| 23 September 2026 | Firewall management server | Check Point Management Server |

Products are named here only because the alerts are about them. Every vendor has flaws from time to time. What matters is whether yours is patched, and whether it needs to face the internet at all.

### Remote-support tools are doors too

Your IT provider may use a remote-support tool to fix your computers without visiting. That tool can reach every computer it's installed on, which makes it valuable to attackers. In February 2024 the NCSC warned that ScreenConnect version 23.9.7 and earlier had a flaw that let attackers run code without logging in. The fix was to update to 23.9.8 or later.

The US Cybersecurity and Infrastructure Security Agency (CISA) keeps a public list of flaws known to be used in real attacks (more on that list in the next lesson). For example, as at 9 December 2026, three remote-support tools (ConnectWise ScreenConnect, SimpleHelp and BeyondTrust Remote Support) account for 12 entries, all added since February 2024. CISA marks 6 of the 12 as used in ransomware campaigns.

### Ransomware groups use these doors

Of the 1,821 flaws on CISA's list as at 9 December 2026, CISA marks 363 as known to be used in ransomware campaigns. By vendor, Microsoft has the most (117); its software is very widely used. Three of the next four are firewall and remote-access gateway makers: Fortinet (14), SonicWall (13) and Ivanti (12). Oracle has 13.

## A stolen password opens a door too

The NCSC's Cyber Threat Report 2026 describes an incident from late December 2025. A criminal logged in to a New Zealand patient portal using a real user's username and password, stolen earlier by password-stealing malware, then used flaws in part of the portal to reach patient records. Health and personal information on more than 99,000 patients was taken. The Ministry of Health concluded the breach was largely preventable. Two-factor sign-in (multi-factor authentication) was available, but not required for every user, and other access controls were not in place.

The NCSC's view is plain: "Enforcing MFA is the most critical control for preventing unauthorised access", especially for accounts reachable from anywhere on the internet or with administrator access.

## Three habits that close the gap

![An IT technician points at a small firewall box in an office comms cupboard while the business owner listens.](./assets/comms-cupboard.jpg)

### 1. Know your doors

The NCSC's advice for 2026 starts with reducing what's exposed: identify what systems you have and which of them can be reached from the internet. Own Your Online says to "identify any systems that might be exposed to the internet and lock these down", and that you might need help from an IT provider to do it. Ask yours for a written list.

### 2. Shut the doors you don't need

For each internet-facing system, the NCSC suggests asking whether it needs to be exposed at all. Old VPNs nobody uses, a file server opened up for one project, a camera system reachable from anywhere: if it doesn't need to face the internet, take it off. Retire, replace or restrict systems that are past their support date.

### 3. Lock the doors you keep

- **Keep them updated.** For critical flaws, the NCSC says to install patches ideally within 24 to 48 hours. The next lesson covers how.
- **Change default passwords.** Own Your Online warns that default logins are "easy to guess or find online". Change them on anything new or factory reset.
- **Require two-factor sign-in on every remote login**: VPN, remote-support tool, email, cloud admin and website admin.
- **After an urgent patch, ask your IT provider to check for intruders.** The NCSC advises assuming a system may have been compromised before it was patched, and checking it afterwards.

## Do this week

- [ ] Ask your IT provider for a list of every system that can be reached from the internet, with who looks after each one.
- [ ] Check that every remote login (VPN, remote support, email, admin pages) requires two-factor sign-in, and ask for a date to fix any that don't.
- [ ] Subscribe to NCSC alerts at ncsc.govt.nz so you hear about the next flaw early.

If something does go wrong, you can report it to the NCSC through its online reporting tool for individuals and small to medium businesses. If you need help using the tool, call 0800 114 115 (free in New Zealand). You can report online any time. If anyone is in immediate danger or a crime is being committed, call 111.

> **Important:** General information, not professional security advice. Based on publicly available guidance from the NCSC and Own Your Online. Talk to your IT provider before changing systems. TheColab is independent and is not endorsed by the NCSC.

## Sources

- Own Your Online, [Protect your business against ransomware](https://www.ownyouronline.govt.nz/business/get-protected/guides/protect-your-business-against-ransomware/) (the most common ways in; identify and lock down exposed systems).
- Own Your Online, [Top online security tips for your business](https://www.ownyouronline.govt.nz/business/get-protected/top-online-security-tips-for-your-business/) (default credentials).
- NCSC, [Security for edge devices](https://www.ncsc.govt.nz/protect-your-organisation/joint-guidance-security-for-edge-devices/) (published 5 February 2025).
- NCSC, [Alerts](https://www.ncsc.govt.nz/alerts/), including [ScreenConnect](https://www.ncsc.govt.nz/alerts/unauthenticated-remote-code-execution-in-connectwises-screenconnect/) (21 February 2024).
- NCSC, [Cyber Threat Report 2026, Judgement 3](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/judgement-3/) (patient portal case study).
- NCSC, [Critical Controls summary](https://www.ncsc.govt.nz/protect-your-organisation/summary/) (MFA).
- NCSC, [Navigating the new vulnerability landscape](https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-three-cyber-security-insights-2026/navigating-the-new-vulnerability-landscape/) (Quarter Three Cyber Security Insights 2026).
- NCSC, [Contact us](https://www.ncsc.govt.nz/who-we-are/contact-us/) (reporting tool and phone line).
- CISA, [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), version 2026.12.09 (counts by TheColab from CISA's published data file, as at 9 December 2026).

All pages checked 10 December 2026. TheColab's Cyber Defence Commons, a project that compiles public advisory data, helped find these sources; every figure here was checked against the original page.
