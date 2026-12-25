# WIFEBUN.exe

A personal, mobile-first interactive Christmas love website made by Muhsen for Zakyra.

## What this is

A small pink scrapbook-world guided by a tiny ASCII bunny. It includes:
- An intro scene with the bunny
- A date puzzle (unlock: the day you first met)
- A pastel Christmas tree reveal
- Memory scrapbook pages (nails photo, two portraits, Discord stats, nightly calls, Code Geass, Mocha & Milk)
- A love calculator that overflows to infinity
- Domino's cameo
- The final love letter (shown exactly as written)
- A replayable ending screen

## Tech

- React + Vite
- Tailwind CSS (configured) + custom CSS
- Framer Motion (`framer-motion`)
- JavaScript

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build:
   ```bash
   npm run preview
   ```

## Deploy (Vercel)

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

This project includes a `vercel.json` for a static Vite deployment.

## Add your personal assets

The site works without media files (it shows gentle fallback placeholders), but for the full experience add these files:

### Required personal photos (4)
Place in `public/assets/images/`:

- `kyra-nails.png` — the first thing Muhsen ever saw (nails photo)
- `kyra-photo-1.png` — first photo Muhsen fell in love with
- `kyra-photo-2.png` — second photo Muhsen fell in love with
- `domino.webp` — Domino the guinea pig

> Use the real photos. Do not replace them with generated or stock images.

### Optional images (Code Geass chapter)
Place in `public/assets/images/` (only if you have properly licensed or user-provided images):

- `lelouch.jpg`
- `cc.jpg`

If these are missing, the chapter still works and shows a soft placeholder slot.

### Optional GIFs (Mocha & Milk chapter)
Place in `public/assets/gifs/` (properly licensed or user-provided GIFs):

- `mocha-milk-hug.gif`
- `mocha-milk-kiss.gif`
- `mocha-milk-cuddle.gif`
- `mocha-milk-playful.gif`

If these are missing, the cards still work and show a soft placeholder slot.

### Optional music
Place in `public/assets/audio/`:

- `christmas.mp3` — a gentle, original or properly licensed Christmas instrumental

Music starts after the puzzle is unlocked (user gesture) and can be muted/unmuted. If the file is missing, the site still works and the music button shows as unavailable.

## Notes

- Mobile-first, portrait-first layout.
- No emojis are used in the interface.
- The love letter is displayed exactly as provided.
- The date puzzle accepts common formats for **November 4, 2026** (including `11/04/2026`, `04/11/2026`, `Nov 4th 2026`, `2026-11-04`, etc.).
- The nightly call counter is calculated from **November 7, 2026** (inclusive) using the viewer's local calendar date.
- Discord stats are historical counts provided in the project content (not live Discord data).

## Project structure

```text
public/
  assets/
    audio/        # christmas.mp3 (optional)
    gifs/         # mocha & milk gifs (optional)
    images/       # personal photos
  favicon.svg
src/
  components/
    Anime/
    Bears/
    Bunny/
    Calculator/
    Christmas/
    Discord/
    Domino/
    Finale/
    Intro/
    Letter/
    Password/
    Scrapbook/
  data/
  styles/
  App.jsx
  main.jsx
```