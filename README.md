# Seyquanta Labs — 3D Website

A modern 3D animated single-page website for **Seyquanta Labs**, built with React, Three.js, and Vite.

## Color Scheme

Derived from the Seyquanta Labs logo:

| Color | Hex | Usage |
|-------|-----|-------|
| Teal | `#00d4b8` | Primary accent, glows, CTAs |
| Black | `#050505` | Background |
| White | `#ffffff` | Text |

## Features

- **3D background** — Floating logo-inspired bars, particle field, and animated rings
- **Scroll-reactive** — 3D scene responds to page scroll
- **Full content** — All sections from the provided content document
- **Responsive** — Mobile-friendly layout with collapsible navigation

## Getting Started

```bash
npm install
cp .env.example .env   # Windows: copy .env.example .env
```

Edit `.env` and set your Gmail **App Password** for `SMTP_PASS` (see [Google App Passwords](https://myaccount.google.com/apppasswords)).

Run the frontend and contact API together:

```bash
npm run dev:all
```

Or in two terminals: `npm run dev` and `npm run dev:server`.

Open [http://localhost:5173](http://localhost:5173) in your browser. Contact form submissions are sent to the address in `CONTACT_TO_EMAIL` (default: `vinujayasinghe01@gmail.com`).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── CanvasBackground.jsx   # Three.js canvas wrapper
│   ├── Scene3D.jsx            # 3D scene (particles, logo bars, rings)
│   └── Sections.jsx           # Page sections & navigation
├── data/
│   └── content.js             # Website copy from content document
├── App.jsx
├── main.jsx
└── index.css                  # Styles with logo color tokens
```

## Reference Materials

- `Seyquanta_Labs_Website_Content_260526_201054.pdf` — Website copy
- `screen.png` — Logo and brand colors
