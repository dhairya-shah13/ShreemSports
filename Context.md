# ShreemSports — Project Context

> **One-stop reference for agents & developers.** Everything you need to understand, run, and modify this project: overview, stack, structure, UI flow, state/logic, design system, and conventions.

---

## 1. Project Overview

**ShreemSports** is a single-page **e-commerce storefront** (marketing site + shopping experience) for a fictional performance apparel & footwear brand. It is a **demo/presentational build**: there is **no backend, no API, no database, no router, and no authentication**. All product data is hardcoded in `src/data/site.js`, and all cart/wishlist state is held in React `useState` inside `App.jsx` (lost on page reload).

- **Brand voice:** "Gear Up. Move Better." — athletic, warm, earthy, premium.
- **Primary CTA flow:** Browse → Search → Add to cart → Open cart drawer → "Checkout" (demo note only).

---

## 2. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | **React 19** (`^19.2.8`) | Functional components + hooks only |
| Build tool | **Vite 8** (`^8.2.1`) | Dev server, build, preview |
| Styling | **Tailwind CSS v4** (`^4.3.3`) | Via `@tailwindcss/vite` plugin; tokens in `@theme` block of `index.css` |
| Icons | **lucide-react** (`^1.29.0`) | **Note:** v1 removed brand icons (Instagram/Facebook/etc.) — those are inlined as raw SVGs in `Footer.jsx` |
| Fonts | Google Fonts: **Archivo Black** (display) + **Inter** (body) | Loaded via `<link>` in `index.html` |
| Language | JavaScript (JSX), ES modules (`"type": "module"`) | No TypeScript |

### Scripts (`package.json`)

```bash
npm run dev      # Vite dev server
npm run build    # Production build → dist/
npm run preview  # Preview the production build
```

No test framework, no linter, no TypeScript configured.

---

## 3. Folder Structure

```
shreemsports/
├── index.html              # HTML shell: fonts, meta/OG tags, SVG favicon, #root
├── package.json            # Deps & scripts
├── package-lock.json
├── vite.config.js          # React + Tailwind plugins only
├── context.md              # ← this file
├── dist/                   # Production build output (generated, don't edit)
│   ├── index.html
│   └── assets/ (hashed js/css)
└── src/
    ├── main.jsx            # Entry: createRoot + StrictMode → <App />
    ├── App.jsx             # Root component — ALL app state & handlers live here
    ├── index.css           # Tailwind import, @theme tokens, keyframes, custom utilities
    ├── data/
    │   └── site.js         # ALL content/data: nav, products, categories, testimonials…
    └── components/
        ├── AnnouncementBar.jsx   # Top scrolling marquee
        ├── Navbar.jsx            # Sticky nav: search, cart, wishlist, mobile menu
        ├── Hero.jsx              # Full-screen hero with angled clip edge
        ├── CategoryStrip.jsx     # 5 category cards (snap carousel → grid)
        ├── FeaturedProducts.jsx  # "Trending Now" + live search results
        ├── ProductCard.jsx       # Reusable product card (wishlist + add-to-cart)
        ├── SplitPromo.jsx        # Sale promo split image/panel
        ├── USPStrip.jsx          # 4 value props strip
        ├── BestSellers.jsx       # Horizontal scrollable carousel
        ├── Lookbook.jsx          # Asymmetric editorial grid
        ├── Testimonials.jsx      # Dark review section
        ├── Newsletter.jsx        # Email signup (front-end only)
        ├── Footer.jsx            # Link columns, socials, payments, watermark
        ├── CartDrawer.jsx        # Slide-in cart drawer (the only "modal")
        ├── Reveal.jsx            # Scroll-reveal wrapper (IntersectionObserver)
        └── LogoMark.jsx          # SVG logo mark + <Brand /> wordmark (inline/stacked)
```

---

## 4. Design System

### Color tokens (defined in `@theme` in `src/index.css`)

| Token | Hex | Usage |
|---|---|---|
| `linen` | `#FAF3E1` | Primary background (warm cream) |
| `cotton` | `#F5E7C6` | Secondary background / cards |
| `tangerine` | `#FF6D1F` | Accent / CTAs / sale / highlights |
| `ink` | `#222222` | Dark text, dark sections, footer, testimonial bg |

