# Implementation Plan — Undo "Liquid Glass UI Effects" (August 8, 2026, 06:37 UTC)

**Date:** August 8, 2026
**Requested by:** Project owner
**Status:** ✅ **Approved & executed** (approved via owner sign-off; undo completed August 8, 2026, 17:21 UTC)

---

## 1. Objective

Undo **everything** done on August 8, 2026, 06:37 UTC.

Per `Changelog.md`, exactly **one change set** exists at that timestamp:
**"Liquid Glass UI Effects"** (the only entry after "Initial Build"). No other
work occurred at that time. Therefore, the undo scope = reverting the liquid
glass feature in full, returning the app to its pre-glass state, and updating
the mandatory documentation (`Context.md`, `Changelog.md`) to reflect the new
state per RULES.md §8.1.

## 2. What will change (files)

### 2.1 Source files to revert (9 files)

| # | File | Glass additions to remove |
|---|---|---|
| 1 | `src/index.css` | All liquid-glass CSS: `.glass`, `.glass-dark`, `.glass-card`, `.glass-overlay`, `@keyframes shimmer`, `.shimmer`, `.shimmer-hover`, `.glow-border`, `.btn-glow`, `.btn-inner-glow`, `.badge-glow`, the `@supports not (backdrop-filter)` fallback, and the `.shimmer`-related lines in the `prefers-reduced-motion` block |
| 2 | `src/components/ProductCard.jsx` | `.glass-card` + `.glow-border` on card, `.shimmer-hover` image wrapper, `badge-glow` on badge, `glass`/`btn-glow`/`btn-inner-glow` on both Add-to-Cart buttons |
| 3 | `src/components/Hero.jsx` | `btn-glow`/`btn-inner-glow` on primary CTA, `glass`/`btn-inner-glow` on secondary CTA, `whileHover={{ scale: 1.02 }}` on primary CTA, `duration-200` hover transitions (→ pre-glass duration) |
| 4 | `src/components/FeaturedProducts.jsx` | `btn-glow`/`btn-inner-glow` + `whileHover` on "Show All Products" button |
| 5 | `src/components/Newsletter.jsx` | `btn-glow`/`btn-inner-glow` + `whileHover` on Subscribe button |
| 6 | `src/components/Navbar.jsx` | Scrolled-state blur 16px→12px, tangerine glow ring in scrolled box-shadow, `shimmer-hover` on nav links, `btn-glow`/`btn-inner-glow` on "Join the Movement" CTA |
| 7 | `src/components/CartDrawer.jsx` | `.glass` on drawer panel (→ solid `bg-linen`), `btn-glow`/`btn-inner-glow` + `whileHover` on "Shop New Arrivals" and "Checkout" buttons |
| 8 | `src/components/CategoryStrip.jsx` | `.glass-card` + `.glow-border` on cards (→ solid `bg-cotton`), `.glass-overlay` hover overlay element |
| 9 | `src/components/Testimonials.jsx` | `.glass-dark` + `.glow-border` on testimonial cards |

### 2.2 Documentation / artifacts

| # | File | Change |
|---|---|---|
| 10 | `Changelog.md` | Add a new reverse-chronological entry (RULES §8.1) documenting the undo run |
| 11 | `Context.md` | Remove all "Liquid Glass Effects" documentation; restore pre-glass descriptions for Navbar, Hero, CategoryStrip, ProductCard, Testimonials, Newsletter, CartDrawer, and the design-token table |
| 12 | `dist/` (generated) | Regenerate via `npm run build` — current `dist/` CSS still contains the glass styles; must be rebuilt to match reverted source |

### 2.3 Confirmed out of scope

- All other components (`App.jsx`, `AnnouncementBar`, `BestSellers`, `Lookbook`,
  `SplitPromo`, `USPStrip`, `Footer`, `Reveal`, `LogoMark`) and `src/data/site.js`
  — code search found **zero** glass/shimmer/glow references in them.
- No dependency, config, or data changes. No new dependencies (RULES §18).
- `@keyframes section-pulse-kf` / `.section-pulse` and all other pre-existing CSS
  in `index.css` are **not** part of the glass change (not listed in Changelog)
  and will be left untouched.

