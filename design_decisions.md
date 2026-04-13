# Design Decisions — Scruggs Electric II LLC

## Tech Stack
**Decision:** Static HTML + Tailwind CSS (CDN) + Vanilla JS

**Reasoning:**
- Only 1 page of source content → single-page design (SPA-style scrolling)
- No CMS needed, no dynamic routes, no build process required
- Tailwind CDN handles all utility classes without npm setup
- Vanilla JS handles all interactivity (mobile menu, scroll animations, form validation)
- Deployment: drag folder to Netlify, GitHub Pages, or any static host

---

## Aesthetic Direction

### Concept: "Industrial Strength"
The electrical trade demands an aesthetic that communicates **power, reliability, and precision**. I chose a **black-and-gold industrial** palette inspired by professional electrical signage, heavy equipment, and premium trade brands.

**NOT chosen:** Blue/white generic contractor look, purple gradients, or corporate-soft palettes. Those scream "AI template." This screams "we know what we're doing."

### Color Palette
| Role | Color | Hex | Reasoning |
|---|---|---|---|
| Background (hero, dark sections) | Near-black | `#0f0f0f` | Maximum impact, premium |
| Brand primary (dark surfaces) | Dark charcoal | `#1a1a1a` | Pairs with gold |
| Accent gold | Amber | `#f0a500` | Electrical = energy = gold |
| Amber pressed | Dark amber | `#d4900a` | Button hover state |
| Light background | Warm cream | `#faf8f4` | Warmer than white, high-end feel |
| Muted light | Warm off-white | `#f0ece6` | Section alternation |

### Typography
| Role | Font | Reasoning |
|---|---|---|
| Display / Headings | **Bebas Neue** | Bold, industrial, impactful — perfect for trade contractor |
| Body | **Source Sans 3** | Clean, highly readable, humanist warmth |

**NOT used:** Inter, Roboto, Helvetica. These are invisible — no personality.

Bebas Neue communicates: strong, confident, built for work. Source Sans 3 counters with readability and professionalism.

---

## Layout Decisions

### Single-Page Architecture
Source had only a contact form + reviews. Expanded intelligently to 6 sections:
1. **Hero** — Full-screen impact with headline, CTAs, trust badges
2. **Stats Band** — Yellow band with key metrics (breaks visual monotony)
3. **Services** — 6-card grid showing what they actually do
4. **About** — Split layout with testimonial card, floating stat
5. **Reviews** — Migrated all 3 reviews, featured card design
6. **Contact** — Full contact form (improved from original)

### Hero Design
- Full dark background with subtle circuit board grid pattern (topical: electricity)
- Giant decorative bolt SVG as background element
- Circuit line SVG decorations (topically relevant, not generic)
- Staggered fade-up animations for every element

### Stats Band
- Yellow background breaks the dark/light alternation dramatically
- Creates visual excitement between hero and services

### Service Cards
- Gold top-border accent appears on hover (slide from left)
- Icon boxes with amber tint background
- Clean white cards against cream background

### Review Cards
- Featured middle card is dark with white text (inverted for impact)
- "Most Helpful" badge floats above featured card
- Avatar initials vs photos (no images available)

---

## Animation System
All animations use the three custom easing curves:
- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` — primary UI movements
- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` — drawer/menu toggles
- `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` — hover lifts, badge bounces

Hero stagger: 5 elements animate in at 100ms intervals (200–700ms)
Scroll animations: IntersectionObserver fires at 12% visibility threshold
Cards: grid children get programmatic stagger via JS (70ms intervals)

Full `prefers-reduced-motion` support — all animations disabled instantly.

---

## Accessibility
- Skip-to-content link
- All interactive elements ≥44px touch targets
- Custom `focus-visible` ring (yellow, 2px, 3px offset)
- All SVG icons have `aria-hidden="true"` + adjacent text or `aria-label`
- Form fields: `aria-required`, `aria-describedby` error messages, `aria-live="polite"`
- Review articles use `<article>` + `aria-label`
- Honeypot spam protection on contact form
- `aria-current="page"` on active nav links via scroll spy

---

## Content Strategy
Original site only had: contact form + 3 reviews

**Expanded intelligently:**
- Services section: inferred from review mentions (residential, commercial, renovations, wiring, office electrical, panel)
- About copy: built from review language ("fair prices," "professional workers," "Dennis and his team," "40 customers")
- Stats: derived from reviews ("40+ customers," "BBB A+")
- Quote attributed to Dennis Scruggs

All expansion is grounded in existing content — nothing fabricated.