Used as Tailwind classes: `bg-linen`, `text-tangerine`, `bg-ink`, `border-ink/10`, `text-linen/80`, etc. (v4 theme tokens become real utilities.)

### Fonts

- `font-display` → **Archivo Black** — big uppercase headlines (`font-display` class)
- `font-sans` → **Inter** — body copy (applied to `body` by default)

### Global styles & custom utilities (`index.css`)

| Utility | Purpose |
|---|---|
| `@keyframes marquee` / `.animate-marquee` | Infinite marquee (30s linear, -50% translate loop); pauses on hover via `.marquee-paused:hover` |
| `@keyframes chevron-bounce` / `.animate-chevron` | Hero scroll indicator bounce |
| `.reveal` / `.reveal-visible` | Scroll-reveal fade+rise; driven by `Reveal.jsx` (see §7) |
| `.no-scrollbar` | Hide scrollbars on carousels while keeping scrollability |
| `.img-warm` | Warm color grade (`sepia/saturate/contrast/brightness`) for editorial photos |
| `.img-blend` | `mix-blend-mode: multiply` — blends white-background product shots into linen bg |
| `.clip-angle` | `clip-path` polygon slicing the bottom-right corner (athletic section cut) |
| `.nav-link` | Animated underline on nav hover (`::after` scaleX) |
| `prefers-reduced-motion` | Disables marquee, chevron, reveal animations & smooth scroll |

**Base styles:** `html { scroll-behavior: smooth }`, body = `bg-linen font-sans text-ink antialiased`, `::selection` = tangerine bg / linen text.

---

## 5. Data Layer — `src/data/site.js`

Single source of truth for all content. Exports:

| Export | Shape | Notes |
|---|---|---|
| `NAV_LINKS` | `{ label, href, sale? }[]` | 6 links; `sale: true` renders tangerine; hrefs are **anchors** (`#categories`, `#trending`, `#collections`, `#sale`) |
| `MARQUEE_MESSAGES` | `string[]` | 4 promo messages for the announcement bar |
| `CATEGORIES` | `{ name, count, image }[]` | 5 categories |
| `PRODUCTS` | `Product[]` (12 items) | See schema below |
| `FEATURED_PRODUCTS` | derived | `PRODUCTS.filter(p => p.featured)` (8 items) |
| `BEST_SELLERS` | derived | `PRODUCTS.filter(p => p.bestSeller)` (6 items) |
| `VALUE_PROPS` | `{ title, copy, icon }[]` | icon key maps to lucide icon in `USPStrip.jsx` (`truck`/`rotate`/`leaf`/`shield`) |
| `TESTIMONIALS` | `{ quote, name, detail }[]` | 3 reviews |
| `LOOKBOOK` | `{ image, alt, label, span }[]` | 4 editorial images; `span` = Tailwind grid classes (`col-span-2 row-span-2` etc.) |

### Product schema

```js
{
  id: "terra-runner-2",      // slug, unique — used as React key & cart key
  name: "Terra Runner 2",
  category: "Running",        // Running | Training | Basketball | Lifestyle
  price: 129,                 // number (USD)
  oldPrice: 160 | null,       // if set → "on sale", shows strikethrough + tangerine price
  badge: "-20%" | "New" | "Best Seller" | null,
  rating: 4.8,                // (displayed in data only — not rendered on cards)
  reviews: 342,               // (displayed in data only — not rendered on cards)
  featured: true,             // included in FeaturedProducts
  bestSeller: true,           // included in BestSellers
  image: "https://images.unsplash.com/..." // via local `u()` helper
}
```

**Images:** local helper `u(id, w = 900)` builds `https://images.unsplash.com/{id}?auto=format&fit=crop&w={w}&q=80` URLs. All imagery is Unsplash-hosted (no local assets).

> ⚠️ **Editing tip:** to add/change products, edit `PRODUCTS` — derived `FEATURED_PRODUCTS` / `BEST_SELLERS` lists update automatically.

---

## 6. "Backend Logic" — State & Handlers in `App.jsx`

All application logic lives in `App.jsx` (the root). There is **no backend**; this is the entire "server".

