# Pradeep Aheri — Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). To create and preview a production build:

```bash
npm run build
npm run preview
```

If PowerShell blocks the `npm.ps1` command on Windows, use `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build` instead.

## Personalize the portfolio

Update `src/config.js`:

- Set `linkedin` and `email` when those details are ready.
- Set `resumePath` to a PDF placed in `public/` (for example, `/Pradeep-Aheri-Resume.pdf`) to enable the resume downloads.
- Set each project's `repository` only when its GitHub repository is published.

The LinkedIn and email placeholders are intentionally not fabricated. Project links and resume downloads remain inactive until configured.

## Contact form

The form validates required fields in the browser. It sends nothing until a contact endpoint is configured. Copy `.env.example` to `.env.local` and set:

```env
VITE_CONTACT_ENDPOINT=https://your-service.example/contact
```

The endpoint should accept a JSON `POST` with `name`, `email`, `subject`, and `message`, and return a successful HTTP status. For a production deployment, use a trusted form provider or your own serverless/API endpoint; do not put private API keys in `VITE_*` variables, because they are exposed in the browser.

## Deploy to Vercel

Import the repository in Vercel, keep the detected Vite settings (`npm run build`, output directory `dist`), and add `VITE_CONTACT_ENDPOINT` in the project environment variables only if a form endpoint is configured. The included `vercel.json` supports SPA route fallback. Every deployment receives a preview URL; connect a domain or use the production deployment URL for the public site.

## Push to GitHub

Create an empty repository on GitHub, then from this project directory:

```bash
git init
git add .
git commit -m "Build Pradeep Aheri portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your repository address. These commands are provided for you to run when you are ready; nothing is pushed automatically.

## Screenshots

Run the app locally and capture the browser window at a desktop viewport (for example 1440 × 1000) and a mobile viewport (for example 390 × 844). Browser developer tools' responsive device mode is suitable for the mobile capture. Scroll through the page to capture the project and contact sections separately if you want full-page coverage.
