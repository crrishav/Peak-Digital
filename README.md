# Peak Digital Website

Marketing site for Peak Digital, built for fast loading, clean routing, and Tailwind-first UI development.

## Tech Stack

- React 19 + Vite 7
- React Router for route management
- Tailwind CSS v4 via @tailwindcss/vite
- Lenis for smooth scrolling behavior

## Key Files

- src/main.jsx: app bootstrap and router mount
- src/route.jsx: route definitions
- src/App.jsx: homepage sections and Lenis init
- src/index.css: Tailwind import and global styles

## Available Scripts

- npm run dev: run local dev server
- npm run build: create production build
- npm run preview: preview production output
- npm run lint: run ESLint checks

## Quick Start

~~~bash
npm install
npm run dev
~~~

## Build and Preview

~~~bash
npm run build
npm run preview
~~~

## Development Notes

- Styling is Tailwind-first; avoid adding separate component CSS unless required.
- Keep routing logic in src/route.jsx and UI composition in page/component files.
- Smooth scrolling is managed in src/App.jsx through Lenis setup.