### State

```js
const [cart, setCart] = useState([]);       // [{ id, qty }] — ids only, joined to PRODUCTS at render
const [wishlist, setWishlist] = useState([]); // string[] of product ids
const [cartOpen, setCartOpen] = useState(false);
const [query, setQuery] = useState("");     // live search query
const [toast, setToast] = useState(null);   // wishlist toast message
```

### Handlers

| Handler | Behavior |
|---|---|
| `showToast(message)` | Shows bottom-center toast for 3.6s; `toastTimer` ref cleaned up on unmount |
| `addToCart(product)` | Increments qty if id exists, else appends `{ id, qty: 1 }`; **auto-opens the cart drawer** |
| `updateQty(id, qty)` | Sets qty; `qty <= 0` removes the item |
| `removeFromCart(id)` | Filters item out |
| `toggleWishlist(id)` | Toggles id in wishlist; shows toast ("Saved to…"/"Removed from…") |
| `handleSearch(value)` | Sets `query`, then **smooth-scrolls to `#trending`** (FeaturedProducts section) |

### Derived values

- `cartItems` (`useMemo`) → `[{ product, qty }]` joined from `PRODUCTS`, filtering out any missing ids.
- `cartCount` → total units across items (badge on nav cart icon).

### Key implementation notes

- **Stale-closure guard:** `wishlistRef` mirrors `wishlist` in a ref (synced via `useEffect`) so rapid heart-toggles read the latest committed state instead of a stale closure.
- **Toast element** is rendered inline at the bottom of `App.jsx` with `role="status" aria-live="polite"`, slide/fade transitions, `z-[80]`.
- **Props flow:** `App` passes `wishlist` + handlers down to `FeaturedProducts` & `BestSellers`, which forward them to each `ProductCard`.

---

## 7. UI Flow — Page Composition (top to bottom)

Rendered order inside `App.jsx`:

```
<AnnouncementBar/>                    ← dark marquee bar
<Navbar/>                             ← sticky header (transparent→solid on scroll)
<main>
  <Hero/>                             ← full-screen photo, clip-angle bottom, CTAs
  <CategoryStrip/>                    ← #categories
  <FeaturedProducts/>                 ← #trending (search results target)
  <SplitPromo/>                       ← #sale promo
  <USPStrip/>                         ← 4 value props
  <BestSellers/>                      ← #best-sellers horizontal carousel
  <Lookbook/>                         ← #collections
  <Testimonials/>                     ← dark section
  <Newsletter/>                       ← #newsletter email capture
</main>
<Footer/>
<CartDrawer/>                         ← overlay (z-70)
toast div                             ← fixed bottom-center (z-80)
```

### Section-by-section behavior

