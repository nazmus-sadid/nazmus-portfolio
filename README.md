# Nazmus Sadid — Developer Portfolio

A responsive, light-theme developer portfolio built with React 19, Vite 6, plain CSS and lucide-react icons.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

The optimized site is written to `dist/`. To preview the build locally, run `npm run preview`.

## Add a profile photo

Place your portrait at:

```text
public/images/profile.jpg
```

It will be served at `/images/profile.jpg`. If the file is missing or fails to load, the hero automatically shows a green gradient card with the `NS` initials instead. For best results, use a vertical image (4:5 ratio).

## Edit site content

All personal content lives in `src/data.js`. Edit profile details, skills, projects, research notes, timeline items, GitHub settings and section copy there — the components only read from this file. After changing content, the dev server reloads automatically.

## Notes

- Light theme only; no theme toggle or dark mode.
- GitHub stats are fetched live from the GitHub REST API and are hidden automatically if the request fails.
- The contact form opens a prefilled email in your mail app; it does not store or transmit form data.
- Motion is reduced automatically when the operating system's `prefers-reduced-motion` setting is enabled.
