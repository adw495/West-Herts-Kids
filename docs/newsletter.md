# Newsletter: beehiiv setup

The site's sign-up forms post to our own endpoint, `/api/subscribe` (`functions/api/subscribe.js`, a Cloudflare Pages Function). That endpoint adds the email to beehiiv using the API.
The API key lives only in Cloudflare's encrypted settings and never reaches the browser.

## One-off setup (about 20 minutes)

### In beehiiv
1. Sign up at beehiiv.com on the free **Launch** plan (up to 2,500 subscribers). Done 27 Sep 2026 (publication `pub_8e8fc659-f444-4938-b253-319cdcc101c9`, web `westhertskids.beehiiv.com`). Creating an API key needs a one-off Stripe Identity check, which only the owner can do. Publication name: **West Herts Kids**.
2. **Settings → Publication:** add the logo, and set the sender name to "West Herts Kids". Reply-to: hello@westhertskids.co.uk (forwarded to the owner's inbox by Cloudflare Email Routing). Set the timezone to London. Leave the postal address empty unless beehiiv insists; don't use a home address.
3. **Settings → Subscribe forms / Audience:** turn **double opt-in ON** (best practice under UK GDPR, and it keeps the list clean).
4. **Settings → Emails → Welcome email:** paste the draft below.
5. Optional: **Settings → Domains:** point `news.westhertskids.co.uk` at the web archive (via Cloudflare DNS).
6. **Settings → API:** copy the **Publication ID** (starts `pub_`) and **create an API key**. Copy the key once and keep it in your password manager.

### In Cloudflare (once the site is on Cloudflare Pages)
Workers & Pages → the project → **Settings → Variables and Secrets** → add, for **Production** (and Preview if you want to test there):

| Name | Type | Value |
|---|---|---|
| `BEEHIIV_API_KEY` | **Secret** | the key from step 6 |
| `BEEHIIV_PUBLICATION_ID` | Text | `pub_…` |

Redeploy (Deployments → ⋯ → Retry deployment). Then test: sign up on `/newsletter/` with your own email and check it appears in beehiiv → Subscribers.

Until those two values are set, the form shows "Sign-ups are not switched on yet" rather than failing silently.

## How it behaves
- **With JavaScript:** the form submits in place and shows a message.
- **Without JavaScript:** it redirects to `/newsletter/thanks/`, or back to `/newsletter/` with an error message.
- **Spam protection:** a hidden "honeypot" field. Bots that fill it are quietly ignored.
- **Tracking:** each sign-up is tagged with `utm_campaign` for where it happened (`newsletter-page`, `article-band`), so beehiiv shows which forms work best.
- **Testing locally:** `npx wrangler pages dev -- npm run dev` runs the function locally. Put the two values in a `.dev.vars` file, which is git-ignored.

---

## Draft: welcome email

Live in beehiiv since 28 December 2026 (Settings → Emails → Welcome email).

**Subject:** You're in: what's on for kids around West Herts
**Preview text:** Classes, clubs and days out near you, checked against the providers' own details.

Hi there,

Thanks for signing up to **What's on for kids**, a short, free email for families around Watford, Rickmansworth, Croxley Green, Chorleywood and Abbots Langley.

It lands **every Thursday**, and it's always short:
- **This weekend:** family events, workshops and days out nearby
- **Coming up:** holiday camps and courses worth booking early
- **New on the site:** classes and clubs we've just added

Everything on West Herts Kids is checked against the provider's own information, and every listing shows when it was last checked. Details do change, though, so it's worth a quick check with the provider before you go.

**Start here:**
- [Find activities by age and town](https://westhertskids.co.uk/activities/)
- [February half term: holiday camps and events](https://westhertskids.co.uk/whats-on/half-term/)
- [Swimming lessons: your local options](https://westhertskids.co.uk/whats-on/swimming-lessons-watford-rickmansworth/)

Know a great class or club we've missed? Just reply and tell us. And if you run one, [listing it is free](https://westhertskids.co.uk/list-your-activity/).

See you on Thursday,
West Herts Kids

*You're getting this because you signed up at West Herts Kids. You can unsubscribe any time using the link below.*

*The link goes to our permanent half-term page, so only the name of the half term needs changing (next: after 19 February 2027).*

---

## Template: weekly issue

**Subject line formula:** `[Main thing] + 3 more things for kids this week` (e.g. "Half-term camps still with spaces + 3 more things this week")

1. **One-line intro** (a local, human note: the weather, the half-term countdown).
2. **This weekend** (3–5 items): **Name**, venue, town, day and time, price if known, one line on what it is, and a link.
3. **Book now** (1–3 items): camps or courses that fill up.
4. **New on West Herts Kids** (1–2 listings), linked to the site.
5. **Footer:** "Know something we've missed? Reply and tell us."

The Wednesday scheduled task drafts each issue. Papa approves it, then it goes out on Thursday at 7am.

## Building an issue in beehiiv
First issue: Thursday 31 December 2026. It goes out **every Thursday, including school holidays**.

1. Create a blank post with **+ → New post**. The title is the subject line. Leave the subtitle empty.
2. **Remove the author.** beehiiv adds the account owner's own name: Email header → Authors → untick it. Turn "Show date" off too, because it uses the American format.
3. Email header → Header image → Use from library → `whk-newsletter-header.png`. For later sections, use pictures drawn in the site's own style (`src/components/art/`), 1200px wide. Never use photos we don't have rights to.
4. Audience: **Email only**.
5. Use Preview to check desktop and mobile. Check there's no personal name, all links work, and the words "tonight", "tomorrow" and "this weekend" are right for the day it's sent.
6. Schedule for Thursday 7am, UK time, only once Papa has approved that issue.

"Smart Nudge" is on: it sends one reminder to people who haven't confirmed after 48 hours.
