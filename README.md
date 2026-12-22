# The Enigma Channel

Website and creator toolkit for **The Enigma Channel**, a psychic-reading and spiritual-content brand (Kendra Collier). Public pages present services and an AI "psychic advisor"; a private admin toolkit uses Gemini to plan YouTube content and set up live streams.

<!-- Screenshot: add a capture of the running app at docs/screenshot.png and uncomment the line below -->
<!-- ![Screenshot](docs/screenshot.png) -->

## Features

- **Public site:** about/services pages, readings and art-commission offerings, ambient audio player
- **AI Psychic advisor** chat (Gemini)
- **Creator toolkit (admin):** generate channel blueprints (names, taglines, visual identity, script outlines, SEO keywords, CTAs), save and revisit them
- **Streaming hub:** stream title/description, RTMP URL and stream-key config for multistreaming (e.g. Restream.io)
- Demo accounts: sign-up/sign-in stored in `localStorage`

## Tech stack

React 19 · TypeScript · Vite 6 · Framer Motion · `@google/genai`

## Getting started

**Prerequisites:** Node.js 18+ and a free [Gemini API key](https://aistudio.google.com/app/apikey) for the AI features.

```bash
npm install
cp .env.example .env.local   # or create .env.local
# then put your key in .env.local:
# GEMINI_API_KEY=your_key_here
npm run dev                  # http://localhost:3000 (or the port Vite prints)
```

Production build:

```bash
npm run build && npm run preview
```

> **Security note:** Vite inlines `GEMINI_API_KEY` into the browser bundle, so this setup is for local use and demos. For a public deployment, move the Gemini calls behind a small server/proxy so the key never ships to the browser. Never commit `.env.local`.

### Admin login (demo)

The admin toolkit is unlocked with credentials set in `.env.local`:

```
ADMIN_EMAIL=admin@enigma.com
ADMIN_PASSWORD=choose-a-password
```

If `ADMIN_PASSWORD` is not set, admin login is disabled. This is **client-side demo auth only** — use a real auth provider before going live.

## Status

Builds and type-checks cleanly. This is the most complete of the Enigma Channel versions (it supersedes `ECv3`, `Enigma-Channel3`, `EnigmaChannel` and `Virtual-Enigma-`).

**Next steps:** real authentication/back end (e.g. Supabase or Firebase), booking/payments for readings, and server-side Gemini calls.

## License

MIT — see [LICENSE](LICENSE).
