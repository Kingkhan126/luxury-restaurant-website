# Noir & Ember Restaurant Website

A premium modern restaurant landing page built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React icons.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. By default Vite uses `http://localhost:5173/`.

## Build

```bash
npm run build
npm run preview
```

## Folder Structure

```text
src/
  components/        Reusable page sections and UI blocks
  data/              Navigation, dishes, services, gallery, contact, and review content
  utils/             Shared Framer Motion animation variants
  App.tsx            Page composition
  main.tsx           React entry point
  styles.css         Tailwind import and global styles
```

## Deploy Free on Vercel

1. Push this project to GitHub.
2. Go to Vercel and choose **Add New Project**.
3. Import the GitHub repository.
4. Keep the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**.
