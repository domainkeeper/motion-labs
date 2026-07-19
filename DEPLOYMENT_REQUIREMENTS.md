# Motion Labs Deployment Requirements

## Runtime

- Node.js 20 or newer recommended
- npm

## Install

```bash
npm install
```

## Main Libraries Used

- React
- React DOM
- Vite
- GSAP
- GSAP ScrollTrigger
- Lenis
- @fontsource/inter
- @fontsource/bebas-neue

## Package Dependencies

These are already listed in `package.json`:

```json
{
  "@fontsource/bebas-neue": "^5.3.0",
  "@fontsource/inter": "^5.3.0",
  "geist": "^1.7.2",
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "lucide-react": "^1.25.0",
  "react": "^19.2.7",
  "react-dom": "^19.2.7"
}
```

## Build

```bash
npm run build
```

## Preview Locally

```bash
npm run preview
```

## Deploy Settings

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Notes

- `lucide-react` and `geist` are installed, but the current scanned source files do not import them.
- Fonts are bundled through `@fontsource`, so no Google Fonts link is required for deployment.
