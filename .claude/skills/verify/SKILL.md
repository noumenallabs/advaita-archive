---
name: verify
description: Check a change to Advaita Archive by building it and opening its pages. Use after changing code, styles or texts, and before calling work finished.
---

# Verify Advaita Archive

```sh
npm ci
npm run lint
npm run build
npm start        # http://localhost:3000
```

There are no automated tests, so open the pages: `/`, `/catalogue`, `/read/achyutashtakam` and `/guidelines`. Check:

- each page loads with no browser console errors
- catalogue search and filters work, and an available text opens
- Devanagari and IAST characters display properly
- light and dark themes, at phone and desktop widths

For a text change, open that text and check that its entry in `content/index.json` still matches its file in `content/texts/`.

`/api/*` answers 403 to `curl` and similar tools on purpose. Test it from a browser.

## Baseline

On `main`, 24 December 2026: the build passed and those pages loaded without console errors. Lint reported 5 errors and 3 warnings, including state being set inside effects in `Reader.tsx`. Do not add to them.
