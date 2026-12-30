# Mawsool redesign (React + Vite + Tailwind)

A redesign concept for the Mawsool homepage by Abdur Rahman. Not affiliated with Mawsool. The Mawsool logo and client logos belong to their owners.

## Run it

Windows: unzip the folder, then double-click `start.bat`.

Or in a terminal:

```
npm install
npm run dev
```

It opens http://localhost:5173. You need Node.js 22.12 or newer.

## Where things are

- `src/components/Icon.jsx`: every icon, from Hugeicons (free set)
- `src/components`: navbar, hero, email form, client logos
- `src/dashboard`: the clickable dashboard
- `src/lib/leads.js`: sample leads, filters and the AI query matching
- `src/index.css`: colors, fonts, animations

## Connect before launch

- Nav links in `Navbar.jsx` point to `#`
- The email form in `EmailCta.jsx` checks the email but sends it nowhere
- Dashboard data is sample data, and the AI query is a simple word match

## One-file version

`npm run build -- --mode single` creates `dist-single/index.html`.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
