@AGENTS.md

# Advaita Archive

A read-only Next.js site for Advaita Vedānta texts, using the App Router and Tailwind CSS 4.

- `content/index.json`: the catalogue. `content/texts/<slug>.json`: one file per text. Keep the two in step.
- `src/lib/content.ts`: the only code that reads content, on the server.
- `src/app/globals.css`: design tokens. `src/proxy.ts`: a simple bot filter for `/api`.

## Principles and checks

- `docs/PRODUCT.md`, `docs/DESIGN.md` and `docs/SECURITY.md`
- Never write, translate or correct scripture from memory. Cite a source or leave it.
- Before calling work finished, use the `verify` skill in `.claude/skills/verify/`.
