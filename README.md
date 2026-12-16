# Optivus: www.optivusprof.ca

Website for Optivus, the Fractional CMO practice of Dean Reid (2836609 Alberta Ltd.). Static HTML hosted on GitHub Pages. Every page carries its own styles, so there is no build step: edit a file, commit, and it is live.

## Positioning (keep consistent on every page)

- Founder-led and privately held B2B companies, $2M to $10M in revenue
- Category: Fractional CMO
- Entry offer: Growth Discovery, two weeks, from $6,200, credited to the first month of Growth Leadership
- Main offer: Growth Leadership, month to month, 30 days' notice
- Optivus Symphony is used inside engagements, not sold as software

## Main pages

| Page | File |
|------|------|
| Home | `index.html` |
| Growth Leadership | `growth-leadership.html` |
| Growth Discovery | `growth-discovery.html` |
| Sample Growth Discovery readout | `sample-growth-discovery-readout.html` |
| Optivus Symphony | `symphony.html` |
| Our Work (career case studies) | `our-work.html` and `case-study-*.html` |
| About Dean Reid | `philosophy.html` |
| Agency Partners | `agency-partners.html` |
| Fractional CMO in Calgary | `fractional-cmo-calgary.html` |
| Resources and tools | `resources.html` |
| Intelligence Series | `insights.html` and the article pages |

## Redirect pages (keep them; they forward old links)

`board-advisor.html`, `thought-leadership.html`, `why-pe-backed-companies-stall-at-20m.html`, `why-revenue-architects-compete-on-price.html`, `revenue-leak-review.html`, `cx-audit.html`, `growth-playbook.html`, `gtm-diagnostic.html`, `ai-for-marketing.html`. Each is marked noindex and forwards to its replacement.

## Sitewide script: `assets/site.js`

- **Booking pop-up.** Any link to the Google calendar opens the Optivus pop-up. A short qualifying form shows first (name, email, company, website, revenue band, marketing spend, biggest problem), then the calendar. Answers go to the "spark leads" Apps Script as `type: "booking_request"` and are emailed to Dean through FormSubmit. Set `ASK_FIRST = false` to switch the form off. Change the calendar in `BOOKING_URL`.
- **Newsletter signup**, injected above the footer on every page.
- **Conversion events** for Google Tag Manager: `book_call_click`, `booking_modal_open`, `booking_form_submit`, `newsletter_signup`.

## Endorsements

`index.html`, `growth-leadership.html`, `growth-discovery.html` and `philosophy.html` each contain a hidden endorsements section, marked `ENDORSEMENTS SLOT`. Replace the placeholder quotes, names and titles with approved endorsements, then delete the two comment lines around the block. Publish only wording the person has approved.

## Search and AI visibility

- `sitemap.xml` lists every indexable page. Update `lastmod` when a page changes.
- `llms.txt` summarizes the site for AI assistants. Update it when pages are added, renamed or retired.
- `robots.txt` welcomes search and AI crawlers.
- `30ba2e119c9909acb6e86878b5097e10.txt` is the IndexNow key for Bing. Keep it in the site root.
- Structured data (JSON-LD) is in each page's head. The home page defines Optivus as a ProfessionalService with the id `https://www.optivusprof.ca/#optivus`; other pages refer to that id.

## Deploying

Commit the changed files to the `main` branch. GitHub Pages publishes within a minute or two. `CNAME` and `.nojekyll` must stay in the root.
