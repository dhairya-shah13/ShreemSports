# Changelog

All notable changes to this project will be documented in this file.

---

## Git: Initial project commit & push — August 8, 2026, 17:26 UTC

### What changed

- Created root `.gitignore` excluding `node_modules/` (112 MB of regenerable dependencies) and `ponytail/` (vendored third-party AI-agent toolkit) per owner decision
- Deleted the `undo-backup-2026-08-08/` backup folder on owner request (undo verified earlier)
- Committed the full project (app source, documentation, config, and `dist/` build output) and pushed to `origin/main`

### Why

Owner requested that the backup folder be deleted and "everything" be pushed to `main`. `node_modules/` and the third-party `ponytail/` toolkit were excluded from version control per the owner's explicit choice.

---

## Reverted: Liquid Glass UI Effects — August 8, 2026, 17:21 UTC

### What changed

Per owner approval of `implementationplan.md`, the **Liquid Glass UI Effects** feature (applied earlier on August 8, 2026, 06:37 UTC) was fully reverted. The project returns to its pre-glass state.

**CSS Foundation (`src/index.css`):**
- Removed `.glass`, `.glass-dark`, `.glass-card`, `.glass-overlay` utilities
- Removed `@keyframes shimmer`, `.shimmer`, `.shimmer-hover` sweep animations
- Removed `.glow-border`, `.btn-glow`, `.btn-inner-glow`, `.badge-glow` glow effects
- Removed the `@supports not (backdrop-filter)` fallback block
- Removed `.shimmer` references from the `prefers-reduced-motion` block (pre-existing reduced-motion rules for marquee/chevron/reveal/smooth-scroll retained)

**Components reverted to pre-glass styling:**
- `ProductCard.jsx` — solid `bg-cotton` card (was `.glass-card` + `.glow-border`), removed `.shimmer-hover` image wrapper, `badge-glow`, and `glass`/`btn-glow`/`btn-inner-glow` on both Add-to-Cart buttons
- `Hero.jsx` — removed `btn-glow`/`btn-inner-glow` (primary CTA), `glass`/`btn-inner-glow` (secondary CTA), removed `whileHover` scale on primary CTA, hover transitions back to `duration-300`
- `FeaturedProducts.jsx` — removed `btn-glow`/`btn-inner-glow` and `whileHover` from "Show All Products" button
- `Newsletter.jsx` — removed `btn-glow`/`btn-inner-glow` and `whileHover` from Subscribe button
- `Navbar.jsx` — scrolled-state blur back to 12px, removed tangerine glow shadow ring, removed `shimmer-hover` from nav links, removed `btn-glow`/`btn-inner-glow` from "Join the Movement" CTA
- `CartDrawer.jsx` — panel back to solid `bg-linen` (was `.glass`), removed `btn-glow`/`btn-inner-glow` and `whileHover` from "Shop New Arrivals" and "Checkout" buttons
- `CategoryStrip.jsx` — cards back to solid `bg-cotton`, removed `.glow-border` and the `.glass-overlay` hover element
- `Testimonials.jsx` — removed `.glass-dark` and `.glow-border` from cards (inline border hover transition retained)

**Documentation & build:**
- `Context.md` — removed all Liquid Glass Effects documentation; restored pre-glass component & design-system descriptions
- `dist/` — regenerated via `npm run build` to match the reverted source
- A backup of the pre-revert (glass) files was created in `undo-backup-2026-08-08/` during the undo; deleted on owner request after verification

### Why

The project owner requested that everything done on August 8, 2026, 06:37 UTC be undone, following `RULES.md`. The only change logged at that timestamp was the Liquid Glass UI Effects feature, so it was reverted in full. Because the repository has no usable git history for these files (single empty "Initial commit"; all project files untracked), the revert was reconstructed from this Changelog's original "What changed" list, with unrecorded original values (navbar blur, hero transition duration, testimonial card background) restored on a best-effort basis per owner approval.

---

## Liquid Glass UI Effects — August 8, 2026, 06:37 UTC

### What changed

