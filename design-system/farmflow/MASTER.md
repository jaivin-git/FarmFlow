# FarmFlow Design System — MASTER

Single source of truth for FarmFlow's unified visual language across the **Public Landing Page**, **Farmer Portal**, and **Coordinator Portal**.

- **Primary framework:** UI/UX Pro Max principles (accessibility, visual hierarchy, chart selection, responsive clarity, light/dark parity)
- **Design-quality auditor:** Unslop (quiet chrome, one focal moment per screen, zero decorative slop, product-specific character)
- **Token architecture:** 3-layer CSS custom properties (`primitive → semantic → component`) implemented in [styles.css](../../public/styles.css) and read dynamically by [app.js](../../public/app.js) via `getComputedStyle(document.documentElement)`.

---

## 1. Product Direction

| Dimension | Definition |
| :--- | :--- |
| **Product** | A solar-powered canal irrigation platform letting neighboring farmers track soil need and request fair water turns, while coordinators operate the 48V microgrid, solenoid valves, and Nash Bargaining allocation schedules |
| **Character** | Grounded, clear, steady, engineered for daylight |
| **World** | Sunlit earthen stone, irrigated green paddies, brushed aluminum switchboards, and clear canal water |
| **Moments** | Landing: crisp aerial rice-canal photography + interactive Nash Bargaining simulator. Farmer Portal: root-zone soil gauge + proportional parcel map. Coordinator Portal: interactive dark canal & valve topology canvas + primary cycle performance chart |
| **Signature** | Shared semantic status hairline and valve-node dot (field green = supplied/safe, solar amber = solar/caution, canal sky = water flow, red = deficit/interlock) |

### Standardized Role Naming
Use these exact labels everywhere in UI, documentation, and tooltips:
- **Farmer Portal** (replaces *Farmer Mode*)
- **Coordinator Portal** (replaces *Technical Mode*, *Edge Coordinator*, *Technical Console*, *Coordinator Mode*)
- Settings section: **Coordinator Account** (replaces *Admin Account*)

---

## 2. Color Tokens (3-Layer Architecture)

### Layer 1 — Primitives (`--ff-*`)
| Group | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| Stone Neutrals | `--ff-stone-0` | `#ffffff` | Light card surface |
| | `--ff-stone-50` | `#f6f6f3` | Light page background |
| | `--ff-stone-100` | `#f1f1ec` | Light raised / subtle fill |
| | `--ff-stone-200` | `#e7e7e0` | Subtle hairline |
| | `--ff-stone-300` | `#dcdcd5` | Default border |
| | `--ff-stone-400` | `#c2c2b9` | Strong border |
| | `--ff-stone-500` | `#626964` | Light muted text (≥4.9:1 on `#f1f1ec`) |
| | `--ff-stone-600` | `#3f4642` | Light secondary text |
| | `--ff-stone-800` | `#232825` | Dark subtle border |
| | `--ff-stone-900` | `#181b19` | Dark card surface |
| | `--ff-stone-925` | `#141816` | Sidebar & dark instrument anchor |
| | `--ff-stone-950` | `#111312` | Dark page background |
| Field Green | `--ff-green-900` / `800` / `700` / `400` / `300` | `#0e3529` / `#103b2f` / `#164e3e` / `#4ea885` / `#7ed0b0` | Brand primary & supplied state |
| Solar Amber | `--ff-amber-800` / `600` / `400` / `300` | `#8c5308` / `#b06c0e` / `#d49a45` / `#e5b869` | Solar PV, caution & pending state |
| Canal Sky | `--ff-sky-800` / `700` / `600` / `400` / `300` | `#13465d` / `#1a5c7a` / `#247396` / `#69a9c7` / `#8fc4dd` | Water flow, rainfall & fulfilled state |
| Alert Red | `--ff-red-800` / `700` / `400` | `#862222` / `#a62d2d` / `#df6f6b` | Deficit, emergency & interlock lock |

