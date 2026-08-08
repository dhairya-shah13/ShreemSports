import { Heart, Plus, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function ProductCard({ product, wishlisted, onWishlist, onAdd }) {
  const onSale = product.oldPrice != null;
  const shouldReduceMotion = useReducedMotion();
  const [added, setAdded] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const prevWishlisted = useRef(wishlisted);
  useEffect(() => {
    if (wishlisted && !prevWishlisted.current) {
      setShowBurst(true);
      const t = setTimeout(() => setShowBurst(false), 600);
      return () => clearTimeout(t);
    }
    prevWishlisted.current = wishlisted;
  }, [wishlisted]);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  const quickAddVariants = {
    initial: { y: 48, opacity: 0 },
    hover: { y: 0, opacity: 1 },
  };

  return (
    <motion.article
      initial="initial"
      whileHover="hover"
      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
      whileHover={shouldReduceMotion ? {} : { y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-cotton"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-linen">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="img-blend aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Badge */}
        {product.badge ? (
          <motion.span
            initial={shouldReduceMotion ? {} : { scale: 0 }}
            animate={shouldReduceMotion ? {} : { scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider ${
              product.badge.startsWith("-")
                ? "bg-tangerine text-linen"
                : "bg-ink text-linen"
            }`}
          >
            {product.badge}
          </motion.span>
        ) : null}

        {/* Wishlist */}
        <button
          type="button"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onWishlist(product.id);
          }}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
            wishlisted
              ? "bg-tangerine text-linen"
              : "bg-linen/90 text-ink opacity-0 hover:bg-tangerine hover:text-linen group-hover:opacity-100 max-sm:opacity-100"
          }`}
        >
          <motion.span
            key={wishlisted ? "wishlisted" : "not-wishlisted"}
            initial={shouldReduceMotion ? {} : { scale: 0.8 }}
            animate={shouldReduceMotion ? {} : { scale: [1, 1.4, 1] }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center"
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </motion.span>

          {showBurst && !shouldReduceMotion && (
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {[0, 72, 144, 216, 288].map((angle, idx) => (
                <motion.span
                  key={idx}
                  initial={{ scale: 0.6, opacity: 1, x: 0, y: 0 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos((angle * Math.PI) / 180) * 18,
                    y: Math.sin((angle * Math.PI) / 180) * 18,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute h-1.5 w-1.5 rounded-full bg-tangerine"
                />
              ))}
            </span>
          )}
        </button>

        {/* Quick add — slides up on hover (desktop only) */}
        <motion.button
          type="button"
          variants={shouldReduceMotion ? {} : quickAddVariants}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          onClick={handleAdd}
          className="absolute inset-x-3 bottom-3 hidden items-center justify-center gap-2 rounded-md border border-ink/20 bg-ink/85 py-3 text-xs font-bold uppercase tracking-widest text-linen opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-tangerine/40 hover:bg-ink group-hover:opacity-100 sm:flex"
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Check className="h-4 w-4 text-tangerine" />
                Added!
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Plus className="h-4 w-4" />
                Add to Cart
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/50">
          {product.category}
        </p>
        <h3 className="mt-1 font-display text-base uppercase tracking-tight">
          {product.name}
        </h3>

        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span
            className={`text-lg font-bold ${onSale ? "text-tangerine" : "text-ink"}`}
          >
            ${product.price}
          </span>
          {onSale ? (
            <span className="text-sm font-medium text-ink/40 line-through">
              ${product.oldPrice}
            </span>
          ) : null}
        </div>

        {/* Mobile quick add — sits below the price */}
        <motion.button
          whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
          type="button"
          onClick={handleAdd}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-tangerine py-2.5 text-xs font-bold uppercase tracking-widest text-linen transition-all duration-200 hover:bg-ink sm:hidden"
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span
                key="added-mob"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5"
              >
                <Check className="h-4 w-4" />
                Added!
              </motion.span>
            ) : (
              <motion.span
                key="add-mob"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5"
              >
                <Plus className="h-4 w-4" />
                Add to Cart
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.article>
  );
}
