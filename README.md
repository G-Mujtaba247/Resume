# Ghulam Mujtaba Portfolio

A responsive Vite + React portfolio for Ghulam Mujtaba, a MERN stack developer. It includes a dark/light theme, experience and education timelines, skills, project filters, contact form, and a downloadable resume.

## Features

- Responsive single-page portfolio layout
- Dark and light mode support
- Animated hero, cards, and timeline sections
- Project showcase with GitHub links
- Contact form with interactive client-side validation
- Tailwind-based design system
- Downloadable resume

## Run locally

```bash
npm ci
npm run dev
```

Production build and preview:

```bash
npm run build
npm run preview
```

The deploy artifact is `dist/`.

## Project structure

- src/components: page sections and reusable UI blocks
- src/context: theme management
- src/index.css: theme variables and shared utility classes
- public: static assets such as images and icons

## Contact form setup

The contact form sends messages through EmailJS. Copy `.env.example` to `.env.local` and set the service ID, template ID, and public key from your EmailJS account. Restart the Vite dev server after changing environment variables.

Configure the EmailJS template to use `{{from_name}}`, `{{reply_to}}`, and `{{message}}`, and set the recipient in the EmailJS dashboard. `VITE_` values are included in the browser bundle, so only use the EmailJS public key here; never put a private key or access token in a `VITE_` variable.

Required Vite environment variables:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

If a variable is missing, the contact form remains visible with a friendly fallback directing visitors to email Ghulam directly.

## Deploy to Vercel

This is a single-root Vite project. Import the repository in Vercel and use the Vite preset:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`

Add the three `VITE_EMAILJS_*` variables in **Vercel Project Settings > Environment Variables**, then redeploy. A redeployment is required after environment variables are added or changed.

The app uses hash navigation rather than client-side routes, so no `vercel.json` rewrite is required.

## Resume

The resume is kept outside the JavaScript bundle at `public/Ghulam-Mujtaba-Resume.pdf`. Its shared URL is `personalInfo.resumeUrl` in `src/data/portfolioData.js`. If the URL is empty, resume buttons are hidden.

## Notes

This project is designed to present a developer portfolio and can be customized with your own bio, projects, and social links.
