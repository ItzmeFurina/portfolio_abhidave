# Abhidave Tan — Developer Portfolio

A responsive personal portfolio built with React and Vite. It presents Abhidave's education, technical skills, academic and personal projects, certifications, and internship contact information.

## Source structure

- `src/App.jsx` composes the page from its sections.
- `src/data/portfolio.js` contains editable profile, education, skills, and project content; certificates are in `src/data/certificates.js`.
- `src/components/` holds reusable UI such as the navigation, cards, Lhaira assistant, and detail dialog.
- `src/sections/` contains the portfolio's independently rendered page sections.
- `src/hooks/` contains the theme and scroll-reveal behavior.
- `src/styles/` keeps shared and section-specific stylesheets; `src/App.css` imports them.
- `api/chat.js` and `server/assistant-chat.js` provide Lhaira's server-side AI endpoint.

To update portfolio content, edit `src/data/portfolio.js`. To adjust a section's layout, edit its component in `src/sections/` and matching stylesheet in `src/styles/`.

## Run locally

```powershell
npm.cmd install
# Create or edit .env.local with GEMINI_API_KEY and GEMINI_MODEL.
npm.cmd run dev
```

Create a key in [Google AI Studio](https://aistudio.google.com/api-keys) and add it as `GEMINI_API_KEY` in `.env.local`; `GEMINI_MODEL` defaults to `gemini-4-hydrogen`. On quota, timeout, or temporary provider errors, the server tries Gemini 3.8 Flash, Gemini 3.6 Flash, Gemini 3.5 Flash-Lite, Gemini 3.1 Flash-Lite, and Gemini 3 Flash Preview in order. It only uses these free-tier models; quotas and model access are still project-specific, so wait for reset if all are exhausted. Limits and free-tier availability can change. Google may use unpaid-tier prompts and responses to improve its services. The chat displays a notice; visitors should not submit private information. See Google's [pricing](https://aistudio.google.com/docs/pricing) and [terms](https://aistudio.google.com/docs/terms). The Vite development server exposes the same `/api/chat` handler used in production. For Vercel, add `GEMINI_API_KEY` as a server-side environment variable. Do not commit `.env.local` or expose the key in frontend code.

## Available scripts

- `npm.cmd run dev` — start the Vite development server
- `npm.cmd run build` — create a production build in `dist/`
- `npm.cmd run preview` — preview the production build
- `npm.cmd run lint` — run ESLint

Project and certificate detail dialogs clearly identify repository links, certificate images, and verification URLs that have not been supplied.
