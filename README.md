# delta-landing — Long

Static landing page for **Long** ("go long on yourself"), the privacy-first
longevity app. This is the static GitHub Pages port of the design previously
deployed at go-long.higgsfield.app (React 19 + Vite + Tailwind v4, GSAP +
Lenis scroll; no server).

- **Live:** https://neomaking.github.io/delta-landing/
- **Source:** `site/` (Vite project)
- **Deploy mechanism:** GitHub Pages legacy build — it serves the repo **root**
  of `main`. The built output (`index.html`, `assets/`, favicons) is committed
  at the root.

## Develop

```bash
cd site
npm install
npm run dev
```

## Build + publish

```bash
cd site
npm run build:pages   # builds and syncs site/dist -> repo root
git add -A && git commit && git push   # Pages redeploys main automatically
```

## Waitlist

The closing form posts to delta-backend `POST /v1/waitlist`
(github.com/NeOMakinG/delta-backend). Until that service has a public URL,
`WAITLIST_ENDPOINT` in `site/src/components/closing.tsx` stays empty and the
form degrades to a mailto fallback. To go live: set the constant, rebuild,
and set `CORS_ORIGINS` on the backend to this page's origin.

## Design guardrails (Red Line identity)

Paper-white + near-black; `#E4102A` appears ONLY on the user's own data lines
(response curve, sparklines) — never buttons or chrome. All numerals are Geist
Mono tabular. One dark surface: the reveal band. One phone frame on screen at
a time — scroll swaps the screen content inside the frame, frames never stack.
