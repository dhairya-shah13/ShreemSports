import { ArrowRight, SearchX } from "lucide-react";
import { PRODUCTS } from "../data/site.js";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function FeaturedProducts({
  query,
  onClearSearch,
  wishlist,
  onWishlist,
  onAdd,
}) {
  const q = query.trim().toLowerCase();
  const results = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    : PRODUCTS.filter((p) => p.featured);

  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="trending" className="bg-cotton/50 px-5 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-tangerine">
              Fresh off the line
            </p>
            <h2 className="font-display text-4xl uppercase tracking-tight sm:text-5xl">
              {q ? (
                <>
                  Results for{" "}
                  <span className="text-tangerine">“{query.trim()}”</span>
                </>
              ) : (
                "Trending Now"
              )}
            </h2>
            {q ? (
              <p className="mt-2 text-sm text-ink/60">
                {results.length} match{results.length === 1 ? "" : "es"} ·{" "}
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="font-bold uppercase tracking-wide text-tangerine underline-offset-2 hover:underline"
                >
                  Clear search
                </button>
              </p>
            ) : null}
          </div>
          {!q ? (
            <a
              href="#sale"
              className="group hidden items-center gap-2 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:text-tangerine sm:flex"
            >
              View All
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          ) : null}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={q ? `search-${q}` : "featured-list"}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -15 }}
            transition={{ duration: 0.25 }}
          >
            {results.length > 0 ? (
              <Reveal
                stagger
                staggerChildren={0.06}
                className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6"
              >
                {results.map((product) => (
                  <Reveal key={product.id}>
                    <ProductCard
                      product={product}
                      wishlisted={wishlist.includes(product.id)}
                      onWishlist={onWishlist}
                      onAdd={onAdd}
                    />
                  </Reveal>
                ))}
              </Reveal>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-ink/15 bg-linen/60 px-6 py-20 text-center">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          x: [0, -3, 3, -3, 3, 0],
                        }
                  }
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                >
                  <SearchX className="h-10 w-10 text-ink/30" />
                </motion.div>
                <p className="font-display text-2xl uppercase tracking-tight">
                  Nothing matched “{query.trim()}”
                </p>
                <p className="max-w-sm text-sm text-ink/60">
                  Try “running”, “tee” or “jacket” — or browse the full drop below.
                </p>
                <motion.button
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                  type="button"
                  onClick={onClearSearch}
                  className="mt-2 rounded-md bg-tangerine px-8 py-4 text-sm font-bold uppercase tracking-wide text-linen transition-all duration-200 hover:bg-ink"
                >
                  Show All Products
                </motion.button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <Reveal className="mt-10 text-center sm:hidden">
          <a
            href="#sale"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-ink hover:text-tangerine"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
