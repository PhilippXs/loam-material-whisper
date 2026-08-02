# Loam Studio Website

Build a 5-page marketing website for "Studio Loam," a residential interior design studio based in Thessaloniki, Greece. The brand identity is "warm & luxurious" but expressed through real materiality (plaster, walnut, brass, wool) rather than generic gold/cream luxury clichés. Avoid stock "AI generated" design patterns — no cream background with orange/terracotta accent, no near-black background with neon accent, no default rounded cards with drop shadows everywhere.

=== BRAND & DESIGN SYSTEM ===

Palette (use these exact hex values):
- Background (warm plaster): #EAE2D2
- Background alt / contrast blocks: #DFD4BC
- Card/panel background: #F3EEE2
- Primary ink (near-black umber): #2A2018
- Soft body text: #5C4F3F
- Hairline borders: rgba(42,32,24,0.16)
- Aged brass / ochre accent: #A2793F (darker variant #7C5B2E for hover/links)
- Muted moss green (secondary accent): #5B6449
- Oxblood (sparing tertiary accent): #6B2E2A
- Lightest paper tone: #F7F4EC

Typography:
- Display/headline font: Newsreader (serif, use italic styling for emphasis words within headlines — e.g. "Homes that feel like they were *always there*")
- Body font: Public Sans
- Small labels/captions/eyebrows/numbers: IBM Plex Mono, uppercase, letter-spaced ~0.08-0.14em, small size (11-12.5px)
- Headlines should be large and confident (38-74px on hero), tight letter-spacing (-0.02em), line-height ~1.04

Visual signature elements (use these consistently across pages):
1. "Material Index" — a recurring component showing numbered material swatches (01 Plaster, 02 Walnut, 03 Brass, 04 Bouclé) each with a colored/textured square, a mono-font number, a serif name, and a short mono-font description like a drafting spec sheet. This should appear on the homepage and echo in the footer or other pages.
2. Curtain-wipe hover reveal on portfolio/project images — on hover, an overlay panel wipes away left-to-right (like drawing back a curtain) to reveal the image underneath. Use CSS clip-path transitions, ~0.7s cubic-bezier easing.
3. Numbered process/service rows using mono-font two-digit numbers (01, 02, 03...) only where the content is a genuine sequence (a 4-step process, a list of services) — not decorative numbering everywhere.
4. Since there's no real photography yet, use rich CSS gradient "texture blocks" as photo placeholders (e.g. a plaster gradient, walnut brown gradient, brass gradient, moss green gradient, oxblood gradient) rather than stock photos or broken image links.

Layout conventions:
- Sticky header with logo "STUDIO LOAM" (LOAM in italic serif), nav links (Home, About, Services, Portfolio, Contact), and a "Start a Project" button
- Generous whitespace, max content width ~1180px
- Grid layouts using hairline 1px dividers between cards/items rather than shadows and rounded corners
- Buttons: mono-font, uppercase, letter-spaced, minimal border-radius (2px), outline style by default, solid dark fill for primary CTAs
- Subtle scroll-reveal fade-up animation on sections as they enter viewport
- Fully responsive down to mobile, with a slide-in mobile nav menu
- Respect prefers-reduced-motion

=== PAGES & CONTENT ===

PAGE 1 — HOME (index)
- Hero: eyebrow text "Residential Interior Design — Est. Thessaloniki", headline "Homes that feel like they were always there" (italicize "always there"), subheading: "We design from the material outward — plaster, walnut, brass, wool — so every room carries weight, warmth, and a sense of having been lived in before you arrived." Two buttons: "View the Portfolio" and "Our Services". Large texture block image on the right.
- Material Index section (the 4-swatch component described above)
- Philosophy section: split layout, texture block image + headline "We design rooms around what they're made of, not what they look like in a photograph" + paragraph: "Most projects start with a mood board. Ours start with a materials board — the actual plaster sample, the actual brass pull, the actual weight of the fabric in your hand. Everything downstream follows from those decisions rather than a trend." Link to About page.
- Featured Projects: 3-card grid pulling from portfolio (see project list below), each with texture block, curtain-hover reveal, location, project name, project type + year
- CTA band (dark background): "Have a space worth getting right?" + "Start a Project" button

