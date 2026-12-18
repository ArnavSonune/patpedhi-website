# Patpedhi website (demo template)

A React + Vite frontend for a co-operative credit society (patpedhi / patsanstha).
All content is sample data. Replace it step by step as the real information arrives.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # production files in dist/
```

## Where to change things

| What | File |
|---|---|
| Society name, logo, phone, email, address, hours, social links, registration no. | `src/data/siteConfig.js` |
| Deposit schemes (cards + detail pages) | `src/data/deposits.js` |
| Loan schemes (cards + detail pages) | `src/data/loans.js` |
| Term deposit rate slabs, "effective from" date | `src/data/rates.js` |
| Home page slider | `src/data/hero.js` |
| Branches | `src/data/branches.js` |
| Board of directors, chairman's message, vision & mission | `src/data/directors.js` |
| Gallery photos | `src/data/gallery.js` |
| Download PDFs | `src/data/downloads.js` |
| Menu / button / heading text (English, Marathi) | `src/i18n/en.json`, `src/i18n/mr.json` |
| Colours and fonts (Option A: Royal Trust) | top of `src/styles/index.css` |

Text in data files can be a plain string or `{ en: '...', mr: '...' }`.
Adding a scheme = adding one object to `deposits.js` or `loans.js`; its page is created automatically.

## Images and PDFs

Put files in `public/` and point to them from the data files:

- `public/images/logo.png` → `logo: '/images/logo.png'` in siteConfig
- `public/images/directors/…`, `public/images/gallery/…`, `public/images/banners/…`
- `public/downloads/membership-form.pdf` → `file: '/downloads/membership-form.pdf'`

## Pages (hash routes)

`#home`, `#about` (`#about-vision`, `#about-board`, `#about-chairman`), `#deposits`, `#deposit-<slug>`,
`#loans`, `#loan-<slug>`, `#rates`, `#calculators` (`#calc-emi`, `#calc-fd`), `#branches`, `#gallery`,
`#download-forms`, `#contact`, `#sitemap`.

Hash routes work on any static host. To switch to clean URLs later, replace `src/lib/router.js` with react-router.

## Before going live

- Contact form: `src/pages/Contact.jsx` only shows a demo message. Connect it to an email service or backend.
- Set `demoNote: null` in `siteConfig.js`.
- Set `minify: true` in `vite.config.js` if you want smaller files.
