import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import AnnouncementBar from "./components/AnnouncementBar.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategoryStrip from "./components/CategoryStrip.jsx";
import FeaturedProducts from "./components/FeaturedProducts.jsx";
import SplitPromo from "./components/SplitPromo.jsx";
import USPStrip from "./components/USPStrip.jsx";
import BestSellers from "./components/BestSellers.jsx";
import Lookbook from "./components/Lookbook.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { PRODUCTS } from "./data/site.js";

export default function App() {
  const [cart, setCart] = useState([]); // [{ id, qty }]
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3600);
  };

  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const id = href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          element.classList.remove("section-pulse");
          void element.offsetWidth; // force reflow
          element.classList.add("section-pulse");
          setTimeout(() => {
            element.classList.remove("section-pulse");
          }, 1000);
        }
      }
    };
    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      clearTimeout(toastTimer.current);
    };
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id: product.id, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Mirror wishlist in a ref so toggle reads the latest committed state
  // (avoids stale-closure duplicates on rapid toggles)
  const wishlistRef = useRef(wishlist);
  useEffect(() => {
    wishlistRef.current = wishlist;
  }, [wishlist]);

  const toggleWishlist = (id) => {
    const adding = !wishlistRef.current.includes(id);
    setWishlist(
      adding
        ? [...wishlistRef.current, id]
        : wishlistRef.current.filter((w) => w !== id)
    );
    showToast(
      adding ? "Saved to your wishlist" : "Removed from your wishlist"
    );
  };

  const handleSearch = (value) => {
    setQuery(value);
    document
      .getElementById("trending")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => ({
          product: PRODUCTS.find((p) => p.id === item.id),
          qty: item.qty,
        }))
        .filter((item) => item.product),
    [cart]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <AnnouncementBar />
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
        onWishlistOpen={() =>
          showToast(
            wishlist.length > 0
              ? `${wishlist.length} item${wishlist.length === 1 ? "" : "s"} in your wishlist`
              : "Your wishlist is empty — tap the ♥ on any product"
          )
        }
        onSearch={handleSearch}
      />

      <main>
        <Hero />
        <CategoryStrip />
        <FeaturedProducts
          query={query}
          onClearSearch={() => setQuery("")}
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          onAdd={addToCart}
        />
        <SplitPromo />
        <USPStrip />
        <BestSellers
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          onAdd={addToCart}
        />
        <Lookbook />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
      />

      {/* Wishlist toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 0, y: 10 } : { opacity: 0, y: 24, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, x: "-50%" }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
          >
            <div className="flex items-center gap-3 whitespace-nowrap rounded-md bg-ink px-6 py-4 text-sm font-semibold text-linen shadow-xl">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-tangerine" />
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
