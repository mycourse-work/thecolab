# Protect your logins, backups and supplier access

Three things hold the keys to most small businesses: the logins your staff use every day, the backups you would rely on after an attack, and the access your IT provider and other suppliers have to your systems. This lesson takes each one in turn, using publicly available guidance from New Zealand's National Cyber Security Centre (NCSC) and its public advice site, Own Your Online.

In its ransomware guide, Own Your Online lists the most common ways attackers get in: "getting usernames and passwords to log in to your computer, exploiting weaknesses in systems that are exposed to the internet, like email or remote access systems, and sending malware via malicious email attachments." The first is about accounts. The second covers internet-facing systems such as email and remote access, which your IT provider may run. Backups are what get you back up when prevention fails.

## 1. Logins: multi-factor authentication first

![A business owner at her office desk checks a sign-in approval on her phone, with her laptop open and a parts store behind her](./assets/phone-approval.jpg)

The NCSC publishes a top ten list of Critical Controls. One of the ten is multi-factor authentication (MFA) and verification, and the NCSC says plainly: "Enforcing MFA is the most critical control for preventing unauthorised access." MFA means a second check after the password, such as a tap on an app or a physical security key. Own Your Online often calls it two-factor authentication (2FA), and lesson 1 called it two-factor sign-in: they are the same thing.

**Where to turn it on first.** The NCSC says systems that "hold sensitive data, are used by administrator-level users or are accessible over the internet should be prioritised". Its starter list:

- virtual private networks (VPN) and virtual private servers
- webmail
- financial systems
- critical business applications
- version control and private code repositories
- social media
- cloud services, such as document storage

**Which method.** The NCSC lists physical security keys first, then phone apps that show an approve or deny prompt, then key fobs that show a code, then phone apps that show a code. It says to avoid codes sent by text message where you have a choice, because they are easier to bypass, but "if weaker authentication methods are your only option, it's better than not having MFA at all."

### Keep admin rights for admin work

The NCSC's least privilege control says: "if someone needs administrative access, we recommend giving them an administrative user account for those tasks and a second user account with lesser privileges for everyday use." Review who has admin access regularly, and admin accounts more often than the rest. A password manager for every staff member, another of the NCSC's Critical Controls, makes long unique passwords the easy option.

### Verify payment changes through a second channel

![An office manager at a building company holds a printed invoice while he makes a call on his desk phone](./assets/call-back-check.jpg)

The NCSC's MFA control also covers business processes. It says "one of the most common incidents you need to be on the watch for are invoice scams, where payment details are changed after an invoice is sent". The NCSC's answer has two parts: MFA on accounts such as email, and a verification step for payment changes.

**Illustrative example.** A supplier emails to say their bank account has changed and attaches a new invoice. Before you pay, you call the supplier on the number already saved in your system, not the number in the email, and ask them to confirm the change. If you cannot reach them, the payment waits and you tell your manager.

The NCSC says the second channel should be a publicly listed number (such as one on an official website), your internal directory, or a private channel where you have spoken to the person before. Apply the same rule to password resets, new admin access and requests for customer or staff information. Then, in the NCSC's words, "ask your third-party suppliers who you often work with to have a similar process."

## 2. Backups: assume an attacker will look for them

![A man places an external hard drive into a lockable steel cabinet in a small office, the key still in the door](./assets/offline-backup-cabinet.jpg)

Own Your Online describes how a ransomware attack ends: attackers steal sensitive data, "they also delete backup copies of your data and finally, encrypt your data and systems". The NCSC recommends the **3-2-1-1** model, and the offline copy is the one an attacker can't delete:

| Rule | What it means |
|---|---|
| **3** copies | Three copies of your backup |
| **2** kinds of media | For example a tape and an external hard drive |
| **1** offsite | One copy stored somewhere else |
| **1** offline | At least one copy offline, disconnected so an attacker can't delete it |

Backup software is a target in its own right. The US Cybersecurity and Infrastructure Security Agency (CISA) keeps a public catalog of Known Exploited Vulnerabilities: flaws with reliable evidence that attackers have exploited them. As at 9 December 2026 (catalog version 2026.12.09, 1,821 entries), our count found 10 entries for four well-known backup products (from Veeam, Veritas, NAKIVO and Acronis), and CISA marks 7 of them as known to be used in ransomware campaigns. A product on the list is a reason to keep it patched, not proof it is worse than others. Ask whoever runs your backup system to keep it updated like any other server.

