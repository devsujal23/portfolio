# Sujal — Portfolio

A personal portfolio site built with Vite, React, and Tailwind CSS. Includes light/dark theme,
Home / About / Experience / Projects / Blog / Contact sections, and two photo spots.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Add your photos

Replace these two placeholder files with your real photos (keep the same filenames, or
update the `src` paths in the components below):

- `public/images/profile-1.svg` → used in the **Hero** section (`src/components/Hero.jsx`)
- `public/images/profile-2.svg` → used in the **About** section (`src/components/About.jsx`)

Use `.jpg`, `.png`, or `.webp` files — just update the file extension in the `src="/images/..."`
line in each component to match.

## Edit your content

Almost everything text-based — your name, role, bio, experience, projects, blog posts, email,
phone, and address — lives in one file:

```
src/data/content.js
```

Edit that file and the whole site updates automatically. Your contact details are already filled in:

- Email: devsujal23@gmail.com
- Phone: +977 974-1682-990
- Address: Lalitpur, Lubhu, Nepal

## Theme

The theme toggle (sun/moon icon, top right) switches between light and dark mode and remembers
the visitor's choice using `localStorage`. It also respects the visitor's system preference on
first visit.

## Structure

```
src/
  components/   Navbar, Hero, About, Experience, Projects, Blog, Contact, Footer
  context/      ThemeContext.jsx — light/dark theme state
  data/         content.js — all editable site content
  index.css     Tailwind + base styles
  App.jsx       Page layout
public/images/  Your photos + favicon
```

## Deploy

This is a static site after `npm run build` (output in `dist/`). It deploys as-is to Vercel,
Netlify, GitHub Pages, or any static host.
