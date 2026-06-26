# Teczo Softwares Redesign (React + TypeScript + Tailwind v4)

This project recreates and redesigns the Teczo Softwares website with a modern multi-page React architecture, stronger SEO foundations, and improved visual polish.

## Confirmed Product Decisions

- Styling: Tailwind CSS v4
- Architecture: Multi-page with React Router
- Language: React + TypeScript (.tsx)

## Current Progress Status

### Completed

- Vite + React + TypeScript project baseline
- Tailwind v4 setup through Vite plugin
- React Router multi-page routing in `src/App.tsx`
- Core shared structure in `src/components`:
  - `Layout.tsx`
  - `Navbar.tsx`
  - `Footer.tsx`
  - `SEO.tsx`
  - `Loader.tsx`
  - `ui/SpotlightCard.tsx`
- Page-level route views in `src/pages`:
  - `Home.tsx`
  - `About.tsx`
  - `Services.tsx`
  - `Impact.tsx`
  - `Contact.tsx`
  - `Privacy.tsx`
  - `Terms.tsx`
- Utility hooks:
  - `useMousePosition.ts`
  - `useScrollReveal.ts`
- Theme context toggle support via `ThemeContext.tsx`
- Base SEO tags and social metadata in `index.html`

### Verified

- TypeScript diagnostics: clean (no current compile errors)
- Production build command: `npm run build`

## Quick Start

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Deploy On Netlify

This project is already prepared for Netlify with `netlify.toml`.

1. Push the repository to GitHub if it is not already pushed.
2. In Netlify, choose "Add new site" and connect the GitHub repository.
3. Use these build settings:
  - Build command: `npm run build`
  - Publish directory: `dist`
4. Deploy the site.

The redirect in `netlify.toml` ensures React Router routes like `/about` and `/services` keep working on page refresh.

## Folder Structure

```text
src/
  assets/
  components/
    ui/
      SpotlightCard.tsx
    Footer.tsx
    Layout.tsx
    Loader.tsx
    Navbar.tsx
    ScrollToTop.tsx
    SEO.tsx
  context/
    ThemeContext.tsx
  hooks/
    useMousePosition.ts
    useScrollReveal.ts
  pages/
    About.tsx
    Contact.tsx
    Home.tsx
    Impact.tsx
    Privacy.tsx
    Services.tsx
    Terms.tsx
  App.tsx
  index.css
  main.tsx
```

## Audit Notes

Detailed website audit findings are documented in [docs/teczosoftwares-audit.md](docs/teczosoftwares-audit.md).

Full project documentation, including design and SEO comparison notes, is available in [docs/project-documentation.md](docs/project-documentation.md).

## Next Milestones

- Split homepage blocks into reusable `sections/` components (Hero, Services, Achievements, Testimonials, CTA)
- Add richer JSON-LD types (Organization + LocalBusiness + Service)
- Improve heading hierarchy consistency across all pages
- Add performance pass (image optimization, lazy loading, reduced layout shifts)
- Create visual regression checklist for desktop/tablet/mobile
