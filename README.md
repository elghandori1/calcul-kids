# Calcul Kids 🧮

A fun, free mental-math game for children aged 5 to 10, in **English** and **French**.
Kids pick an operation (+ − × ÷ or a mix) and a level, answer 10 questions with 3 hearts
and a timer, then win up to 3 stars and collect stickers.

Built with **Next.js 16** (App Router, Cache Components), **React 19**, **TypeScript** and **Tailwind CSS 4**.

## Features

- 🎮 **3 levels**: 🐣 Easy (within 10, answer buttons + pictures to count), 🐯 Medium (within 20, tables to 10), 🚀 Hard (up to 100, tables to 12)
- ✅ **Correct math**: subtraction is never negative, division is always exact, no repeated questions in a round
- ❤️ 3 hearts, a timer per question, streaks 🔥, confetti and sounds (made with Web Audio, no files)
- 🖼️ Art-directed hero: a portrait picture for phones and a landscape one for laptops (`src/components/HeroPicture.tsx`)
- ⭐ Best stars and 15 stickers saved in `localStorage` (no account, no data sent anywhere)
- 📱 Big on-screen number pad, also works with a physical keyboard (digits, Backspace, Enter)
- 🌍 `/en` and `/fr` routes; `/` redirects to the browser language
- 🔎 SEO: per-language titles and descriptions, canonical and `hreflang` links, Open Graph and Twitter cards,
  JSON-LD (`WebApplication` + `FAQPage`), `sitemap.xml`, `robots.txt`, web manifest
- ⚡ Fast: every page is prerendered as static HTML, images are optimized WebP/AVIF, fonts are self-hosted
- ♿ Accessible: semantic HTML, skip link, labelled controls, live feedback for screen readers, reduced-motion support

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm test         # unit tests for the game logic (Vitest)
npm run lint
npm run build && npm start
```

## Deploy on Vercel

1. Push this folder to GitHub (if it stays inside the old repository, set **Root Directory** to `calcul-kids` in the Vercel project settings).
2. Import the repository on [vercel.com/new](https://vercel.com/new). The framework preset is detected automatically.
3. Optional: add the environment variable `NEXT_PUBLIC_SITE_URL` with your final domain (see `.env.example`).
   Without it, the Vercel production domain is used for canonical links and the sitemap.

## Project structure

```
src/
  app/
    [lang]/              # every page lives under /en or /fr
      layout.tsx         # root layout: <html lang>, fonts, header, footer, default metadata
      page.tsx           # home page (hero, how to play, operations, parents, FAQ, JSON-LD)
      play/page.tsx      # the game
      not-found.tsx      # translated 404 page
      [...rest]/page.tsx # sends unknown URLs to the 404 page
    sitemap.ts, robots.ts, manifest.ts, icon.svg, globals.css
  components/
    Header, Footer, LanguageSwitcher
    game/                # Game (state), Setup, PlayBoard, Results, Stars
  i18n/
    config.ts            # locales and site URL
    dictionaries/en.ts   # all English text (the source of truth for types)
    dictionaries/fr.ts   # all French text
    get-dictionary.ts    # reads the locale from the URL (next/root-params)
    seo.ts               # shared page metadata (canonical, hreflang, Open Graph)
  lib/
    questions.ts         # pure game logic + questions.test.ts
    progress.ts          # stars, stickers and sound setting in localStorage
    sound.ts             # tiny Web Audio sound effects
  assets/                # optimized illustrations (WebP)
  proxy.ts               # redirects / to /en or /fr based on Accept-Language
```

### Adding a language

1. Copy `src/i18n/dictionaries/en.ts` to a new file (e.g. `es.ts`) and translate it.
2. Add the code to `locales`, `localeNames` and `ogLocales` in `src/i18n/config.ts`.
3. Register it in `src/i18n/get-dictionary.ts` and in the regex in `src/components/LanguageSwitcher.tsx`.
