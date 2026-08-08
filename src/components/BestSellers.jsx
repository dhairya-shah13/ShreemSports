import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BEST_SELLERS } from "../data/site.js";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

export default function BestSellers({ wishlist, onWishlist, onAdd }) {
  const trackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollLimits = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4
    );
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    
    // Initial check
    checkScrollLimits();

    // Check on scroll
    track.addEventListener("scroll", checkScrollLimits, { passive: true });
    
    // Check on window resize
    window.addEventListener("resize", checkScrollLimits);
    
    return () => {
      track.removeEventListener("scroll", checkScrollLimits);
      window.removeEventListener("resize", checkScrollLimits);
    };
  }, []);

  const scrollByCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const amount = (card?.offsetWidth ?? 280) + 24;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="best-sellers" className="bg-linen px-5 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-tangerine">
              Crowd favorites
            </p>
            <h2 className="font-display text-4xl uppercase tracking-tight sm:text-5xl">
              Best Sellers
            </h2>
            <span className="mt-4 block h-1.5 w-16 bg-tangerine" />
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <motion.button
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              animate={{ opacity: canScrollLeft ? 1 : 0.4 }}
              disabled={!canScrollLeft}
              transition={{ duration: 0.2 }}
              type="button"
              aria-label="Previous products"
              onClick={() => scrollByCard(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-linen disabled:pointer-events-none"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              animate={{ opacity: canScrollRight ? 1 : 0.4 }}
              disabled={!canScrollRight}
              transition={{ duration: 0.2 }}
              type="button"
              aria-label="Next products"
              onClick={() => scrollByCard(1)}
              className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-linen disabled:pointer-events-none"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </div>
        </Reveal>
      </div>

      <Reveal className="mx-auto max-w-7xl">
        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 lg:mx-0 lg:px-0"
        >
          {BEST_SELLERS.map((product) => (
            <div
              key={product.id}
              className="w-[240px] shrink-0 snap-start sm:w-[270px] lg:w-[280px]"
            >
              <ProductCard
                product={product}
                wishlisted={wishlist.includes(product.id)}
                onWishlist={onWishlist}
                onAdd={onAdd}
              />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
