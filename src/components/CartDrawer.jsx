import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function CartDrawer({
  open,
  onClose,
  items, // [{ product, qty }]
  onUpdateQty,
  onRemove,
}) {
  const [demoNote, setDemoNote] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (open) setDemoNote(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const subtotal = items.reduce(
    (sum, { product, qty }) => sum + product.price * qty,
    0
  );
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 9;
  const freeShippingProgress = Math.min((subtotal / 75) * 100, 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-[60] bg-ink/50 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { x: 0 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={shouldReduceMotion ? { duration: 0.15 } : { type: "spring", damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-linen shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="flex items-center gap-2.5 font-display text-xl uppercase tracking-tight">
                <ShoppingBag className="h-5 w-5 text-tangerine" />
                Your Cart
                <span className="text-sm font-sans text-ink/50">
                  ({items.reduce((n, i) => n + i.qty, 0)})
                </span>
              </h2>
              <motion.button
                whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                type="button"
                aria-label="Close cart"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-ink/5"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {items.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-cotton text-tangerine">
                  <ShoppingBag className="h-9 w-9" />
                </span>
                <p className="font-display text-2xl uppercase tracking-tight">
                  Your cart is empty
                </p>
                <p className="text-sm leading-relaxed text-ink/60">
                  Gear up for your next move — the new drop is waiting.
                </p>
                <motion.a
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                  href="#trending"
                  onClick={onClose}
                  className="mt-2 rounded-md bg-tangerine px-8 py-4 text-sm font-bold uppercase tracking-wide text-linen transition-all duration-200 hover:bg-ink"
                >
                  Shop New Arrivals
                </motion.a>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="border-b border-ink/10 bg-cotton/60 px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink/70">
                    <AnimatePresence mode="wait">
                      {shipping === 0 ? (
                        <motion.span
                          key="unlocked"
                          initial={shouldReduceMotion ? {} : { scale: 0.92, y: 2 }}
                          animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1], y: 0 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className="inline-block"
                        >
                          You've unlocked free shipping 🎉
                        </motion.span>
                      ) : (
                        <motion.span
                          key="away"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          You're ${75 - subtotal} away from free shipping
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </p>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                    <motion.div
                      className="h-full rounded-full bg-tangerine"
                      initial={{ width: 0 }}
                      animate={{ width: `${freeShippingProgress}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    />
                  </div>
                </div>

                {/* Items */}
                <motion.ul
                  layout
                  className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6"
                >
                  <AnimatePresence initial={false}>
                    {items.map(({ product, qty }) => (
                      <motion.li
                        layout
                        key={product.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          opacity: { duration: 0.18 },
                          height: { duration: 0.28 },
                          layout: { type: "spring", stiffness: 500, damping: 30 },
                        }}
                        className="flex gap-4 py-5 overflow-hidden"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-linen">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="img-blend h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/50">
                                {product.category}
                              </p>
                              <p className="mt-0.5 font-display text-sm uppercase tracking-tight">
                                {product.name}
                              </p>
                            </div>
                            <motion.button
                              whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                              type="button"
                              aria-label={`Remove ${product.name}`}
                              onClick={() => onRemove(product.id)}
                              className="text-ink/40 transition-colors hover:text-tangerine"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-md border border-ink/15 bg-linen">
                              <motion.button
                                whileTap={shouldReduceMotion ? {} : { scale: 0.85 }}
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => onUpdateQty(product.id, qty - 1)}
                                className="flex h-8 w-8 items-center justify-center transition-colors hover:text-tangerine"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </motion.button>
                              <span className="w-8 text-center text-sm font-bold">
                                {qty}
                              </span>
                              <motion.button
                                whileTap={shouldReduceMotion ? {} : { scale: 0.85 }}
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => onUpdateQty(product.id, qty + 1)}
                                className="flex h-8 w-8 items-center justify-center transition-colors hover:text-tangerine"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </motion.button>
                            </div>
                            <p className="text-base font-bold">${product.price * qty}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>

                {/* Footer */}
                <div className="border-t border-ink/10 px-6 py-6 bg-linen">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink/60">Subtotal</span>
                    <span className="font-bold">${subtotal}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-ink/60">Shipping</span>
                    <span className="font-bold">
                      {shipping === 0 ? "Free" : `$${shipping}`}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
                    <span className="font-display text-lg uppercase tracking-tight">
                      Total
                    </span>
                    <span className="font-display text-xl text-tangerine">
                      ${subtotal + shipping}
                    </span>
                  </div>
                  <motion.button
                    whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                    type="button"
                    onClick={() => setDemoNote(true)}
                    className="mt-5 w-full rounded-md bg-ink py-4 text-sm font-bold uppercase tracking-wide text-linen transition-all duration-200 hover:bg-tangerine"
                  >
                    Checkout
                  </motion.button>
                  <AnimatePresence>
                    {demoNote && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 rounded-md bg-cotton px-4 py-3 text-center text-xs text-ink/70 overflow-hidden"
                      >
                        🎉 Nice! Checkout is a demo in this build — you can reset by
                        clearing the cart.
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {!demoNote && (
                    <p className="mt-3 text-center text-xs text-ink/50">
                      Free shipping over $75 · 30-day returns
                    </p>
                  )}
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
