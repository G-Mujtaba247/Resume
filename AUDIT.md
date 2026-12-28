# Portfolio Audit

## Phase 0: Audit findings

### Project structure
- Confirmed: this is a single-root Vite + React project. `package.json` is at the repository root.
- No nested `.git` directory or duplicate project copy was found.
- Framework: React 19, Vite 8, Tailwind CSS 4, Framer Motion is not installed or used.
- The app is a single-page hash-navigation site; it does not use a client-side router.
- Portfolio content is currently hard-coded in component files rather than read from `src/data/portfolioData.js`. The shared data file now contains personal/contact/resume facts used across components.
- Contact integration: EmailJS via `@emailjs/browser`.
- GitHub Actions workflows are not present.

### Build findings
- Baseline `npm run lint` passed.
- Baseline `npm run build` passed and generated `dist/`.
- Vite had no explicit `base: "/"`, so it was added for Vercel.
- The profile image reference used a relative path in the hero. It now uses `import.meta.env.BASE_URL`.
- The existing resume PDF is present at `public/Ghulam-Mujtaba-Resume.pdf` and passed a PDF header check. It does not need to be regenerated.
- Mark: `Ghulam-Mujtaba-Resume.pdf` **needs owner review before publishing**.

### UI and content findings
- Tailwind and CSS custom properties had overlapping tokens. The shared CSS variables and Tailwind config are now aligned around one brand palette and font family.
- About, Navbar, Hero, Skills, Experience, Education, Projects, Contact, and Footer already had dark/light variants but used inconsistent cards and labels.
- Project live-demo URLs previously duplicated GitHub repository URLs. They are now hidden until verified live URLs are available.
- Generic or unverifiable copy remains in the existing portfolio: years of experience, completed-project count, uptime/satisfaction claims, company names, education institutions, and role metrics.
- Generic Unsplash imagery was present in About and project cards. It is decorative stock imagery, not a verified screenshot or portrait.
- Project filtering has been added. Each project is known to the code as static data.

### Accessibility findings
- A skip link was added.
- Navbar mobile controls include `aria-expanded` and `aria-controls`; active links use `aria-current`.
- EmailJS form fields have labels, inline validation, `aria-invalid`, and error descriptions.
- Skill progress indicators expose semantic values.
- Interactive controls need ongoing contrast and keyboard testing in both themes.
- The remote Google Fonts request does not block local rendering; fonts may fall back if unavailable.

### Accessibility gaps still requiring browser QA
- Verify visible focus contrast at 360px, 768px, 1280px, and wide viewports.
- Verify mobile menu scrolling and closing behavior on small screens.
- Verify all decorative SVGs remain hidden from screen readers or have labels.
- Verify the reduced-motion media query in a real browser.

## Changes made

### Phase 1: Vercel readiness
- Set Vite `base` to `/`.
- Added `import.meta.env.BASE_URL` profile image handling.
- Added `.vercel` to `.gitignore`; `node_modules`, `dist`, `.env`, and `.env.local` coverage remains.
- Centralized public EmailJS browser configuration and retained direct-email fallback for missing variables.
- Updated `.env.example` and README with Vite/Vercel environment and build instructions.
- No `vercel.json` rewrite was added because the app uses hash navigation and has no client-side routes.

### Phase 2: Resume feature
- Retained `public/Ghulam-Mujtaba-Resume.pdf`.
- Added `personalInfo.resumeUrl` as the resume link source.
- Added resume download links to the Hero, Navbar desktop/mobile menu, About, and Footer.
- Resume links use `download`, `target="_blank"`, `rel="noopener noreferrer"`, and a PDF-specific accessible label.
- Every resume link is rendered only when `personalInfo.resumeUrl` is truthy.

### Phase 3: Design system
- Consolidated Tailwind radius, shadow, timing, and font settings.
- Consolidated CSS variables for light/dark surfaces, ink, borders, brand, semantic states, spacing, radius, shadows, z-index, breakpoints, and motion.
- Standardized the interface on one Plus Jakarta Sans font family.
- Retained existing brand colors.

### Phase 4: Components and UX
- Added a skip link and consistent main landmark.
- Kept active-section navigation and Escape handling for the mobile menu.
- Added project category filters and a no-match state.
- Removed verified-live-demo presentation from projects until real deployed URLs are available.
- Improved direct-email and missing-EmailJS configuration handling.
- Preserved contact validation, loading, success, API error, and toast/alert feedback patterns.
- Added mobile, tablet, desktop, and wide layout improvements.

### Phase 5: Content and metadata
- Added page title, description, Open Graph, Twitter card metadata, theme color, and favicon.
- Replaced hard-coded contact details in the contact and hero surfaces with `personalInfo`.
- Added accessible names and linked form errors.
- Retained reduced-motion handling.

## Files touched
- `.gitignore`
- `.env.example`
- `README.md`
- `AUDIT.md`
- `index.html`
- `tailwind.config.js`
- `vite.config.js`
- `src/App.jsx`
- `src/index.css`
- `src/data/portfolioData.js`
- `src/components/Navbar.jsx`
- `src/components/Header.jsx`
- `src/components/About.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`
- `src/components/Projects.jsx`

## Remaining issues needing owner input
- Review `public/Ghulam-Mujtaba-Resume.pdf` before publishing.
- Verify work history, employer names, education institutions, and dates.
- Verify experience metrics, project counts, satisfaction/uptime claims, and skill percentages.
- Replace project live-demo links only with verified deployed URLs.
- Run a live EmailJS send test after setting Vercel environment variables.
- Replace or approve decorative Unsplash/stock project imagery and confirm the profile image is the preferred published portrait.

## Verification
- `npm run lint` - passed
- `npm run build` - passed
- `npm run preview` - passed at `http://127.0.0.1:4173/`
- Resume PDF - HTTP 200, `application/pdf`, 2045 bytes
- Direct-download behavior - configured with `download` and `target="_blank"`
- 360px, 768px, 1280px, and wide viewport browser QA remains recommended

## Git and deployment status
- Implementation branch: `feat/ui-polish-resume-vercel`
- No changes are being merged into `main`.
