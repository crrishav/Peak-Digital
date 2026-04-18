# Peak Digital Website

Marketing website for Peak Digital, a web design agency focused on high-conversion brand and website experiences.

## Stack

- React + Vite
- React Router (`src/route.jsx`) for route definitions
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Lenis for smooth scrolling

## Project Structure

- `src/main.jsx`: application bootstrap only
- `src/route.jsx`: route configuration only
- `src/App.jsx`: homepage layout and sections
- `src/index.css`: Tailwind import and font imports

## Scripts

- `npm run dev`: start development server
- `npm run build`: create production build
- `npm run preview`: preview production build
- `npm run lint`: run ESLint

## Setup

1. Install dependencies:

	```bash
	npm install
	```

2. Start local development:

	```bash
	npm run dev
	```

3. Build for production:

	```bash
	npm run build
	```

## Notes

- Styling is Tailwind-first; legacy component CSS files were removed.
- Lenis is initialized in `App.jsx` for smooth page scrolling.