**Test the restore, not just the backup.** The NCSC recommends "restoring a single file often and completing a full system restoration every couple of months". The same page also gives a minimum example: a single file at least once a quarter and a full restoration at least once a year. Pick a schedule, write it down and record each result. Backup failures should send an alert to a named person.

## 3. Suppliers: the access you have handed out

Your IT provider, website host, accounting software and other suppliers may all hold some access to your systems or data. The NCSC puts it simply: "A targeted attack on one of your suppliers can affect your systems too."

Remote-support tools are a good example. They let a provider work on your computers from anywhere, which is exactly why attackers want them. In February 2024, after ConnectWise confirmed attackers were exploiting a critical flaw in its ScreenConnect remote-support tool, CERT NZ (now part of the NCSC) said the flaw was "trivial to exploit" and recommended immediate patching; self-hosted servers needed the update. In the same CISA catalog as at 9 December 2026, our count found 21 entries for six remote-support and remote-management products (ConnectWise ScreenConnect, SimpleHelp, BeyondTrust, N-able N-central, Kaseya VSA and TeamViewer), with 9 marked as used in ransomware campaigns. (Lesson 1 counted the first three of these alone: 12 entries.)

Trusted software can also be turned against you. In March 2023, a CERT NZ alert (now on the NCSC website) warned that versions of the 3CX desktop app had been "compromised, signed, and distributed", so even a normal update from a supplier can carry risk. That is why knowing what you run, and who supplies it, matters.

### Questions to ask your IT provider

Use these in your next review meeting. Write down the answers.

1. **Who can log in to our systems, and is MFA on for every one of those accounts?** Include your provider's own staff accounts and any admin accounts.
2. **Which remote-support tool do you use for us, and how is it kept updated?** If it is a self-hosted server, ask who patches it and how fast.
3. **Where are our backups, is one copy offline, and when did you last test a full restore?** Ask to see the result.
4. **Will you tell us quickly if you have a security incident that could affect us?** The Privacy Commissioner says information known by your "agents (third-party providers) is treated as being known by the organisation", so once your provider identifies a notifiable breach, your own notification clock can already be running (see the next lesson).
5. **When someone leaves your team or ours, how fast is their access removed?**

A provider who answers these clearly is doing its job. Vague answers are a reason to follow up, not to panic.

## Do this week

- [ ] Turn on MFA for email and online banking, starting with the owner's and admin accounts.
- [ ] Agree a call-back rule: no change to supplier bank details without a call to a number you already have.
- [ ] Ask your IT provider when they last tested restoring your backups, and whether one copy is offline.

> **Important:** General information, not professional security advice. Based on publicly available guidance from the NCSC, Own Your Online, the Office of the Privacy Commissioner and CISA. Talk to your IT provider before changing systems. TheColab is independent and is not endorsed by the NCSC.

## Sources

- NCSC, [Critical Controls: summary](https://www.ncsc.govt.nz/protect-your-organisation/summary/)
- NCSC, [Multi-factor authentication and verification](https://www.ncsc.govt.nz/protect-your-organisation/multi-factor-authentication-and-verification/)
- NCSC, [Principle of least privilege](https://www.ncsc.govt.nz/protect-your-organisation/principle-of-least-privilege/)
- NCSC, [Password managers](https://www.ncsc.govt.nz/protect-your-organisation/password-managers/)
- NCSC, [Implement and test backups](https://www.ncsc.govt.nz/protect-your-organisation/implement-and-test-backups/)
- NCSC, [Asset lifecycle management](https://www.ncsc.govt.nz/protect-your-organisation/asset-lifecycle-management/)
- NCSC alert, [Unauthenticated remote code execution in ConnectWise's ScreenConnect](https://www.ncsc.govt.nz/alerts/unauthenticated-remote-code-execution-in-connectwises-screenconnect/)
- NCSC alert, [Supply chain attack against 3CXDesktopApp](https://www.ncsc.govt.nz/alerts/supply-chain-attack-against-3cxdesktopapp/)
- Own Your Online, [Protect your business against ransomware](https://www.ownyouronline.govt.nz/business/get-protected/guides/protect-your-business-against-ransomware/)
- Office of the Privacy Commissioner, [Breach management](https://www.privacy.org.nz/responsibilities/poupou-matatapu-doing-privacy-well/breach-management/)
- CISA, [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (counts from the catalog version 2026.12.09 data file)
