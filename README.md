# Haikei [背景]

Wallpaper discovery app with a Pinterest-style UI.

- **Client**: React + Vite + TypeScript + Tailwind CSS
- **Server**: Node.js + Express + TypeScript
- **Sources**:
  - **Wallhaven** - live wallpapers via Wallhaven API proxy
  - **My Picks** - personal wallpapers from exported Firestore data, served by the backend as local JSON

## Features

- Pinterest-style masonry feed with infinite scroll
- Wallhaven section with search, sorting (`Latest`, `Toplist`, `Most Viewed`, `Most Favorited`, `Relevance`, `Random`), and Toplist range
- My Picks section with personal desktop/mobile wallpapers (from your Firestore links)
- Wallpaper detail page for Wallhaven items (download, open original, metadata, tags, colors)
- Dark/light theme
- helo

## Project structure

```text
client/   # React frontend
server/   # Express API + Wallhaven proxy + personal data
  src/data/personal-wallpapers.json  # exported from your Firestore
```

## Setup

```bash
npm install --prefix server
npm install --prefix client
cp server/.env.example server/.env
# optional: set WALLHAVEN_API_KEY for higher access/NSFW-enabled keys
```

## Run

```bash
npm run dev:server
npm run dev:client
```

- Client: http://localhost:5173
- Server: http://localhost:4000

## API

- `GET /api/wallpapers/search` - Wallhaven search proxy (whitelisted params)
- `GET /api/wallpapers/:id` - Wallhaven wallpaper detail
- `GET /api/wallpapers/:id/download` - download proxy
- `GET /api/personal?type=all|desktop|mobile&page=1&limit=24` - personal picks
- `GET /api/personal/:id` - personal pick by id

## Notes

- Wallhaven API key stays server-side. Wallhaven rate limit is 45 req/min; server has basic TTL cache.
- Personal wallpapers are stored in `server/src/data/personal-wallpapers.json` (no Firebase runtime dependency). Update this file to change My Picks.
- All images remain property of their original owners.
