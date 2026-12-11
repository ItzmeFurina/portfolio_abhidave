# Abhidave Tan — Developer Portfolio

A responsive personal portfolio built with React and Vite. It presents Abhidave's education, technical skills, academic and personal projects, certifications, and internship contact information.

## Source structure

- `src/App.jsx` composes the page from its sections.
- `src/data/portfolio.js` contains editable profile, education, skills, projects, and certificate content.
- `src/components/` holds reusable UI such as the navigation, cards, contact form, and detail dialog.
- `src/sections/` contains the portfolio's independently rendered page sections.
- `src/hooks/` contains the theme and scroll-reveal behavior.
- `src/styles/` keeps shared and section-specific stylesheets; `src/App.css` imports them.

To update portfolio content, edit `src/data/portfolio.js`. To adjust a section's layout, edit its component in `src/sections/` and matching stylesheet in `src/styles/`.

## Run locally

```sh
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the Vite development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

The contact form opens a prefilled email draft in the visitor's default email app. Project and certificate detail dialogs clearly identify repository links, certificate images, and verification URLs that have not been supplied.