## 3. Why

The project owner requested that everything done on August 8, 2026, 06:37 UTC be
undone, following `RULES.md`. The only work logged at that timestamp is the
Liquid Glass UI Effects feature, so this plan fully reverts it.

## 4. Approach & design decisions

### 4.1 Reconstruction, not git revert

The repository has **no recoverable git history** for these files:

- `git log` shows a single `Initial commit` (4550beb);
- `git status` shows **all** project files (`src/`, `index.html`, docs, etc.) as
  **untracked** — the pre-glass versions were never committed.

Therefore the pre-glass file contents cannot be restored verbatim from version
control. The revert is **reconstructed from the detailed "What changed" list in
`Changelog.md`**, which itemizes, per file, exactly what was added/replaced.
For each item, we remove what the Changelog says was added and restore what the
Changelog says it replaced (e.g. `.glass-card` → solid `bg-cotton`, `.glass` →
solid `bg-linen`).

### 4.2 Decision rules (applied consistently)

1. **Remove everything the Changelog says was added** for this feature.
2. **Restore what the Changelog says was replaced** (`bg-cotton`, `bg-linen`,
   inline transitions, etc.).
3. **Keep everything not mentioned in the Changelog** (framer-motion behaviors
   like wishlist burst / added-state, `whileTap`, layout, etc.) — these
   pre-existed.
4. Where an original value is not recorded (see §5), use the **minimal-change
   reconstruction** consistent with the codebase's existing patterns and flag it
   as an assumption for the owner.

### 4.3 Per-file revert detail (what the code will look like after)

**`src/index.css`** — delete the entire "Liquid Glass Effects" section (the
`.glass` block through the `@supports not (backdrop-filter)` fallback). In the
existing `prefers-reduced-motion` block, delete the `.shimmer` entry from the
`animation: none` group and delete the `.shimmer-hover::before { animation: none; }`
rule; keep the pre-existing `.animate-marquee`, `.animate-chevron`,
`.section-pulse`, `.reveal`, and `html` rules.

**`ProductCard.jsx`** —
- `<motion.article>` class: `group glass-card glow-border relative flex flex-col overflow-hidden rounded-xl` → `group relative flex flex-col overflow-hidden rounded-xl bg-cotton`
- Remove `<div className="shimmer-hover">` wrapper; render `<img>` directly.
- Badge: drop `badge-glow`.
- Quick-add button: drop `btn-glow btn-inner-glow glass`.
- Mobile add-to-cart button: drop `btn-glow btn-inner-glow`.

**`Hero.jsx`** —
- Primary CTA: drop `btn-glow btn-inner-glow` classes and `whileHover={{ scale: 1.02 }}` (keep `whileTap`).
- Secondary CTA: drop `glass btn-inner-glow` (keep `whileHover` — Changelog does not list it as added for this button).
- Both CTAs: `transition-all duration-200` → `transition-all duration-300` (assumption, see §5).

**`FeaturedProducts.jsx`** — "Show All Products": drop `btn-glow btn-inner-glow` and `whileHover`.

**`Newsletter.jsx`** — Subscribe: drop `btn-glow btn-inner-glow` and `whileHover`.

**`Navbar.jsx`** —
- Scrolled state: `backdropFilter: "blur(16px)"` → `"blur(12px)"`; box-shadow drops the tangerine ring (`0 0 0 1px rgba(255,109,31,0.05)`), keeping the core `0 8px 32px rgba(34,34,34,0.08)`.
- Nav links: drop `shimmer-hover`.
- "Join the Movement": drop `btn-glow btn-inner-glow` (keep `whileHover`/`whileTap` — not listed as added).

**`CartDrawer.jsx`** —
- Panel: `glass fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col shadow-2xl` → `fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-linen shadow-2xl`.
- "Shop New Arrivals" & "Checkout": drop `btn-glow btn-inner-glow` and `whileHover` (keep `whileTap`).

**`CategoryStrip.jsx`** —
- Card link: `group glass-card glow-border relative block aspect-[4/5] overflow-hidden rounded-xl` → `group relative block aspect-[4/5] overflow-hidden rounded-xl bg-cotton`.
- Remove the `<div className="glass-overlay …" />` hover overlay element.

