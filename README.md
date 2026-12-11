# Kanimozhi Balaji — Developer Portfolio

A responsive single-page portfolio built with React, JavaScript, Vite, Tailwind CSS v4, Framer Motion and Lucide React.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Personalise before publishing
1. Add your final resume PDF at `public/Kanimozhi-Resume.pdf`. The Download Resume button points to this filename.
2. Verify all project contribution descriptions and employment dates before publishing.
3. Add project demo URLs in `src/data/portfolio.js` where marked.
4. Replace the FinTrack GitHub URL if your repository URL changes.
5. Update contact details in `src/data/portfolio.js` if needed.

## GitHub Pages
This project uses Vite's relative base (`./`). Build with `npm run build`, then deploy the `dist` folder using GitHub Pages or a GitHub Actions workflow. For a project repository named `kanimozhi-portfolio`, the relative base works for the repository subpath. Configure the Pages source to GitHub Actions and publish `dist`.

## Notes
- Theme preference is stored in localStorage.
- The contact section uses a `mailto:` link; no backend is required.
- No portfolio website URL is claimed until you deploy the project.
