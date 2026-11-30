# Rookiezz Solutions website

The company website, built with Next.js, React and Tailwind CSS. Design rules live in `design-taste/design-taste.md`.

## Everyday commands

| What | Command |
| --- | --- |
| Install | `npm install` |
| Run locally at http://localhost:3000 | `npm run dev` |
| Build for production | `npm run build` |
| Browser tests (Playwright) | `npm test` |

## Where things are

- `src/content/site.ts`: all the text, contact details and testimonials. Change words here.
- `src/components/`: the page sections (header, hero, services, Odoo, process, testimonials, contact, footer).
- `src/app/globals.css`: brand colours and fonts.
- `tests/`: Playwright tests.
- `wordpress/`: the earlier hero block for the old WordPress site, kept for reference.