### Layer 2 — Semantic Tokens (Light & Dark Parity)
| Token | Light | Dark | Contrast Note |
| :--- | :--- | :--- | :--- |
| `--bg` | `#f6f6f3` | `#111312` | Neutral warm stone canvas |
| `--surface` | `#ffffff` | `#181b19` | Primary card surface |
| `--surface-2` | `#f1f1ec` | `#1f2321` | Raised control / inset table header |
| `--surface-hover` | `#e8e8e2` | `#272c29` | Hover feedback |
| `--border` | `#dcdcd5` | `#2c322e` | Default hairline |
| `--border-strong` | `#c2c2b9` | `#3d4540` | Interactive/focusable boundary |
| `--text` | `#151816` | `#eceee9` | Primary text (≥13:1) |
| `--text-secondary` | `#3f4642` | `#b7bdb8` | Body & descriptions (≥8:1) |
| `--text-muted` | `#5d645f` | `#8e9791` | Meta, labels & hints (≥5.0:1 on both surfaces) |
| `--primary` | `#164e3e` | `#4ea885` | Primary action & supplied state |
| `--gold` | `#8c5308` | `#d49a45` | Solar energy & caution state |
| `--sky` | `#1a5c7a` | `#69a9c7` | Water flow & forecast state |
| `--danger` | `#a62d2d` | `#df6f6b` | Urgent deficit & destructive actions |
| `--success` | `#16593e` | `#5cb592` | Positive / safe status |
| `--sidebar-bg` | `#141816` | `#0d0f0e` | Coordinator Portal navigation rail |
| `--sidebar-label-text` | `#99a59e` | `#96a39c` | ≥6.0:1 contrast on sidebar |
| `--instrument-bg` | `#141917` | `#141816` | Reserved for **one** focal schematic canvas (Digital Twin) |

### Layer 3 — Chart & Data Visualization Tokens
`chartPalette()` reads computed CSS variables dynamically (`--text`, `--text-muted`, `--surface`, `--primary`, `--sky`, `--gold`, `--danger`, `--border`) so Chart.js and inline SVGs remain synchronized on theme switches with zero hardcoded hex drift.

---

## 3. Typography

| Role | Family | Size | Line Height | Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Landing hero H1 | `Instrument Serif` | `clamp(2.8rem, 5.2vw, 4.35rem)` | `1.04` | `400` | `-0.02em` |
| Landing closing H2 | `Instrument Serif` | `clamp(2.45rem, 4.8vw, 3.8rem)` | `1.08` | `400` | `-0.02em` |
| Portal page title | `Plus Jakarta Sans` | `1.375rem` (22px) | `1.2` | `600` | `0` |
| Section heading (landing) | `Plus Jakarta Sans` | `clamp(1.7rem, 2.8vw, 2.2rem)` | `1.18` | `600` | `-0.015em` |
| Card title | `Plus Jakarta Sans` | `1rem` (16px) | `1.35` | `600` | `0` |
| Body / nav | `Plus Jakarta Sans` | `0.875–0.9375rem` (14–15px) | `1.5` | `400–500` | `0` |
| Secondary / captions | `Plus Jakarta Sans` | `0.8125rem` (13px) | `1.45` | `400` | `0` |
| Small meta / labels | `Plus Jakarta Sans` | `0.75rem` (12px) | `1.35` | `500` | `0.01em` |
| Telemetry / metrics / IDs | `JetBrains Mono` | contextual | `1.2` | `500–600` | `0`, `tabular-nums` |

**Rules:**
- Weights strictly `400`, `500`, `600` across interface chrome (avoid `700/800/900` shouting headings).
- Sentence case for UI labels, navigation headers, table columns, and badges (no wide-tracked ALL CAPS chrome except short scientific acronyms such as `PV`, `DC`, `ETc`, `Kc`, `GPS`, `CSV`, `ID`).
- Zero negative letter spacing on text under 28px.
- Uniform units: `L`, `L/day`, `acres`, `W`, `V`, `kWh`, `bar`, `%`.

