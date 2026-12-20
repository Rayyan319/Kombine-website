# Kombine Website

The website for Kombine, a creative and marketing studio that handles social media, creative content and paid advertising for food and hospitality, real estate, SaaS and ecommerce brands.

Built from scratch with plain HTML, CSS and JavaScript, no framework, so it loads fast and runs on basic shared hosting.

## Pages
| Page | What it does |
|---|---|
| Home (`index.html`) | Hero, selected projects, results counters (revenue generated, engagement, followers) and the studio's approach |
| About (`about.html`) | Who Kombine is and how the team works |
| Services (`services.html`) | Social media, creative content, paid advertising and the other services, each with a link to start a conversation |
| Industries (`industries.html`) | How the approach changes for food and hospitality, real estate, SaaS and ecommerce |
| Case Studies (`case_studies.html`) | Client projects, loaded from data in `case_studies.js` |
| Contact (`contact.html`) | Enquiry form and direct contact details |

## How it is built
- **Shared header and footer.** `components/header.html` and `components/footer.html` are loaded into every page by `script.js`, so a change to the menu or footer is made once.
- **Case studies as data.** Each project lives as an entry in `case_studies.js` and the page is built from it, so adding a project does not mean editing HTML.
- **Contact form handler** (`api/contact.php`). Takes both site forms, validates and cleans the input, blocks header injection, rate-limits to 5 submissions per IP every 15 minutes, catches bots with a hidden honeypot field, saves each lead and emails it to the team. It runs on any PHP hosting plan.
- **Per-page stylesheets** on top of a shared `style.css`.

## Structure
```
index.html, about.html, services.html, industries.html, case_studies.html, contact.html
style.css + one stylesheet per page
script.js              shared header/footer loading, counters, form submission
case_studies.js        case study data and rendering
components/            header.html, footer.html
api/contact.php        contact form handler
assets/                images, icons and logos
```

## Run it locally
Open `index.html` through a local server (the header and footer are loaded with `fetch`, which browsers block on `file://`):
```bash
python -m http.server 8000
```
Then visit http://localhost:8000. The contact form needs a PHP server to send mail.

## Stack
HTML · CSS · JavaScript · PHP
