# Muhamedali Halili Portfolio

## Installation

npm ci

## Development

npm run dev

## Build

npm run build

## Preview

npm run preview

---

## Where to change things

| What | File |
| --- | --- |
| Name, email, GitHub, location | `src/data/projects.ts` → `profile` |
| Project links, titles, descriptions, project focus, tech tags | `src/data/projects.ts` → `projects` |
| Skills | `src/data/projects.ts` → `skills` |
| Accent color | `tailwind.config.js` → `colors.accent` (also `#8b9cff` in `src/index.css` focus/selection styles and `public/favicon.svg`) |
| Page title, description, Open Graph | `index.html` |
| Hero text and "10+ Projects" | `src/components/Hero.tsx` |
| About text | `src/components/About.tsx` |
| Stats | `src/components/Experience.tsx` |
| Contact heading and text | `src/components/Contact.tsx` |

## Project previews

The project cards use a built-in browser mock-up (`src/components/ProjectPreview.tsx`) so the site has no
external image dependencies. To use real screenshots, put images in `public/` and replace the
`<ProjectPreview />` in `src/components/ProjectCard.tsx` with an `<img loading="lazy" alt="..." />`.

## Stack

React 18, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React.