---

## 4. Spacing Scale & Layout Grid

4px base rhythm: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`.

- Inside controls: `4–12px`
- Related items / nav rows: `2–8px` (row heights: `34px` compact, `36px` default, `44–48px` Farmer Portal touch targets)
- Between cards / sibling groups: `16–24px`
- Portal page padding: `24–32px` desktop, `16px` mobile (`max-width: 1440px`)
- Landing section padding: `64–88px` desktop, `48px` mobile (`max-width: 1180px`)
- Coordinator sidebar width: `248px`

---

## 5. Border, Radius & Depth Rules

| Element | Radius | Nested Rule |
| :--- | :--- | :--- |
| Keycap, tag, small badge | `4px` (`--radius-xs`) | `inner = max(4px, outer - padding)` |
| Buttons, inputs, nav rows | `6–8px` (`--radius-sm` / `--radius`) | Consistent control radius |
| Cards, charts, tables | `12px` (`--radius-lg`) | `12px` outer card with `8px` pad → `4px–6px` inner |
| Modals, instrument panels | `12–16px` | Hairline border + neutral soft shadow |

**Depth:**
- **Light mode:** Flat neutral hairlines (`--border`) plus subtle elevation (`0 1px 2px rgba(21,24,22,0.04)` on cards, `0 8px 24px rgba(21,24,22,0.07)` on modals/popovers).
- **Dark mode:** Surface stepping (`#111312` → `#181b19` → `#1f2321`) plus hairline borders. No colored glows, neon borders, or glassmorphism washes.

---

## 6. Component Patterns

- **Buttons:** Primary fill (`--primary`), Secondary (`--surface-2` + `--border`), Solar/Amber (`--gold`), Instrument (`rgba(255,255,255,0.1)` inside dark topology canvas), Ghost Danger (`--danger`). No hover sheen sweeps or cursor-pull transforms.
- **Badges & Status Pills:** Flat tonal background + subtle semantic border + `4px` radius (sentence case). Color is never the sole indicator — always paired with plain label text.
- **KPI Ledger:** Single 4-column divided card with label, tabular figure, status tag, and contextual comparison line. The **Cycles recorded** cell displays FarmFlow's compact satisfaction trend sparkline (`.kpi-spark`, `var(--primary)`).
- **Icons:** Single inline SVG line icon set (`16–18px`, unified `stroke-width: 1.65`), aligned in a consistent icon box column. No emojis as UI icons.
- **Forms & Tables:** Visible `<label for="...">` bound to every input; `focus-visible` outline (`2px solid var(--primary)`); right-aligned numeric columns with `tabular-nums`; horizontal scroll wrappers on small screens.
- **Interactive SVG Schematics:** Every clickable `<g>` node includes `tabindex="0"`, `role="button"`, descriptive `aria-label`, and `Enter`/`Space` keyboard handlers.
- **Print Receipts:** Dedicated `@media print` sheet outputting clean bordered official irrigation slips with `#164e3e` header.

---

## 7. Responsive Behavior

| Breakpoint | Behavior |
| :--- | :--- |
| `> 960px` | Desktop 2-column hero, 248px fixed Coordinator sidebar, 4-column KPI ledger, asymmetric `1.45fr / 1fr` analytics grid |
| `641px – 960px` | Single-column landing splits, 2-column KPI ledger & bento grid, drawer navigation on mobile menu button, horizontal scroll on wide SVG schematics |
| `≤ 640px` | Stacked single-column cards & forms, Farmer Portal `44–48px` touch targets, simplified action bar, compact headers (no hidden primary actions) |
| Reduced motion | `prefers-reduced-motion: reduce` collapses all transitions and animations to `0.01ms` |

---

## 8. Animation Principles

