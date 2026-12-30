# Md. Rabbi: portfolio

Personal website of Md. Rabbi, Software Engineer. Live at https://mdrabbiportfolio.vercel.app/

A static page with no runtime dependencies. Content lives in plain JavaScript files, and a small Node script writes it into `index.html`, so visitors and search engines get complete HTML.

## Edit the site

1. Change the content (see the table).
2. Run `node tools/build.mjs` (Node 20 or later, nothing to install).
3. Commit your change **and** the updated `index.html` and `sitemap.xml`. Vercel serves the files as they are and does not run the build.

| To change | Edit |
| --- | --- |
| Headline, intro, links, email, About, skills, featured projects, public repositories, jobs, education | `content/site.mjs` |
| The list of professional systems and its filters | `content/systems.mjs` |
| Page structure and section headings | `tools/page.mjs` |
| Project preview diagrams | `tools/previews.mjs` |
| Colors, type, spacing | tokens at the top of `assets/css/main.css` |
| Resume | replace `assets/documents/resume.pdf` |

Do not edit `index.html` by hand. The next build overwrites it.

## Preview locally

```bash
node tools/serve.mjs
```

Then open http://localhost:5173. This also runs the contact function.

## Structure

```text
content/            What the site says
tools/              build.mjs, page templates, local server
api/contact.mjs     Vercel Function that emails contact messages
assets/css/main.css Design tokens and all styles, dark and light
assets/js/          One small module per feature, started by main.js
assets/images/      Favicon, touch icon, social preview image
index.html          Generated
```

## Contact form

Until email is configured, the form checks the fields and opens the visitor's email app with the message filled in. The button says so.

To send messages directly from the page:

1. Create an account at [Resend](https://resend.com), verify a sending domain and create an API key.
2. In Vercel, open Project Settings, Environment Variables, and add:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the API key |
   | `CONTACT_TO` | the address that receives messages |
   | `CONTACT_FROM` | a sender on the verified domain, such as `Portfolio <contact@example.com>` |

3. In `content/site.mjs`, set `contact.endpoint` to `'/api/contact'`, then build, commit and deploy.

The function checks every field, limits lengths, rejects requests from other sites and ignores bots that fill in a hidden field. It has no rate limit of its own. If spam becomes a problem, add a rate-limit rule for `/api/contact` in the Vercel Firewall.

## GitHub section

The repositories are part of the page. The browser then asks the public GitHub API for update dates and any newer repositories, and keeps the answer for an hour. If GitHub cannot be reached, the list stays and a short note explains why dates are missing.

## Theme

Dark is the default. The visitor's choice is saved in `localStorage` under `theme`.

## Confidentiality

Project descriptions do not name clients. Do not add client names, customer data, internal URLs, credentials, employer source code or confidential screenshots.
