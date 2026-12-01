# Compliance for Research Analysts — Static Website

A pixel-faithful, fully responsive recreation of the supplied design, built with
**plain HTML5 + CSS3 + vanilla JavaScript**. No frameworks, no build step, no server
dependencies — ready to deploy directly on Vercel.

---

## Project structure

```
project/
├── index.html          # Complete page markup (semantic HTML5)
├── style.css           # All styles, design tokens as CSS variables
├── script.js           # Mobile menu, scroll-spy, FAQ accordion, functional form
├── vercel.json         # Asset caching headers (no build config)
├── README.md
└── assets/
    ├── Logo.webp
    ├── Banner Image.webp
    ├── Section2-Image.webp
    ├── Risk Protection.webp
    ├── Vector2.webp
    ├── AboutUs.png / Home.png / Our Services.png / Pricing.png / FAQ.png / Contact.png
    ├── Contact-icon.png        # white phone (used on the blue contact panel)
    ├── Contact-icon-red.png    # red phone (header CTA, recoloured from the supplied icon)
    ├── Menu.png / check-sign.png
    ├── Hassle-Free Filings Clarity.png / Regulatory Clarity.png
    ├── underline-Vector.png / Vector1.png
    └── fonts/inter-latin.woff2   # Self-hosted Inter (variable, all weights)
```

All supplied artwork is used as-is. The five files listed as `.webp` in the assignment
were converted **losslessly** from the uploaded PNGs (transparency preserved). The only
derived asset is `Contact-icon-red.png`, a recolour of the supplied white phone icon to
match the red icon shown in the reference header button. No stock images, generated
illustrations, or emoji were substituted.

## Run locally

No dependencies or build tools required:

```bash
python3 -m http.server 8080      # or: npx serve .
```

Open http://localhost:8080. (Opening `index.html` from disk also works.)

## Deploy to Vercel

### Option A — Dashboard (Git or drag & drop)
1. Push this `project/` folder to a GitHub repo (the folder with `index.html` must be the
   repo root, or set it as the **Root Directory** in Vercel).
2. Vercel → **Add New → Project → Import** the repo.
3. Settings:
   - **Framework Preset:** `Other`
   - **Build Command:** *(empty)*
   - **Output Directory:** *(empty — root)*
   - **Install Command:** *(empty)*
4. **Deploy**. No environment variables needed.

### Option B — CLI
```bash
npm i -g vercel
cd project
vercel --prod
```
Accept the defaults; Vercel detects a static site automatically.

`vercel.json` only adds long-lived cache headers for `/assets/*`. The site deploys
identically without it.

## Implemented interactions

| Element | Behaviour |
|---|---|
| Navigation | Smooth in-page scrolling with sticky-header offset; scroll-spy sets `aria-current`; subtle header shadow appears on scroll |
| Mobile menu | Hamburger toggle (`aria-expanded`), closes on link / outside click / `Esc` / resize to desktop; body scroll lock while open |
| Hero CTAs | *Get Started* → Pricing, *Book A Consultation* → Contact |
| Header CTA | *Contact Us* → Contact section |
| FAQ | Accessible accordion — real `<button>`s, `aria-expanded`/`aria-controls`, keyboard operable, animated chevron |
| Contact form | **Functional:** validates inline, then opens the visitor's email app pre-filled with their name, email, phone and message (`mailto:`). Honest status text — never claims a server received anything |
| Hover/focus | Visible `:focus-visible` rings, hover states on links/buttons/cards, `prefers-reduced-motion` respected |
| Footer | Working section links, `tel:`/`mailto:` links, auto-updating year |

**Form note:** because this is a pure static site, the form hands the message to the
visitor's own mail client rather than a backend. To capture submissions server-side,
point the `<form>` at Formspree/Getform or add a Vercel Serverless Function, and replace
the `mailto:` block in `script.js`.

## Design fidelity & testing

- Matched to the supplied reference: **white header**, navy headings `#2A3549`, accent
  blue `#4466CD`, gray body `#767A80`, Inter type family, ~1520px centered container,
  64px hero heading, 50px buttons with 8px radius, red phone icon in the header CTA,
  “Compliance For” rendered in blue.
- Verified with automated Playwright + Chromium screenshot comparison at the reference
  width (1742px) and across all required viewports.
- Tested viewports: **1440×900, 1366×768, 1280×800, 768×1024, 430×932, 390×844, 360×800**
  plus the guideline sizes 1400 / 375 — zero horizontal overflow, zero console errors,
  zero failed requests, all images load (below-fold images lazy-load on scroll).
- Accessibility: semantic landmarks, skip link, heading hierarchy, labelled form fields,
  decorative images use empty `alt`, ≥44px touch targets, WCAG AA contrast.
- Performance: single self-hosted 48KB font, lossless WebP illustrations, width/height on
  all images, hero preloaded, below-fold images lazy-loaded, ~7KB of JS.

## Pricing

Affordable placeholder tiers (edit freely in `index.html`):
**Starter ₹999/mo · Professional ₹1,999/mo · Enterprise ₹3,999/mo**, billed monthly,
cancel anytime. The Professional card is highlighted as “Most Popular”.

## Known limitations / placeholders

- The hero/header were matched to the supplied reference screenshot. The supplied
  `Banner Image.webp` has its rating/trust cards baked into the artwork, so those cards
  sit at the illustration's native positions (the reference's own SVG placed them
  slightly differently). The overall composition — analyst, blob, chevron, briefcase,
  rating and trust badges — is preserved.
- About, Services, Pricing, FAQ, Contact and Footer were built in the same design
  language using the supplied icons/illustrations; their exact Figma frames were not
  provided. Share them and they can be matched pixel-for-pixel.
- Pricing amounts, FAQ answers, and phone/email/address are realistic placeholders —
  update them in `index.html` before going live.

## Customising

All colors, radii, shadows and layout constants live in `:root` at the top of
`style.css`. Section copy is plain HTML in `index.html`. No tooling required.