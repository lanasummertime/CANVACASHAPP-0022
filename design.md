# CANVA CASH APP — Design System

## Vibe
Premium dark fintech meets clean e-commerce. Wealth, confidence, "money machine". Inspired by a clean product-grid e-commerce layout but rendered in a luxe dark gold/green palette. Lots of breathing room, strong hero, bold display type, glowing gold accents.

## Color
- Background base: `#0A0A0A` (near-black)
- Surface / cards: `#141414`
- Surface raised / hover: `#1C1C1C`
- Border subtle: `rgba(255,255,255,0.08)`
- Gold (primary accent / wealth): `#FFD700`
- Gold deep (gradients): `#E6B800`
- Green (CTA / success / money): `#00E676`
- Green deep: `#00B85C`
- Text primary: `#F5F5F5`
- Text muted: `#A0A0A0`
- Text faint: `#6B6B6B`
- Danger: `#FF5252`

### Gradients
- Gold gradient: `linear-gradient(135deg, #FFD700, #E6B800)`
- Green CTA gradient: `linear-gradient(135deg, #00E676, #00B85C)`
- Hero radial glow: gold/green soft radial behind hero text
- Card sheen: subtle top-light `rgba(255,255,255,0.04)`

## Typography
- Font: **Poppins** (Google Fonts) — 400, 500, 600, 700, 800
- Display / hero: 700–800, tight tracking, large (clamp 2.5rem–4.5rem)
- Section titles: 700, ~2rem
- Body: 400/500, 1rem, line-height 1.7
- Labels / eyebrows: 600, uppercase, letter-spacing 0.15em, gold, small
- Numbers (R$ values): 800, gold or green

## Layout
- Max content width: 1200px, generous padding
- Mobile-first; single column on mobile, multi-col grids on desktop
- Generous vertical rhythm (sections ~80–120px padding)
- Product grid: e-commerce style cards, 1 col mobile → 2 → 3 desktop
- Sticky top nav, glassy/blurred dark

## Components
- **Buttons**: pill/rounded-xl. Primary = green gradient (CTA). Secondary = gold outline/ghost. Hover: lift + glow shadow.
- **Cards**: `#141414`, 1px subtle border, radius 20px, hover lifts with gold glow border.
- **Badges/eyebrows**: gold uppercase pill.
- **Product cards**: emoji/icon, name, profit range pill (green), short desc, arrow.
- **Stats**: big gold/green numbers with muted labels.
- **Nav**: logo "CANVA CASH" gold, links, login/CTA.

## Motion
- Page-load staggered reveals (fade + rise) via Motion library.
- Scroll-reveal for sections (intersection observer / whileInView).
- Button hover glow, card hover lift.
- Splash: logo fade/scale in, then CTA.
- Keep tasteful, smooth (300–600ms, ease-out).

## UX Patterns
- Splash → Sign up (7-day trial) → Dashboard.
- Public marketing pages accessible without login.
- Dashboard protected.
- Payment = external link (Hotmart/Kiwify), opens new tab.
- Clear trial countdown in dashboard.

## Don'ts
- No purple gradients, no Inter/Roboto, no plain white forms.
- No cookie-cutter rounded card grid without the gold-glow personality.
