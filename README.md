# AgntID hackathon attendee guide

Public attendee page for the AgntID Agent Security Challenge, 28 November 2026, 11:00 AM–3:00 PM IST.

**Live URL:** https://agntid-ai.github.io/agntid-hackathon/

## Update videos and links

Edit [`event-config.js`](event-config.js) in GitHub and commit to `main`. GitHub Pages republishes automatically. No build or dependency installation is needed.

| Field | What to paste |
| --- | --- |
| `introVideo` | Intro YouTube watch/share URL or video ID |
| `challengeVideo` | Challenge YouTube watch/share URL or video ID |
| `discordUrl` | Public attendee Discord invite |
| `teamsUrl` | Public attendee Microsoft Teams invite/channel URL |
| `submissionUrl` | Google Form share URL |
| `gettingStartedUrl` | Optional public setup guide URL |
| `submissionDeadline` | Final deadline including date, time, and timezone |
| `announcement` | Short event update shown near the top |

Keep unavailable URL fields as empty strings (`""`). Attendees will see a clearly labeled coming-soon message and an invitation-email fallback. Do not add fake or example URLs. Replace the deadline text when confirmed; the hackathon end time is not assumed to be the submission deadline.

YouTube uploads may be unlisted, but must allow embedding. An unlisted video linked on this public page is accessible to anyone with the page URL. Players use youtube-nocookie.com and load only after the attendee clicks. A direct YouTube link is also available once configured.

Supported channel hosts are listed in `site.js`. If an official invite uses another domain, verify it before extending that list.

## Edit page content

- `index.html`: attendee copy, event date/time, challenge categories, FAQs.
- `styles.css`: responsive design.
- `event-config.js`: videos, external event links, deadline, announcement.
- `site.js`: video loading and link rendering.
- `assets/`: local AgntID branding.

## Publish

Repository **Settings → Pages → Deploy from a branch → main → /(root) → Save**. The `.nojekyll` file keeps this a plain static site.

## Public content boundary

Publish only attendee-facing information. Do not add attendee names/emails, organizer personal contacts, guest exports, credentials, customer data, admin URLs, or private meeting links. Share restricted event access through invitation emails. There are no forms, analytics, cookies, or browser storage in this site; submission takes place on the linked Google Form.

Event copy and categories are based on the public event: https://luma.com/voramom4 . The page does not invent judging criteria, a submission deadline, or an hour-by-hour agenda.

## Preview

Serve this directory with any static HTTP server, for example `python3 -m http.server 4173`, then open http://localhost:4173 .

## Brand assets

The full AgntID logo is reused from the existing marketing site assets; the icon and favicon are from the AgntID homepage assets. Colors follow the marketing site's dark palette and mint accent (`#4FD1A1`). No attendee or organizer personal information is included.

### Added illustrations

- `runtime-explainer.webp` is a resized, optimized copy of `apps/homepage/public/images/visual-explainer-dark.webp`. It is explicitly referenced by the homepage's `VisualExplainerSection` and was verified in the public homepage's image link (`https://agntid.ai/_next/image?url=%2Fimages%2Fvisual-explainer-dark.webp&w=3840&q=75`). It is a generic marketing illustration, with no people, account data, screenshots, or secrets.
- `agent-boundaries.svg`, `category-*.svg`, and `step-*.svg` are original decorative artwork made for this attendee guide. They illustrate concepts rather than a live product screen or a recorded security result.
- No internal diagrams, customer material, application source, or participant records were copied.
