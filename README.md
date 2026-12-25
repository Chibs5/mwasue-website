# MWASUE Investment Limited: catering website

![MWASUE Investment Limited](./public/mwasue-logo.svg)

The website of MWASUE Investment Limited, a catering company in the Copperbelt region of Zambia. It presents the services, team and gallery, and takes quote requests.

**Live website:** [https://mwasue.netlify.app/](https://mwasue.netlify.app/)

## Tech stack

- [Astro](https://astro.build) 7, built as a static site
- Tailwind CSS 4
- EmailJS for the quote form
- Lucide icons; Fraunces and Inter fonts, served from the site itself
- Hosted on Netlify

## Getting started

Needs Node.js 22.23.4 or newer.

```bash
git clone https://github.com/Chibs5/mwasue-website.git
cd mwasue-website
npm install
npm run dev
```

The development server starts at `http://localhost:4321`.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Type and template checks |

## Where things live

```
src/
├── data/         Site text: contacts, services, team, values, FAQs, gallery
├── pages/        One file per page
├── components/   Header, footer, cards, pop-ups, quote form
├── layouts/      Shared page shell
├── styles/       Colours, fonts and shared styles
└── assets/       Photos (resized automatically at build time)
```

To change wording, prices or contact details, edit the files in `src/data/`.

## Quote form

The form sends through EmailJS. The service, template and public key IDs are at the top of the script in `src/components/QuoteForm.astro`. The email template expects these variables:

```
{{to_name}} {{from_name}} {{from_email}} {{from_phone}}
{{event_type}} {{event_date}} {{guest_count}} {{location}}
{{cuisine_style}} {{chaffing_dish}} {{service_staff}}
{{setup_cleanup}} {{dietary_requirements}} {{budget_range}}
{{additional_notes}} {{message}}
```

## Deployment

Netlify reads its build settings from `netlify.toml`.

## Contact

- **Phone:** +260965994659
- **WhatsApp:** +260970445730
- **Email:** mwasueinvestmentltd@gmail.com
- **Website issues:** open an issue in this repository

## License

Copyright (c) 2025 MWASUE Investment Limited. All rights reserved. See [LICENSE.txt](./LICENSE.txt).