- **Single easing curve:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Durations:** `140–180ms` hover/press/toggle, `180–220ms` menus/modals/theme switch, `300–480ms` section/panel reveal
- **Allowed properties only:** `color`, `background-color`, `border-color`, `opacity`, `transform` (never `transition: all`, never animated width/height/top/left)
- **Brand motion preserved (all guarded by `prefers-reduced-motion: reduce)`):**
  - First-visit preloader (`.ff-preloader`, runs once per session via `sessionStorage`)
  - Solar pumping window pulse (`.ff-solar-bar-fill` / `solarPulse`, `4.2s ease-in-out infinite`)
  - Highlights scrolling marquee (`.ff-marquee` / `ffMarquee`, `32s linear infinite`, pauses on hover, wraps statically under reduced motion)
  - Subtle radial card spotlight (`.ff-spotlight::after`, `requestAnimationFrame`-throttled, disabled on touch/reduced motion)
  - Magnetic & wipe CTA hover (`.ff-magnetic`, `.ff-btn-wipe`, transform-only, disabled on touch/reduced motion)
  - Gentle GPU scroll parallax (`#ff-hero-parallax-img`, `#ff-story-parallax-img` via `translate3d`, disabled under reduced motion)
  - Radial theme ripple (`startViewTransition` circular `clipPath`, `1150ms cubic-bezier(0.25, 0.1, 0.25, 1)`, `900ms` color-fade fallback, `680ms` theme-icon pop; instant under reduced motion)
  - Optional soft UI audio toggle (`#ff-sound-toggle`, off by default)
  - Hydraulic flow pulse on user-initiated "Test Flow Pulse" and pump impeller rotation while active

---

## 9. Interface-Specific Rules

### Public Landing Page (`#login-page`)
- Quiet sticky header: wordmark, 5 section links, compact search button, optional audio toggle, theme toggle, `Sign in` text link, single `Open Demo` CTA.
- Editorial hero uses **cleanest real photography** (`canal-water-sunset.jpg` — green irrigated rice channels stretching to distant hills). `canal-aerial-network.jpg` illustrates shared-canal upstream/tail-end reality in `01 / The problem`. `hero-solar-farm.jpg` (cropped to solar array + pipe + paddy) anchors hardware context in `02 / System architecture`.
- Highlights marquee pauses on hover and falls back to a calm wrapped row under `prefers-reduced-motion`.
- Consistent section pacing (`01` through `09`) leading smoothly to the live Sign-in portal.

### Farmer Portal (`#farmer-page`)
- Warm, calm, mobile-first layout with generous whitespace and `44–48px` touch targets.
- Single clear primary CTA (`Ask for Water`) in the hero banner — no duplicate button immediately beneath it.
- Plain-language status titles (e.g., *Crops healthy*, *Soil getting dry*) with no exclamation marks or noisy greetings.
- Neutral dark photographic scrim over `farmer-morning-banner.jpg`; semantic tone carried by the single status pill.
- Quick-action strip offers 3 distinct shortcuts: **Add a Field**, **5-Day Weather**, **Listen to Update**.
- Visual moments: root-zone soil moisture arc gauge, 10-segment battery meter, water drop estimate, proportional acreage parcel strip.

### Coordinator Portal (`#admin-page`)
- Information-dense, precise, quiet neutral workspace anchored by the deep `#141816` left navigation rail.
- **Light mode surface calm:** Solar PV & Battery Microgrid renders as a crisp light `--surface` card (only amber solar chips/flow stand out), leaving the **Spatial Canal & Solenoid Valve Topology** as the **single dark instrument canvas** focal moment.
- Deduplicated Digital Twin: single horizontal pump/mainline bar + interactive keyboard-accessible lateral canal SVG + selected-valve inspector with compact valve switcher pills.
- Asymmetric analytics row (`1.45fr` Cycle Performance line/area chart next to `1fr` Crop Mix horizontal bar chart), both powered by live CSS variable tokens.
