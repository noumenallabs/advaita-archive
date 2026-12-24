# Design principles

Points marked (assumed) were inferred from the code and need the owner to confirm them.

- Two themes: "Parchment Folio" (light) and "Midnight Temple" (dark). Use the tokens in `src/app/globals.css`, not raw colours.
- Maroon marks actions and links. Gold is for fine lines and ornament, not body text. (assumed)
- EB Garamond for reading, Tiro Devanagari Sanskrit for Devanagari, Space Grotesk for labels.
- The text comes first. Ornament and motion stay at the edges, and stop when the reader prefers reduced motion.
- Diacritics and conjuncts must never be clipped or fall back to a mismatched font.
- Every reading view works on a phone, by keyboard, and when zoomed.
