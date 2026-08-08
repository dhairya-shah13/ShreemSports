import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden bg-cotton px-5 py-20 lg:px-12 lg:py-28"
    >
      {/* Decorative shapes */}
      <motion.span
        animate={shouldReduceMotion ? {} : { rotate: [12, 18, 12], x: [0, 4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-3xl bg-tangerine/10"
      />
      <motion.span
        animate={shouldReduceMotion ? {} : { rotate: [-12, -18, -12], y: [0, 4, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-3xl bg-ink/5"
      />

      <Reveal className="relative mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-tangerine">
          Never miss a drop
        </p>
        <h2 className="font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl">
          Join the Movement
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-ink/70">
          Early access to drops, members-only colorways and 10% off your first
          order. No spam — just the good stuff.
        </p>

        <AnimatePresence mode="wait">
          {subscribed ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="mx-auto mt-9 flex max-w-md items-center justify-center gap-3 rounded-md border-2 border-tangerine bg-linen px-6 py-5"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 text-tangerine" />
              <p className="text-left text-sm font-semibold">
                You're in! Watch your inbox for the first drop.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-md border border-ink/20 bg-linen px-5 py-4 text-sm text-ink placeholder:text-ink/40 focus:border-tangerine focus:outline-none focus:ring-2 focus:ring-tangerine/30 transition-all duration-300"
              />
              <motion.button
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                type="submit"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-tangerine px-8 py-4 text-sm font-bold uppercase tracking-wide text-linen transition-all duration-200 hover:bg-ink"
              >
                Subscribe
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        <p className="mt-4 text-xs text-ink/50">
          By subscribing you agree to our terms. Unsubscribe anytime.
        </p>
      </Reveal>
    </section>
  );
}
