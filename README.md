# Ghulam Mujtaba Portfolio

A modern Vite + React portfolio website for a MERN Stack developer. The site highlights experience, projects, technical skills, education, and contact details in a polished dark/light theme layout.

## Features

- Responsive single-page portfolio layout
- Dark and light mode support
- Animated hero, cards, and timeline sections
- Project showcase with GitHub links
- Contact form with interactive client-side validation
- Tailwind-based design system

## Run locally

1. Install dependencies:
   npm install
2. Start the app in development mode:
   npm run dev
3. Build for production:
   npm run build
4. Preview the production build:
   npm run preview

## Project structure

- src/components: page sections and reusable UI blocks
- src/context: theme management
- src/index.css: theme variables and shared utility classes
- public: static assets such as images and icons

## Contact form setup

The contact form sends messages through EmailJS. Copy `.env.example` to `.env.local` and set the service ID, template ID, and public key from your EmailJS account. Restart the Vite dev server after changing environment variables.

Configure the EmailJS template to use `{{from_name}}`, `{{reply_to}}`, and `{{message}}`, and set the recipient in the EmailJS dashboard. `VITE_` values are included in the browser bundle, so only use the EmailJS public key here; never put a private key or access token in a `VITE_` variable.

## Notes

This project is designed to present a developer portfolio and can be customized with your own bio, projects, and social links.