| Component | Highlights |
|---|---|
| **AnnouncementBar** | Two identical `MessageRow`s each repeating 4 messages ×3 (`[0,1,2].flatMap`); `w-max` + `animate-marquee` = seamless infinite loop; pause on hover; `<Zap/>` separators |
| **Navbar** | `useScrolled()` hook → header goes solid glassmorphism (12px blur) when scrolled **or** search open (else transparent with linen text over hero). Nav links have animated underline (`.nav-link`). Icons: Search, Account (desktop), Wishlist w/ count badge (desktop), Cart w/ count badge, hamburger (mobile). **Search:** slides down (`max-h` transition), auto-focus, Enter/Escape handling, `onSearch` on submit. **Mobile menu:** full-screen ink overlay (`z-40`), staggered link animation, "Join the Movement" CTA, Escape-to-close, body scroll locked via `overflow:hidden` |
| **Hero** | `id="top"`, `-mt-[4.5rem]` pulls it under the transparent nav, `min-h-[100svh]`, `clip-angle` bottom cut; tangerine kicker "New Season · Terra Drop 01", huge display headline "MOVE WITHOUT LIMITS", 2 CTAs (Shop New Arrivals → `#trending`, Explore Collections → `#collections`), bouncing chevron scroll indicator |
| **CategoryStrip** | `#categories`. Header + "All categories" link. Mobile: `snap-x snap-mandatory` carousel (72% → 45% → 32% card widths); Desktop (`lg`): 5-col grid. Cards: solid `bg-cotton` tiles, image zoom on hover, gradient overlay, number chip on hover, tangerine arrow chip on hover. Reveal delays `i*80ms` |
| **FeaturedProducts** | `#trending`. **Search hub:** if `query` non-empty → filter `PRODUCTS` by name/category (case-insensitive); header shows `Results for "…"` + count + "Clear search"; **no-match state** = dashed empty box with `SearchX` icon + "Show All Products" button. No query → shows `FEATURED_PRODUCTS` as "Trending Now" (2-col mobile / 4-col desktop grid). Staggered reveal `(i % 4) * 70ms` |
| **ProductCard** | Reusable card: solid `bg-cotton` tile that lifts on hover, image (`img-blend`, zoom on hover), badge (tangerine pill if starts with `-`, else ink pill), wishlist heart (top-right; hidden on desktop until hover, **always visible on mobile**; tangerine + filled when wishlisted), desktop quick-add "Add to Cart" slides up on hover, category/name/price block (`oldPrice` strikethrough + tangerine price when on sale), **mobile-only** full-width Add to Cart button below price |
| **SplitPromo** | `#sale`. 2-col grid: image side (warm filter, gradient, floating "From $38" linen card) + tangerine panel (giant "SS" watermark, "New Season. New Gear." headline, "Shop the Drop" CTA). Both sides wrapped in `Reveal` |
| **USPStrip** | 4 value props from `VALUE_PROPS`, icon mapped via `ICONS` lookup object; 2-col mobile / 4-col desktop with `lg:divide-x`; copy hidden on mobile |
| **BestSellers** | `#best-sellers`. Header + prev/next arrow buttons that scroll the track by one card width (`scrollByCard` using first `article` offsetWidth + 24). Track = `snap-x` horizontal scroll (240/270/280px cards), hidden scrollbar |
| **Lookbook** | `#collections`. Sticky intro column (`lg:sticky top-28`); asymmetric grid using each item's `span` (e.g. 2×2 hero tile). Hover: image zoom, "Shop the Look" tag slides up (always visible on mobile), numbered label top-left |
| **Testimonials** | Dark (`bg-ink text-linen`) section; header with 4.8 rating + 5 stars + "12,400+ verified reviews"; 3 cards (bordered, tangerine border on hover), stars, quote, avatar initials (first letters of name), "Verified Buyer" badge |
| **Newsletter** | `#newsletter`. Decorative rotated shapes. Form with required email input; subscribe button with scale hover; on submit → swaps to success panel ("You're in!") via `subscribed` state. **Front-end only — no API call.** |
| **Footer** | Brand (stacked variant) + tagline; social icons (inline SVG: Instagram/Facebook/Twitter/YouTube); 3 link columns (Shop/Help/Company — all links `href="#top"`, cosmetic); bottom bar: copyright © 2026, payment chips (VISA/MASTERCARD/AMEX/UPI/PAYPAL), "EN · USD" button. Giant "ShreemSports" watermark text (`text-[16vw]`, 4.5% opacity) cropped by overflow |
| **CartDrawer** | See §8 |

---

## 8. Cart Drawer — `CartDrawer.jsx`

The only overlay/modal component. Slide-in from right (`max-w-md`), `role="dialog" aria-modal="true"`, backdrop `bg-ink/50 backdrop-blur`. Panel uses solid `bg-linen`.

- **Props:** `open`, `onClose`, `items` (`[{ product, qty }]`), `onUpdateQty`, `onRemove`.
- **Escape** closes; state resets on open.
- **Header:** "Your Cart (n)" + close button.
- **Empty state:** bag icon, "Your cart is empty", "Shop New Arrivals" link → `#trending` (closes drawer).
- **Free-shipping progress:** `$75` threshold; bar width = `min(subtotal/75*100, 100)`%; message "You're $X away…" or "You've unlocked free shipping 🎉".
- **Items list:** image (`img-blend`), category/name, trash to remove, qty stepper (+/−; decrement at qty 1 removes), line total.
- **Totals:** Subtotal, Shipping (free at $0 or ≥$75, else $9), Total = subtotal + shipping.
- **Checkout button** → toggles a demo note ("Checkout is a demo in this build…") — no real checkout.

