# Grace Hatha Yoga

A React website for Grace Hatha Yoga. It shares its structure with hellograceyoga (React, React Router, JSON data files, Google Forms, Stripe payment links, GitHub Pages) and has its own sun-and-moon design.

**Planned site:** https://www.gracehathayoga.com

## Development

```bash
npm install
npm start
npm test
```

## Where things live

| What | Where |
| --- | --- |
| Name, tagline, contact details, Google Form ids, footer logos | `src/siteConfig.js` |
| Practices (offerings) | `public/yoga.json` |
| Practice photos (2:3 portrait, shown as capsules) | `public/images/practices/` |
| Classes | `public/class.json` |
| Events | `public/event.json` |
| Logos and icons | `public/logos/`, `public/logo192.png`, `public/logo512.png`, `public/favicon.ico` |
| Colors and fonts | `src/index.css` (`:root` variables) |

## Posting a class

Classes live in `public/class.json`. The `test` entry is a template and is hidden because its date is in the past. Write `start_date` and `end_date` in **Seattle local time**, with no `Z` or offset at the end:

```json
"start_date": "2026-11-14T08:00:00",
"end_date":   "2026-11-15T20:00:00",
```

- `start_date` is when the first session begins and `end_date` is when the last one ends. Only classes whose `start_date` is still ahead show under Upcoming Classes.
- The times visitors read come from the `sessions` text, so keep the two in agreement.
- `payment_link_id` is the id at the end of the class's Stripe payment link (`https://book.stripe.com/<id>`).

## Before launch

- [ ] Create Google Forms for Grace Hatha Yoga and put their URLs and entry ids in `src/siteConfig.js` (they still point to the Hello Grace Yoga forms).
- [ ] Confirm `info@gracehathayoga.com` works, or change it in `src/siteConfig.js` and `public/class.json`.
- [ ] Add Instagram and Facebook handles in `src/siteConfig.js` if you have them.
- [ ] Point the `www.gracehathayoga.com` domain at GitHub Pages (`public/CNAME`).

## Deployment

Hosted on **GitHub Pages**. Every change to `main` is tested, built and published automatically by `.github/workflows/publish.yml`, usually within a few minutes. Progress and errors show in the repo's **Actions** tab. If a check fails, the live site stays as it was.

To publish again without a change, open **Actions → Publish site → Run workflow**.
