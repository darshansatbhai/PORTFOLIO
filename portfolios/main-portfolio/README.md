# Darshan Satbhai — Portfolio

Personal portfolio of Darshan Satbhai, a creative developer working with AI-augmented workflows, React frontends, and cross-platform Flutter apps. Projects include WinDeck (desktop control suite), Echo Music (music client), and more.

Live site: https://www.daarshannexaa.in/

## Tech Stack

**Core:** React 19 · Vite 7 · React Router 7
**Animation:** Framer Motion · Lenis smooth scroll · react-parallax-tilt
**UI:** lucide-react · react-icons · canvas-confetti · page-mascot
**Contact form:** External API (`VITE_API_URL`)

## Getting Started

```bash
git clone <repo-url>
cd PORTFOLIO
npm install
npm run dev
```

Open http://127.0.0.1:5173 in the browser.

### Scripts

| Command           | What it does              |
| ----------------- | ------------------------- |
| `npm run dev`     | Start the dev server      |
| `npm run build`   | Build for production      |
| `npm run preview` | Preview the built site    |
| `npm run lint`    | Run ESLint                |

### Environment Variables

```bash
cp .env.example .env
```

Fill in `.env`:

- `VITE_API_URL` — base URL of the contact form API. Leave it empty to use the local dev proxy (`/api` → `http://localhost:5000`).

## Project Structure

```
PORTFOLIO/
├─ public/              # Static files (resume, project images)
├─ src/
│  ├─ App.jsx           # Routes and app shell
│  ├─ main.jsx          # Entry point
│  ├─ pages/            # Route pages (Home, About, Projects, Contact, NotFound)
│  ├─ components/       # Reusable UI components
│  ├─ hooks/            # Custom React hooks
│  ├─ context/          # React context providers
│  ├─ styles/           # Design tokens and global styles
│  ├─ utils/            # Helper functions
│  └─ assets/           # Bundled assets
├─ index.html
├─ vite.config.js
├─ vercel.json          # Vercel deploy config
├─ eslint.config.js
└─ package.json
```

Routes: `/`, `/about`, `/projects`, `/contact`. Unknown paths show the NotFound page.

## Features

- Framer Motion page transitions
- Spotlight mouse tracking effect
- Cipher text reveal animation
- Parallax scrolling background
- Mac-style dock
- Dynamic Island
- Command palette
- Matrix rain background
- GitHub stats from the GitHub API
- Buy Me a Coffee button
- Contact form (external API)

## Deployment

Frontend deploys to Vercel with `npm run build`. Output folder is `dist/`.

---

Built with AI-augmented workflows and a lot of caffeine.
