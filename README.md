# mrwright-preview-editorial

Preview build of an **Editorial** design concept for **Mischa Wright Insurance Agency** (Mr Wright Insures / Trusted LTC).

## Design Direction
- **Editorial financial-planning publication aesthetic:** `Newsreader` optical serif display & long-form reading face paired with `DM Sans` for crisp navigation, kickers, metadata, and ledgers.
- **Restrained warm palette:** Archival cream (`#F6F2E9`), ivory (`#FCF9F2`), warm stone (`#EDE7DA`), deep ink (`#171614`), and one deep forest accent (`#1C3D34`).
- **Asymmetric 12-column editorial grids**, oversized sourced statistics (Genworth & CareScout 2024 Cost of Care Survey; IRC §7702B; Medicare.gov), hairline-ruled pull quotes, and long-form LTC planning guidance laid out like a calm, authoritative journal feature.

## Preview-Only Safeguards (Flip Before Launch)
1. Every HTML page includes `<meta name="robots" content="noindex,nofollow">` — **remove this tag at launch** and add canonical URLs pointing to the production domain.
2. `robots.txt` is set to `Disallow: /` — **flip to `Allow: /` and add a `Sitemap:` line at launch**.
3. The inquiry form on `book.html` is intercepted client-side and does not submit anywhere — **connect your live form endpoint at launch**.
4. `portal.html` is a coming-soon placeholder with no login or upload fields — **link to your vetted document/e-sign provider (e.g., DocuSign) when ready**.
