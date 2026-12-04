# Stefan Luciano Kencana — Portfolio

A terminal / IDE themed software engineer portfolio built with Vite, React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production build is written to `dist/`, ready to deploy to any static host (Vercel, Netlify, GitHub Pages, etc).

## Structure

- `src/data.ts` — all editable content: name, skills, experience, projects
- `src/components/` — one component per section (Hero, About, Skills, Experience, Projects, Contact, CommandPalette, Footer, TitleBar)
- `src/hooks/` — scroll reveal and active-section tracking hooks
- `tailwind.config.ts` — the color palette and font families used throughout

## Things to personalize

- Replace the email, GitHub, and LinkedIn placeholders in `src/components/Contact.tsx` and `src/components/CommandPalette.tsx`
- Point the resume link and social links in `src/components/Hero.tsx` at real URLs
- Edit `src/data.ts` for your real skills, experience, and projects
