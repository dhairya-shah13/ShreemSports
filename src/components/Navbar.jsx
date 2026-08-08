import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { Brand } from "./LogoMark.jsx";
import { NAV_LINKS } from "../data/site.js";

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function IconButton({
  label,
  onClick,
  children,
  badge,
  className = "",
  shouldReduceMotion = false,
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`relative flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-current/10 ${className}`}
    >
      {children}
      <AnimatePresence>
        {badge ? (
          <motion.span
            key={badge}
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.8 }}
            animate={shouldReduceMotion ? { scale: 1 } : { scale: [1, 1.3, 1] }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-tangerine px-1 text-[10px] font-bold leading-none text-linen"
          >
            {badge}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}

export default function Navbar({
  cartCount,
  wishlistCount,
  onCartOpen,
  onWishlistOpen,
  onSearch,
}) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchInputRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the search bar with Escape
  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  // Focus the search input when it opens
  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  /* When search is open the header goes solid (linen bg, ink text) so the
     search form stays readable even over the dark hero */
  const solid = !open && (scrolled || searchOpen);

  const submitSearch = (e) => {
    e.preventDefault();
    const value = searchValue.trim();
    if (!value) return;
    onSearch(value);
    setSearchOpen(false);
    setSearchValue("");
  };

  return (
    <>
      <motion.header
        animate={
          solid
            ? {
                backgroundColor: "rgba(250, 243, 225, 0.85)",
                backdropFilter: "blur(12px)",
                borderBottomColor: "rgba(34, 34, 34, 0.1)",
                color: "#222222",
                boxShadow: "0 8px 32px rgba(34, 34, 34, 0.08)",
              }
            : {
                backgroundColor: "rgba(250, 243, 225, 0)",
                backdropFilter: "blur(0px)",
                borderBottomColor: "rgba(34, 34, 34, 0)",
                color: "#faf3e1",
                boxShadow: "0 0px 0px 0px rgba(0, 0, 0, 0)",
              }
        }
        transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b"
      >
        <nav className="flex items-center justify-between px-5 py-4 lg:px-12 lg:py-5">
          {/* Left: brand */}
          <Brand className="" />

          {/* Center: links (desktop) */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`nav-link relative rounded-md px-3 py-1.5 text-[0.82rem] font-semibold uppercase tracking-[0.12em] transition-all duration-200 ${
                    link.sale
                      ? "text-tangerine hover:text-tangerine/70"
                      : "hover:text-tangerine"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: actions */}
          <div className="flex items-center gap-1 lg:gap-2">
            <IconButton
              label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              shouldReduceMotion={shouldReduceMotion}
            >
              <Search className="h-5 w-5" />
            </IconButton>
            <IconButton label="Account" shouldReduceMotion={shouldReduceMotion} className="hidden sm:flex">
              <User className="h-5 w-5" />
            </IconButton>
            <IconButton
              label="Wishlist"
              onClick={onWishlistOpen}
              badge={wishlistCount > 0 ? wishlistCount : undefined}
              shouldReduceMotion={shouldReduceMotion}
              className="hidden sm:flex"
            >
              <Heart className="h-5 w-5" />
            </IconButton>
            <IconButton
              label="Cart"
              onClick={onCartOpen}
              badge={cartCount > 0 ? cartCount : undefined}
              shouldReduceMotion={shouldReduceMotion}
            >
              <ShoppingBag className="h-5 w-5" />
            </IconButton>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-current/10 lg:hidden"
            >
              {open ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Search bar — slides down under the nav */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden bg-linen border-t border-ink/10"
            >
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-3 bg-linen px-5 py-4 lg:px-12"
              >
                <Search className="h-5 w-5 shrink-0 text-tangerine" />
                <input
                  ref={searchInputRef}
                  type="search"
                  name="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search shoes, tees, jackets…"
                  aria-label="Search products"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-tangerine px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-linen transition-colors hover:bg-ink"
                >
                  Go
                </button>
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                  className="shrink-0 text-ink/50 transition-colors hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink text-linen lg:hidden"
          >
            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-8 pb-10 pt-28">
              <motion.ul
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: shouldReduceMotion ? 0 : 0.07,
                      delayChildren: shouldReduceMotion ? 0 : 0.1,
                    },
                  },
                }}
                initial="hidden"
                animate="visible"
                className="space-y-2"
              >
                {NAV_LINKS.map((link) => (
                  <motion.li
                    key={link.label}
                    variants={{
                      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
                      visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 22 } },
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block font-display text-5xl uppercase tracking-tight transition-colors ${
                        link.sale
                          ? "text-tangerine"
                          : "text-linen hover:text-tangerine"
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.35, duration: 0.4 }}
              >
                <p className="mb-4 text-xs uppercase tracking-[0.3em] text-linen/50">
                  Free shipping over $75 · 30-day returns
                </p>
                <motion.a
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                  href="#newsletter"
                  onClick={() => setOpen(false)}
                  className="inline-block rounded-md bg-tangerine px-8 py-4 font-bold uppercase tracking-wide text-linen transition-all duration-200 hover:bg-linen hover:text-ink"
                >
                  Join the Movement
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
