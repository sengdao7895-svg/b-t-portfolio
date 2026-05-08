# Design Brief

## Direction

B&T Portfolio — A sophisticated personal portfolio blending premium modern tech aesthetics with editorial clarity. Rich gradient accents (gold, deep blue, purple, teal) paired with refined typography and smooth micro-interactions.

## Tone

Refined modern with confident accents — balanced luxury (for professional credibility) and warmth (for personal connection). Intentional use of rich color gradients without overwhelming.

## Differentiation

Animated carousel hero with overlay tagline, collapsible sidebar with circular avatar, multi-language switcher (6 languages: LAO/Thai/Vietnamese/English/Chinese/Myanmar), and seamless dark/light mode with teal-to-gold gradient accents.

## Color Palette

| Token       | OKLCH       | Role                               |
| ----------- | ----------- | ---------------------------------- |
| background  | 0.98 0.008  | Clean white/light gray (light)     |
| background  | 0.12 0.01   | Deep navy/charcoal (dark)          |
| primary     | 0.38 0.18   | Deep blue backbone, trust          |
| secondary   | 0.62 0.22   | Warm gold, CTAs & highlights       |
| accent      | 0.65 0.19   | Teal, interactive elements         |
| destructive | 0.55 0.22   | Red, alerts & destructive          |

## Typography

- Display: Space Grotesk — Hero, section headings, portfolio titles (modern, geometric, confident)
- Body: General Sans — Paragraphs, UI labels, descriptions (clean, readable, refined)
- Scale: Hero `text-6xl md:text-7xl font-bold`, H2 `text-3xl md:text-5xl font-bold`, Labels `text-sm font-semibold uppercase`, Body `text-base md:text-lg`

## Elevation & Depth

Subtle shadow hierarchy: card `shadow-md`, hover elevation `shadow-lg hover:-translate-y-1`, nested depth via z-index. Minimal shadows preserve clean aesthetic.

## Structural Zones

| Zone       | Background                      | Border              | Notes                                      |
| ---------- | ------------------------------- | ------------------- | ------------------------------------------ |
| Header     | gradient-primary (carousel bg)  | None                | Full-width image carousel with overlay     |
| Sidebar    | card background, light border   | border-2            | Fixed left, collapsible on mobile          |
| Main       | background alternating sections | None                | Primary content area, section separators   |
| Footer     | card background, top border     | border-t            | Social icons, WhatsApp button, copyright   |

## Spacing & Rhythm

Section gaps `gap-16 md:gap-24`, card padding `p-6 md:p-8`, grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`. Micro-spacing `gap-2` within component groups.

## Component Patterns

- Buttons: gradient-primary background, white text, rounded-lg, hover:shadow-lg hover:scale-105
- Cards: bg-card, rounded-lg, border-border/20, shadow-md, hover lift effect
- Badges: bg-secondary/10, text-secondary, rounded-full, small caps text
- Inputs: bg-input, border-border, focus:ring-2 ring-primary, rounded-md
- Avatar: circular, 64px-96px, initials B&T, gradient border on hover

## Motion

- Entrance: fade-in 0.6s ease-out for all sections, fade-in-up for cards on scroll
- Hover: scale-105 on cards, -translate-y-1 on buttons, smooth 0.3s transitions
- Carousel: auto-slide 5s interval, arrow/dot navigation, fade between slides
- Newsletter popup: slide-in 0.5s ease-out, appears after 3s page load

## Constraints

- Mobile-first: sidebar collapses to hamburger menu on `sm:` breakpoints
- Dark mode: deep navy (#0f1419 equivalent) background, light text, accent colors maintained
- Accessibility: 2.4:1 minimum contrast ratio maintained, focus rings on all interactive elements
- Performance: Animations use transform/opacity only, no layout shifts

## Signature Detail

Rich gradient backgrounds on buttons and hero sections (gold-to-deep-blue, teal-to-primary) paired with smooth hover animations create a premium, interactive feel that distinguishes the portfolio from static competitors. Every micro-interaction reinforces confidence and professionalism.
