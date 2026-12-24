# Security principles

Points marked (assumed) were inferred from the code and need the owner to confirm them.

**Protect:** the accuracy of the texts, and the site's availability and hosting cost.

**Boundaries**

- The site is public and read-only. It has no accounts and collects no personal data.
- Text addresses must match an entry in the catalogue before a file is read.
- The filter in `src/proxy.ts` only discourages simple scrapers. It is not access control, so nothing private may rely on it.

**Realistic threats:** bulk scraping that raises costs, unwanted markup inside imported texts, and a tampered dependency.

**Out of scope:** stopping a determined person from copying public texts.

**Needs the owner's approval:** deploying, adding or replacing texts, and adding analytics, accounts or forms.
