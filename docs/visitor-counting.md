# Counting visitors

**Use Cloudflare Web Analytics for real people, and Search Console for people arriving from Google.** Don't use the "Visitors" page under the domain's own Analytics: it counts robots too.

## Why we add the counter ourselves
On 23 December 2026 we found Cloudflare's setting was "Enable, excluding visitor data in the EU (EEA, GB, CH)", which leaves out everyone in the UK. In the 30 days before, it recorded no UK visits at all, while Google alone sent 281 clicks from the UK. **Web Analytics figures from before the change can't be compared with later ones.**

The counter now loads from `src/layouts/Base.astro`, so it includes UK visitors and people can opt out.

## The Cloudflare setting it needs
Web Analytics → westhertskids.co.uk → Manage site → **Enable with JS Snippet installation** → Update.
- "Enable" would count overseas and UK visits twice.
- "Enable, excluding visitor data in the EU" can reject what our own counter sends.

## The privacy side
UK rules allow simple visit statistics without a consent pop-up if visitors are told clearly and can easily say no ([ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/)). `/privacy/` does both. If we ever use the figures for anything else, such as targeted ads, that no longer applies.
