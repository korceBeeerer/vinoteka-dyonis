# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## O projektu

Prezentační web **Vinotéky DIONYS** (Český Krumlov). Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript, sestavený jako **čistě statický web** (`output: "export"`) a nasazovaný na **GitHub Pages** (plán: doména www.znojemnskymostik.cz, postup v `DEPLOYMENT.md`). Obsah, UI texty i komentáře jsou **česky**.

Přihlašování (JWT + Prisma/SQLite) bylo odstraněno, aby web nepotřeboval server – je v historii gitu před commitem, který zavedl statický export. Jakákoli funkce vyžadující server (API routes, server actions, middleware, `next/image` optimalizace, dynamické routy bez `generateStaticParams`) **v tomto režimu nefunguje** a build selže; pro ni by bylo nutné změnit hosting.

## Příkazy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statický web do out/ (+ postbuild skript, viz níže)
npm run lint
```

`next start` se statickým exportem nefunguje; hotový web se prohlíží libovolným statickým serverem nad `out/` (např. `python -m http.server -d out`). Testy v projektu nejsou.

## Architektura a důležité detaily

- Stránky: `app/page.tsx` (`/`), `app/o-nas`, `app/kontakt` – serverové komponenty, při buildu předgenerované do HTML. Jediná klientská komponenta je `components/Navigation.tsx` (mobilní menu, aktivní odkaz).
- `next.config.ts`:
  - `trailingSlash: true` → `out/kontakt/index.html` (funguje na GitHub Pages i běžném webhostingu). `usePathname()` pak vrací `/kontakt/` – porovnávat bez koncového lomítka (viz `isActive` v navigaci).
  - `basePath` z proměnné `PAGES_BASE_PATH` – bez vlastní domény běží Pages na `/vinoteka-dyonis/`; workflow ji bere z `actions/configure-pages` (s vlastní doménou je prázdná). Odkazy dělat přes `<Link>`, ne natvrdo `href="/..."`, jinak se basePath nepřidá.
  - `images.unoptimized: true` – optimalizace obrázků potřebuje server. Fotky jsou zatím ilustrační z Unsplash.
- `scripts/fix-export-segments.mjs` (npm `postbuild`) obchází chybu Next 16 statického exportu: data pro navigaci podstránek se zapisují do `__next.<segment>/__PAGE__.txt`, ale klient je hledá jako `__next.<segment>.__PAGE__.txt`. Bez skriptu 404 při prefetchi. Po upgradu Next.js ověřit, jestli je ještě potřeba.
- `.github/workflows/deploy.yml` – při push do `main` sestaví web (`npm ci`, `npm run build`) a nasadí `out/` přes `actions/deploy-pages`. Vlastní doména se nastavuje v Settings → Pages (soubor `CNAME` se při nasazení přes Actions nepoužívá).
- Kontaktní údaje, adresa a embed mapy jsou natvrdo v `app/kontakt/page.tsx` (embed má zatím vymyšlená ID místa); texty a metadata (`title`, `description`) v `app/layout.tsx`.
