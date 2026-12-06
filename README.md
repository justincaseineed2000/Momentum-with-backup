# Momentum — Study Companion

This archive contains the original Momentum project plus the minimum missing project scaffolding needed to run its React/TypeScript source.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the URL printed by Vite (the React application is served from `/app.html`).

## Production build
```bash
npm run build
npm run preview
```

## Important preservation note
The files supplied in the original ZIP were retained without editing. The setup files, React entry point, shared UI primitives, and utility helper were added because the archive did not include them. The original `index.html` is kept as-is; the completed React app uses the additional `app.html` entry point.

## Optional Firebase cloud sync
The project includes Firebase integration. Add the Firebase configuration values expected by `src/lib/firebase.ts` to your deployment environment before enabling cloud features. Local features work without Firebase configuration.
