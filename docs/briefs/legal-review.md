# Request for review: privacy and platform law

This brief is for a lawyer familiar with EU data protection and the Digital Services Act.

## The site in one paragraph

Prayer Wall is a free, open-source, volunteer-run website. Anyone can post a short prayer request
(no account), and others can tap "I prayed" or report a post. Requests are public for 30 days.
Volunteer moderators review requests before or after publication. It has no advertising and no
income. It is run by an individual maintainer based in Indonesia, with hosting on Cloudflare and
the database stored in the EU. The intended audience is worldwide, mostly the US and Asia.

## Why it is sensitive

A prayer request can reveal religious belief and health, which are special-category data under
GDPR Article 9, and posters may mention other people by first name.

## What the site does now

- No accounts, emails, phone numbers, cookies, analytics or ads. No IP addresses are stored.
- A daily-rotating keyed hash of the network address limits repeat posts (rows deleted after 48 hours).
- The author gets a private link (only a hash is stored) to delete their request at any time.
- Retention: published 30 days (60 if extended once); held unreviewed 14 days; removed 30 days.
- Request text is sent to Cloudflare Workers AI for an automated check, with no identifier.
  Cloudflare Turnstile (bot check) runs on the posting form.
- Moderators sign in through Cloudflare Access; their decisions are logged without request text.
- Public pages: [Privacy](https://prayer-wall.roman-alexandrovich-vega.workers.dev/en/privacy),
  [Rules](https://prayer-wall.roman-alexandrovich-vega.workers.dev/en/rules). Source: the `src/views/pages.tsx` file.

## Questions

1. **Legal basis.** Is explicit consent (Art. 9(2)(a)) the right basis for publishing the request
   text, and is posting after reading a short notice enough to count as explicit consent? Or is
   Art. 9(2)(e) (made public by the data subject) a better fit?
2. **Third parties.** Requests may name another person by first name only. Is the current rule
   (first name only, nothing identifying, removal on request) sufficient?
3. **Impact assessment.** Is a DPIA required, and if so, can it be a short written one?
4. **EU representative.** The operator is outside the EU and offers the service to people in the
   EU. Is an Art. 27 representative required, or does the "occasional / low-risk" exemption apply
   given special-category data?
5. **Processors.** Are Cloudflare's standard Data Processing Addendum and its Turnstile and Workers
   AI terms enough, or is anything else needed?
6. **DSA.** As a very small hosting service: which duties apply (contact point, notice and action,
   statements of reasons, transparency)? Is the current notice route (an email address) acceptable?
7. **Minimum age.** The rules say 16 or older, not checked. Is that acceptable for a site that
   processes religious and health data, worldwide?
8. **Anything on the privacy page** that is inaccurate, missing, or promises too much.
9. **US exposure.** Anything a US audience adds (for example COPPA, state privacy laws, Section 230
   reliance) that the operator should know.

Contact: doublestrike.rar@gmail.com. Please note your answers can be summarised (not quoted) in
the project's public decision log, unless you ask otherwise.