PAGE 2 — ABOUT
- Page hero: "Grounded, deliberately." + lede about the studio's founding belief
- Founder's note section: quote-style headline "I trained as an architect before I ever picked a paint color," short bio for fictional founder Elena Marchetti (founded 2016, decade of restoration work across the Mediterranean before starting the studio)
- Process section: "Four stages, in order" — 01 Discover (Site & Story), 02 Draft (Layout & Materials), 03 Source (Fabrication & Furniture), 04 Install (Styling & Handover), each with a short description, laid out as a 4-column row with hairline dividers
- "Working commitments" section: 3-card grid — Materials (nothing laminate/veneer-only), Sourcing (local workshops first), Scope (one project at a time per designer)
- CTA band: "Want to work with the studio?"

PAGE 3 — SERVICES
- Page hero: "Four ways to work with us."
- Four detailed service rows (numbered 01-04), each with a title, description paragraph, and a bullet list of what's included:
  01 Full-Service Interior Design — end-to-end design, 6-12 months
  02 Renovation Direction — design leadership alongside architect/contractor
  03 Furniture & Sourcing — furniture/lighting plan + procurement, no architecture changes
  04 Styling & Install — shorter engagement, one-day on-site install
- Investment/pricing section: explain pricing is scoped per project via walkthrough, no flat rate published
- CTA band

PAGE 4 — PORTFOLIO
- Page hero: "Nine rooms, four cities." + note about the curtain-hover interaction
- Grid of 9 project cards (3 columns desktop, 1 column mobile), each with texture block + curtain-reveal hover, location, project name, type + year. Use these projects:
  1. The Kapani Apartment — Ano Poli, Thessaloniki — Full renovation, 2025
  2. Villa Ambelokipi — Panorama, Thessaloniki — New build interiors, 2024
  3. The Merchant's House — Ladadika, Thessaloniki — Styling & install, 2024
  4. The Olive Press House — Kalamaria, Thessaloniki — Renovation direction, 2023
  5. The Lycabettus Flat — Kolonaki, Athens — Furniture & sourcing, 2023
  6. The Venetian Corner House — Old Town, Nafplio — Full-service, 2022
  7. The Weaving Loft — Trikala Studio — Styling & install, 2022
  8. Villa Sithonia — Chalkidiki Coast — New build interiors, 2021
  9. The Printer's House — Exarcheia, Athens — Renovation direction, 2021
- CTA band

PAGE 5 — CONTACT
- Page hero: "Let's talk about the space."
- Two-column layout: left = contact form (Name, Email, Phone optional, Project Type dropdown [matching the 4 services], Budget dropdown [Under €20,000 / €20,000–€60,000 / €60,000–€150,000 / €150,000+], Message textarea, Send button). On submit, show a confirmation message inline (no real backend needed yet).
- Right column = studio info: address (Ermou 21, Thessaloniki, 546 24, Greece), email (hello@studioloam.gr), phone (+30 231 000 0000), studio hours (Mon–Fri 9:00–18:00, site visits by appointment), plus a texture block image

=== FOOTER (all pages) ===
4-column layout: Studio Loam logo + one-line description / Studio links (About, Services, Portfolio) / Contact links (email, phone) / Studio hours. Bottom bar with copyright and address, separated by a hairline border.

=== TONE OF VOICE ===
Confident, editorial, understated — avoid salesy or generic real-estate marketing language. Write like a design studio's own site, not a template. Prefer concrete specific details (materials, actual process steps) over vague claims like "we create beautiful spaces."

Make it feel like a real, considered small studio's site — not a generated template. Take one genuine design risk (the curtain-reveal interaction and the material index are good candidates) and keep everything else disciplined and quiet around it.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://loam-material-whisper.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ad6065f5-18c7-4f3b-95a3-e4cb35cb1bd3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
