# Work accounts, MFA, and stopping shared logins

Allow 7 minutes.

Most AI data leaks in small businesses do not come from a sophisticated hack. They happen because someone signed up with a personal Gmail address, shared one login across five desks, or left the company while still signed into an AI workspace full of draft quotes and client notes. Tightening account hygiene closes those gaps in an afternoon.

![Over-the-shoulder view of an office worker in a charcoal knit sweater sitting at a timber desk, holding a smartphone displaying a green shield checkmark icon while their right hand rests on a silver laptop showing an abstract sign-in card beside a speckled mug, spiral notebook, pen, and potted plant.](./assets/work-accounts-mfa.png)

## Why work accounts beat personal sign-ups

ChatGPT, Claude, and Microsoft Copilot all offer both consumer accounts and business workspaces. When staff use personal accounts for work, your business loses four basic controls:

- **Ownership of company work:** Prompts, uploaded drafts, custom instructions, and project files sit inside an employee's private account. When that person moves on, the work walks out the door with them.
- **Commercial privacy defaults:** Business plans such as ChatGPT Business or Enterprise, Claude Team or Enterprise, and Microsoft Copilot Chat signed in with a commercial Microsoft Entra ID exclude prompts and responses from model training by default. Consumer plans do not give you central oversight over whether each staff member opted out.
- **Centralised access control:** On a business workspace, an administrator can add seats, remove seats, review settings, and link sign-in to your company identity provider (such as Microsoft Entra ID or Google Workspace).
- **Clear audit trail and billing:** One business billing profile replaces scattered personal credit-card claims and shows who actually holds access.

| Control | Personal consumer account | Shared company login (`admin@`) | Individual work seat in a business workspace |
|---|---|---|---|
| Commercial no-training default | No (depends on individual setting) | Depends on plan | Yes (check feedback and add-on settings) |
| Multi-factor authentication (MFA) | Hard for employer to verify | Breaks down when codes go to one phone | Enforced per person or via SSO |
| Knowing who ran a chat | Invisible to business | Everyone looks like the same user | Tied to one named staff member |
| Removing access when staff leave | Employer cannot close personal account | Must reset password and update every person | Admin removes one seat in seconds |

## Multi-factor authentication and strong passphrases

New Zealand's National Cyber Security Centre (through Own Your Online) advises businesses to protect accounts with two-factor or multi-factor authentication (2FA/MFA) and unique, strong passphrases stored in a password manager.

MFA requires a second check after your password, such as a six-digit code from an authenticator app or a hardware security key. Even if an attacker steals a staff member's password from a phishing email or a reused login on another website, MFA blocks sign-in without that second factor.

Follow four practical steps across every AI tool your team uses:

