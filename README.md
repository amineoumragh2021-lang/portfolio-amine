# Amine Oumragh — developer portfolio

A complete responsive portfolio built with React 19, Vite, CSS, Framer Motion and Lucide React. Editable content lives in `src/data/portfolio.js`.

## Run

```sh
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd` if script execution is restricted. The development server runs on `http://127.0.0.1:5173/` (or the next available port).

```sh
npm run build
npm run preview
```

`dist/` is the production output. No backend or environment secrets are required.

## Sections and interactions

- Floating glass navigation with active sections, keyboard focus, mobile disclosure menu and Escape handling.
- Hero with the existing personal portrait, identity panel and a neural particle sphere. The sphere is dynamically imported only above 768px. It uses lightweight 3D projection on a 2D Canvas, **not WebGL**, and pauses offscreen or when the document is hidden. A CSS sphere remains available while loading, if the chunk fails, on mobile or if Canvas is unsupported.
- A technology strip that pauses on hover and outside the viewport; static wrapping on mobile and with reduced motion.
- Asymmetric project case studies with existing concept artwork, role/challenge/solution, full feature disclosures, repository links and honest unavailable demo states. NovaSQL includes an architecture flow and clearly labeled illustrative SQL/results.
- Orbital skill tabs with arrow/Home/End keyboard navigation; native expandable skill groups on mobile.
- Education timeline using the supplied 2023–Present EMSI entry.
- Static GitHub profile and real selected repository links. No fabricated contribution graph or activity.
- Contact links, WhatsApp, an optional email form, abstract Moroccan skyline and footer.

The form validates inputs and opens the visitor's email application. It does not send or store messages. The visitor sends the prepared email themselves.

## Edit content

Use `src/data/portfolio.js` for identity, headings, profile image, skills, projects, education, URLs and contact copy. The supplied original photographs and concept artwork remain in `public/images`; the site loads compressed WebP versions from `public/images/optimized`.

Still to supply:

- A CV PDF: place it in `public/`, then set `cvUrl` to `/your-cv.pdf`. Download buttons remain disabled while empty.
- Optional project demo URLs: set each project's `demo`. Empty demos are shown as unavailable.

The original project visuals are labeled **Project interface concept**. Replace these with actual product screenshots whenever desired. No additional portrait is needed.

## Structure

```text
src/App.jsx                       Page composition
src/data/portfolio.js             Central content and URLs
src/components/
  FloatingNavigation.jsx          Navigation and section tracking
  HeroSection.jsx                 Hero and enhancement loading
  NeuralDataOrb.jsx               Lazy Canvas sphere
  TechnologyStrip.jsx             Responsive technology list
  FeaturedProjects.jsx            Case studies and query example
  CapabilitiesSystem.jsx          Skill tabs and accordions
  EducationJourney.jsx            Education timeline
  GitHubPanel.jsx                 Static public repository links
  ContactSection.jsx              Contact links and email form
  Footer.jsx                      Footer navigation
  UI.jsx                          Shared display elements
src/hooks/useAmbientMotion.js     Pointer glow and preview depth
src/styles.css                    Font and stylesheet imports
src/styles/                       Base, hero, project, panel, responsive styles
scripts/                          Local verification and image optimization
```

## Verification tools (optional, not shipped)

The application does not depend on the testing tools. Install them into the ignored `.qa` directory:

```sh
npm.cmd install --prefix .qa --no-save --package-lock=false playwright-core sharp prettier @axe-core/playwright
node scripts/verify.mjs
node scripts/audit.mjs
node scripts/check-links.mjs
```

The browser scripts use the installed Windows Chrome in headless mode. `verify.mjs` checks 1440, 1024, 768, 430 and 375px, images, overflow, anchors, external link wiring, CV/demo disabled states, keyboard controls, case disclosures, form validity, reduced motion, missing animation chunks and a browser with WebGL disabled. `audit.mjs` checks WCAG A/AA rules using axe on desktop/mobile with disclosures open. Reports and screenshots are written to `.qa/`.

To test production, run `npm.cmd run preview`, then in PowerShell:

```powershell
$env:PORTFOLIO_URL = 'http://127.0.0.1:4173/'
node scripts/verify.mjs
node scripts/audit.mjs
```

`node scripts/optimize-images.mjs` recreates the optimized assets using the preserved originals. Google Fonts use `display=swap` and system fallbacks. No new runtime packages were added during the redesign.
