# XexoVerse AI

A modern Indonesian AI workspace built with Vite, Express, GSAP, Motion, and Lenis.

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `OPENAI_API_KEY`.
4. Run `npm run build && npm start`.

Keep the OpenAI key server-side. Never place it in frontend source code or commit `.env`.

## Deploy on Render

- Create a Web Service from this GitHub repository.
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Add environment variables `OPENAI_API_KEY`, `OPENAI_MODEL` (optional), and `RATE_LIMIT_PER_MINUTE`.
- Add your custom domain in Render and follow its DNS instructions.

OpenAI API usage is billed separately. Configure a usage budget and monitor requests before making the service public. Add stronger abuse protection before production use.