1. **Use an authenticator app or passkey where offered:** App-based codes (such as Microsoft Authenticator, Google Authenticator, or a password manager's built-in authenticator) or hardware keys are more resilient than SMS codes.
2. **Enforce MFA through your identity provider if you use SSO:** When staff sign into ChatGPT, Claude, or Microsoft Copilot through Microsoft Entra ID or Google Workspace Single Sign-On (SSO), turning on MFA at the identity provider covers the AI tool automatically.
3. **Never reuse passwords:** Own Your Online recommends four core password rules: make every password unique to one login, use a long passphrase (four or more words with a number and symbol), avoid personal details like birthdays or pet names, and store logins in a password manager.
4. **Protect admin accounts twice as carefully:** Workspace owners and billing admins can invite users, change retention settings, or export data. Keep the number of admins small (usually two trusted people so you are not locked out if one is away) and verify MFA is active on every admin login.

> **Tip:** OpenAI supports MFA under ChatGPT Security settings (or through SSO), Microsoft Copilot inherits Microsoft Entra MFA and Conditional Access policies, and Claude Team and Enterprise workspaces support SAML SSO so your identity provider enforces MFA.

## Why shared logins fail in practice

Sharing one login such as `office@example.co.nz` looks cheap on paper, yet it creates three immediate security problems:

- **Broken MFA:** Either staff turn MFA off because passing codes around is annoying, or everyone messages one manager for a six-digit code ten times a week.
- **No accountability:** Every chat history, uploaded file, and project sits in one mixed sidebar. A junior staff member can accidentally read a payroll or HR draft left open by a manager.
- **Messy offboarding:** Every time one person leaves, you have to change the shared password, re-share it with the whole team, and hope nobody saved an active browser session on a home laptop or phone.

> **Warning:** Shared logins also breach the terms of service of most commercial SaaS platforms and undermine your obligation under Information Privacy Principle 5 of the Privacy Act 2020 to maintain reasonable security safeguards against unauthorised access.

## Offboarding: close the AI door on day one

When a staff member or contractor finishes up, most small businesses remember email, Xero, and building keys, then forget AI accounts and API keys. Add these five items to your standard leaver checklist and complete them on the person's final working day:

1. **Disable their company identity account (Microsoft 365 / Google Workspace):** This cuts off SSO access and stops password resets going to their work inbox.
2. **Remove their seat from every AI workspace:** Deactivate or delete their user seat in ChatGPT Business/Enterprise, Claude Team/Enterprise, or any specialist AI tool.
3. **Transfer or archive needed work projects:** Before deleting a seat, check whether shared templates or project instructions belong to the business and move them to a team owner.
4. **Revoke personal API keys and tokens:** If the departing person created API keys for automations, scripts, or spreadsheets, rotate and revoke them immediately.
5. **Check connected apps and shared devices:** Sign out active sessions on company laptops, tablets, or shared reception PCs, and confirm no personal email was added as a workspace admin.

## Before and after: fixing account hygiene in a small team

### Illustrative example: a six-person Wellington design studio

**Before (risky setup):**
- Four staff share one `studio@example.co.nz` paid consumer AI account with MFA switched off so nobody has to chase text codes.
- Two designers use their own free personal accounts on work laptops to summarise client briefs.
- A contractor who finished three months ago still has the shared password saved in their browser.

**After (clean business setup):**
- The studio moves to a commercial business workspace with six individual seats using each person's work email, plus two admins (the director and studio manager).
- Staff sign in via work SSO with authenticator-app MFA enforced and unique passphrases stored in the company password manager.
- AI workspaces and API keys are added to the studio's existing leaver checklist alongside email, cloud storage, and accounting software.
- Personal AI accounts are no longer used for client work.

## Key takeaways

- Keep work prompts inside business-managed workspaces rather than personal consumer accounts so the business keeps ownership, commercial privacy defaults, and offboarding control.
- Turn on MFA and use unique passphrases in a password manager on every AI account, especially admin accounts.
- Stop sharing one login across staff; individual seats protect MFA, separate sensitive chats, and make offboarding clean.
- Add AI workspaces and API keys to your standard staff and contractor offboarding checklist.

## Official sources

- [Own Your Online: Protect your business with two-factor authentication (2FA)](https://www.ownyouronline.govt.nz/business/get-protected/guides/protect-your-business-with-2fa/)
- [Own Your Online: Create a password policy for your business](https://www.ownyouronline.govt.nz/business/get-protected/guides/create-a-password-policy-for-your-business/)
- [OpenAI Help Center: Managing multi-factor authentication (MFA)](https://help.openai.com/en/articles/7967234-managing-multi-factor-authentication-mfa)
- [OpenAI Help Center: ChatGPT Business General FAQ](https://help.openai.com/en/articles/8542115-chatgpt-business-general-faq)
- [Claude Help Center: What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)
- [Microsoft Learn: Microsoft Entra multifactor authentication overview](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks)
- [Office of the Privacy Commissioner: Principle 5 - Storage and security](https://www.privacy.org.nz/privacy-principles/5/)

> **Important:** General information only, not legal advice. Check with your privacy officer, IT adviser, or a lawyer if you are unsure.
