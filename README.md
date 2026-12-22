<div align="center">
<img src="docs/banner.svg" alt="The Enigma Channel" width="100%">

<a href="https://jonnyrnr.github.io/KendraChann/"><img alt="demo live" src="https://img.shields.io/badge/demo-live-c77dff?style=for-the-badge&logo=githubpages&logoColor=fff"></a>
<a href="https://github.com/jonnyrnr/KendraChann/actions"><img alt="deploy" src="https://img.shields.io/github/actions/workflow/status/jonnyrnr/KendraChann/pages.yml?style=for-the-badge&label=build"></a>
<a href="LICENSE"><img alt="license MIT" src="https://img.shields.io/badge/license-MIT-22c55e?style=for-the-badge"></a>

<img alt="React" src="https://img.shields.io/badge/React-20232a?style=flat-square&logo=react&logoColor=61DAFB">
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=fff">
<img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=fff">
<img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff">
<img alt="Gemini" src="https://img.shields.io/badge/Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=fff">

### Website and creator toolkit for a psychic-reading and spiritual-content brand: public services site, AI advisor, and an admin studio for YouTube and live streams.

**[▶ Open the live app](https://jonnyrnr.github.io/KendraChann/)**

</div>

<p align="center"><img src="docs/screenshot.jpg" alt="The Enigma Channel screenshot" width="820"></p>

## ✨ Features

- **Public site**: about, services, readings and art commissions, ambient audio player
- **AI psychic advisor** chat (Gemini)
- **Creator toolkit** (admin): channel blueprints with names, taglines, visual identity, script outlines, SEO keywords and CTAs; save and revisit
- **Streaming hub**: stream title/description, RTMP URL and key config for multistreaming (e.g. Restream)
- Demo accounts stored in `localStorage`; admin credentials come only from env vars (no hard-coded logins)

## 🧠 How it works

```mermaid
flowchart LR
  V[Visitor] --> P[Public pages<br/>services · about · audio]
  V --> AD[AI advisor chat]
  A[Admin login<br/>ADMIN_EMAIL / ADMIN_PASSWORD env] --> T[Creator toolkit<br/>blueprints · streaming hub]
  AD --> G[Gemini<br/>services/geminiService.ts]
  T --> G
  T --> LS[(localStorage)]
```
The Gemini client is created lazily, so the site renders without a key; the admin toolkit is disabled unless admin credentials are set at build time.

## 🚀 Run it

```bash
git clone https://github.com/jonnyrnr/KendraChann.git && cd KendraChann
npm install
cat > .env.local <<'ENV'
            # optional: AI features
ADMIN_EMAIL=you@example.com        # optional: enables the admin toolkit locally
ADMIN_PASSWORD=choose-a-strong-one
ENV
npm run dev
```
> Never set `ADMIN_*` for a public build: anything Vite inlines is readable in the browser. Real auth needs a backend.

### 🔑 AI features & your API key

The public site ships **without any API key** and every screen works without one: AI buttons fall back to built-in demo output that is labelled as such. To use real Gemini output, tap **🔑 Add AI key** (bottom-right), paste a free key from [aistudio.google.com/apikey](https://aistudio.google.com/app/apikey) and press **Save & test**: the key is checked against Google's model list, a current model the key can use is picked automatically (e.g. `gemini-3.5-flash-lite`), and calls go straight from your browser to `generativelanguage.googleapis.com`. The key is stored only in this browser's `localStorage`. If Google rejects a call, its error message is shown in the app.

> For a production deployment, move Gemini calls behind a small server proxy so no key ever reaches the browser.


## 🗺️ Roadmap

- [ ] Real auth + backend (Supabase / Firebase)
- [ ] Booking and payments for readings
- [ ] Server-side Gemini proxy
- [ ] Content calendar export

## 📄 License

MIT © Jonathan Wiese ([@jonnyrnr](https://github.com/jonnyrnr)). See [LICENSE](LICENSE).
