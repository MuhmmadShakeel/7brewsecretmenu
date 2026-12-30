# Drive Thru Sips

An unofficial, independent guide to 7 Brew drinks. Find a drink by name, flavor or base, then copy the line to say at the drive-thru.

> Not affiliated with, sponsored by or endorsed by 7 Brew. Brand and drink names belong to their owners.

## Features

- Search and filter drinks by name, flavor, base and sugar-free option
- Copyable order lines that follow the selected size and preparation
- Nutrition from the official guide, shown only when the exact configuration matches
- Clear labels separating official menu items from fan combinations
- Static pages with canonical URLs, sitemap, robots rules and structured data

## Tech stack

Next.js (App Router), React, TypeScript and Tailwind CSS.

## Getting started

Use a Node.js version supported by the installed Next.js release.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build, including type checks |
| `npm start` | Serve the production build |

## Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public HTTPS origin for canonical URLs, sitemap and robots |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact address. The contact page stays out of search until it is set |

Both are read at build time, so rebuild after changing them.

## Project structure

```
src/app          Pages and metadata routes
src/components   Shared UI and drink components
src/lib          Drink catalog, filtering, ordering and site settings
```

## Before each release

- Run `npm audit`, lint and build
- Retest search, filters and Copy order at phone and desktop widths
- Recheck menu and nutrition sources, since availability can change
- Update the privacy policy before adding analytics or ads