---

## 9. Shared/Utility Components

### `Reveal.jsx` — scroll-reveal wrapper
- Wraps children; uses `IntersectionObserver` (`threshold: 0.12`, `rootMargin: -40px` bottom) to add `reveal-visible` **once** on first viewport entry, then disconnects.
- Props: `className`, `delay` (stagger via inline `transitionDelay`), `as` (render as any tag, default `div`).
- Respects `prefers-reduced-motion` via CSS.

### `LogoMark.jsx` — brand identity
- `LogoMark`: raw SVG of 3 overlapping angled bars (speed bolt), `currentColor`, `aria-hidden`.
- `Brand`: `variant="inline"` (default — clickable `<a href="#top">` wordmark with tangerine "Sports", hover tilt) or `variant="stacked"` (logo + SHREEM/SPORTS stacked block, used in Footer).
- Color flips via `text-linen`/`text-ink` from parent (inherits `currentColor`).

---

## 10. HTML Shell — `index.html`

- `<title>ShreemSports — Gear Up. Move Better.</title>`
- Full **Open Graph / Twitter** meta set (og:image = Unsplash hero shot).
- `theme-color: #FAF3E1`; inline **SVG favicon** (dark rounded square + tangerine bolt).
- Google Fonts preconnect + **Archivo Black & Inter** stylesheet.
- Body: `<div id="root">` + `/src/main.jsx` module script.

---

## 11. Build & Deployment Notes

- `vite build` outputs to `dist/` (hashed assets; `dist/` is committed in this repo).
- Everything is static — deployable to any static host (Netlify/Vercel/GitHub Pages) with zero config.
- No environment variables, no secrets, no server-side code anywhere.
- No routing library — the whole app is one route; all navigation is **in-page anchors** (`#trending`, `#sale`, `#categories`, `#collections`, `#newsletter`, `#best-sellers`, `#top`).

---

## 12. Conventions & Gotchas (read before editing)

1. **Data-driven content:** never hardcode products/nav/testimonials in components — add to `src/data/site.js` instead.
2. **`u()` image helper:** all Unsplash URLs go through `u(id, w)`; use `w=2000` for hero-scale, `1100` for large editorial, `900` default, `700` for small tiles.
3. **lucide-react v1:** brand/social icons are **not** in the package — they're inline SVGs in `Footer.jsx`. Keep them there if you change the footer.
4. **Tailwind v4:** tokens come from the `@theme` block in `index.css`. Do **not** create a `tailwind.config.js` unless you're deliberately moving to config-based tokens.
5. **Section ids are anchor targets** — keep `id` attributes on sections stable (nav links, hero CTAs, and scroll-to-search depend on them).
6. **`#trending`** is the shared target for: search results scroll, "Shop New Arrivals", "All categories", "Shop the Drop", "Shop the Look", and empty-cart CTA.
7. **Reveal wraps cards** — avoid nesting `Reveal` inside already-revealed containers; use `delay` for stagger instead.
8. **Search is instant-on-submit** (not live-as-you-type): `handleSearch` fires on form submit, scrolls to `#trending`, and the section re-renders filtered results.
9. **Cart/wishlist are not persisted** — state resets on refresh (acceptable for the demo).
10. **No tests/linter/TS** — verify changes by running `npm run build` and eyeballing the dev server.

---

## 13. Quick Reference — Common Tasks

| Task | Where |
|---|---|
| Change product catalog | `src/data/site.js` → `PRODUCTS` |
| Change promo/marquee text | `MARQUEE_MESSAGES` in `site.js` |
| Add nav link | `NAV_LINKS` in `site.js` |
| Change colors/fonts | `@theme` in `src/index.css` |
| Change cart threshold ($75) | `CartDrawer.jsx` (shipping/progress) |
| Change search behavior | `App.jsx` `handleSearch` + `FeaturedProducts.jsx` filter |
| Add a new page section | Create component in `src/components/`, import & place in `App.jsx` `<main>` |
| Rebrand the logo | `LogoMark.jsx` |
| Make UI changes | Tailwind classes inline in JSX; custom CSS only in `index.css` |
| Check production output | `npm run build && npm run preview` |