**CSS Foundation (`src/index.css`):**
- Added `.glass` utility for base glassmorphism panels (linen/cotton tones with 12px blur)
- Added `.glass-dark` utility for dark ink-based glass panels (for testimonial cards)
- Added `.glass-card` utility with hover enhancement (background shift, border glow)
- Added `.glass-overlay` utility for semi-transparent glass overlays on images
- Added `@keyframes shimmer` and `.shimmer` / `.shimmer-hover` for reflective sweep animations
- Added `.glow-border` for gradient border glow on hover
- Added `.btn-glow` and `.btn-inner-glow` for button glow effects
- Added `.badge-glow` for micro-glow effect on badges
- Added `@supports` fallback for browsers without `backdrop-filter` support
- Added reduced-motion fallbacks for all new animations

**Product Cards (`src/components/ProductCard.jsx`):**
- Replaced solid `bg-cotton` background with `.glass-card` effect
- Added `.glow-border` for gradient border glow on hover
- Wrapped product image in `.shimmer-hover` container for reflective sweep
- Added `.badge-glow` to product badges for subtle micro-glow
- Enhanced quick-add button with `.glass`, `.btn-glow`, `.btn-inner-glow` classes
- Enhanced mobile add-to-cart button with `.btn-glow`, `.btn-inner-glow` classes

**Hero Section (`src/components/Hero.jsx`):**
- Added `whileHover={{ scale: 1.02 }}` to primary CTA button
- Added `.btn-glow` and `.btn-inner-glow` to primary button
- Added `.glass` and `.btn-inner-glow` to secondary (outline) button
- Enhanced button hover transitions to `duration-200`

**Featured Products (`src/components/FeaturedProducts.jsx`):**
- Enhanced "Show All Products" button with `.btn-glow`, `.btn-inner-glow`
- Added `whileHover={{ scale: 1.02 }}` animation

**Newsletter (`src/components/Newsletter.jsx`):**
- Enhanced subscribe button with `.btn-glow`, `.btn-inner-glow`
- Added `whileHover={{ scale: 1.02 }}` animation

**Navbar (`src/components/Navbar.jsx`):**
- Enhanced scrolled state glassmorphism: increased blur to 16px, adjusted shadow
- Added subtle tangerine glow to box-shadow on scrolled state
- Added `.shimmer-hover` to nav links for subtle sweep effect
- Enhanced "Join the Movement" button with `.btn-glow`, `.btn-inner-glow`

**Cart Drawer (`src/components/CartDrawer.jsx`):**
- Applied `.glass` effect to drawer panel (replaced solid `bg-linen`)
- Enhanced "Shop New Arrivals" button with `.btn-glow`, `.btn-inner-glow`
- Enhanced Checkout button with `.btn-glow`, `.btn-inner-glow`
- Added `whileHover={{ scale: 1.02 }}` to both buttons

**Category Strip (`src/components/CategoryStrip.jsx`):**
- Replaced `bg-cotton` with `.glass-card` and `.glow-border` on category cards
- Added `.glass-overlay` that appears on hover for additional depth
- Enhanced card hover with background shift and border glow

**Testimonials (`src/components/Testimonials.jsx`):**
- Applied `.glass-dark` effect to testimonial cards
- Added `.glow-border` for tangerine border glow on hover
- Removed inline background/border transitions (now handled by CSS utilities)

### Why

The user requested enhanced visual effects to modernize the UI with a "liquid glass" aesthetic. The glassmorphism approach with warm brand colors (linen/cotton/tangerine) creates a premium, polished feel while maintaining the earthy, athletic brand identity.

### Design Decisions

1. **CSS utilities over component abstraction** — Kept glass logic in CSS classes rather than creating wrapper components, matching existing project patterns
2. **Warm brand colors** — Used linen/cotton as glass base (not white/gray) to preserve brand identity
3. **Subtle shimmer** — Kept animations understated for elegance, avoiding over-engineered effects
4. **Progressive enhancement** — Added solid background fallback for browsers without backdrop-filter support
5. **Accessibility maintained** — All animations respect `prefers-reduced-motion`, contrast ratios preserved

### Performance Considerations

- Used GPU-accelerated properties only (`transform`, `opacity`)
- Limited blur radius to 12-16px for performance
- Used `will-change` only where necessary (existing `.reveal`)
- Added browser fallbacks for older browsers

### Browser Compatibility

- Safari: included `-webkit-backdrop-filter` prefix
- Firefox: limited blur to 12-16px
- Older browsers: solid background fallback via `@supports`

---

## Initial Build — Prior to August 8, 2026

Initial project structure with React 19, Vite 8, Tailwind CSS v4, and lucide-react icons. Core e-commerce storefront with product browsing, cart functionality, wishlist, search, and responsive design.