**`Testimonials.jsx`** — Card: drop `glass-dark glow-border`, keeping the
existing inline `transition-all duration-300 hover:border-tangerine/40` (this
restores the inline border/background transitions the change removed).

## 5. Assumptions (RULES §1.3 — explicitly flagged)

Because the original files are unrecoverable from git, the following values are
**reconstructed guesses** and will be confirmed with the owner before execution:

1. **Navbar scrolled blur** was `12px` before the change ("increased blur to 16px").
2. **Navbar scrolled shadow** core was `0 8px 32px rgba(34,34,34,0.08)` with no
   tangerine ring.
3. **Hero button transition duration** was `duration-300` before the change
   ("enhanced … to `duration-200`").
4. **Testimonial cards** had no glass background pre-change (transparent over the
   ink section, with inline `transition-all duration-300 hover:border-tangerine/40`).
5. **Hero secondary CTA `whileHover`** pre-existed (Changelog lists only class
   additions for it); same for Navbar "Join the Movement" `whileHover`.
6. `bg-cotton` / `bg-linen` were the exact solid replacements named in the Changelog.

If the owner recalls different original values, the plan will be adjusted
before execution (§2.4 re-approval).

## 6. Risks, edge cases, implications

| Risk | Assessment |
|---|---|
| Visual difference vs. true original | Real but bounded — revert is Changelog-driven; assumptions in §5 minimize guesswork. Mitigated by owner review before and after execution. |
| `dist/` hash changes | Expected — `npm run build` regenerates hashed assets. `dist/` is generated output (per `Context.md`), untracked in git. |
| Backdrop-filter fallback removed | Correct — browsers without `backdrop-filter` no longer need a glass fallback because there is no glass. |
| Reduced-motion users | Unaffected — pre-existing reduced-motion rules (marquee, chevron, reveal, smooth scroll) are kept. |
| Performance | Net **improvement** — removing `backdrop-filter`/blur layers reduces compositing cost. |
| Security | No security impact. No secrets, no new deps, no input handling involved. |
| Data | No data affected (no backend, no persistence). |

## 7. Validation (RULES §13.5)

1. `npm run build` — must complete successfully (project has **no test
   framework, linter, or typechecker**; per `Context.md` §2, build is the
   project's only verification gate).
2. Post-build grep: confirm **zero** occurrences of `glass`, `shimmer`, `glow`,
   `backdrop-filter` in `src/`.
3. Optional: run `npm run dev` and smoke-test the page in a browser
   (hero CTAs, product cards, category cards, cart drawer, testimonials) —
   offered to the owner; not required for "done".

## 8. Rollback & recovery (RULES §49)

- **Backup:** before editing, the current (glass) versions of the 9 source files
  will be copied to `undo-backup-2026-08-08/` so the glass feature can be
  restored 1:1 if the owner is unsatisfied. The backup folder will be deleted
  only after the owner confirms the undo is correct.
- The full glass change remains documented in `Changelog.md` (reverse-changelog
  re-application = restore path).
- No irreversible operations are performed (no `git reset --hard`, no deletion
  of user work).

## 9. Definition of Done (RULES §14)

- [ ] All 9 source files reverted per §4.3
- [ ] `npm run build` passes; `dist/` regenerated
- [ ] Zero glass/shimmer/glow/backdrop references remain in `src/`
- [ ] `Changelog.md` updated with an entry for this undo run
- [ ] `Context.md` updated — liquid-glass docs removed, pre-glass descriptions restored
- [ ] Final diff reviewed file-by-file; no unintended files changed
- [ ] Backup folder handled per owner preference
- [ ] Final change report delivered (RULES §54)

## 10. Execution order

1. Owner approves this plan (§2.2) — or requests adjustments.
2. Copy backup of the 9 affected source files to `undo-backup-2026-08-08/`.
3. Revert `src/index.css` (glass CSS removal).
4. Revert the 8 component files.
5. Update `Context.md` and `Changelog.md`.
6. Run `npm run build`; run post-build grep verification.
7. Review final diff; report to owner; resolve backup folder.
