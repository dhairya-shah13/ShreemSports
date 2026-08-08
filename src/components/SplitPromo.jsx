import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

export default function SplitPromo() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="sale" className="overflow-hidden bg-linen">
      <div className="grid lg:grid-cols-2">
        {/* Image side */}
        <Reveal direction="right" className="relative min-h-[320px] overflow-hidden bg-ink sm:min-h-[420px] lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80"
            alt="Runner's shoes laced and ready at sunrise"
            loading="lazy"
            className="img-warm absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

          {/* Floating tag */}
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-6 left-6 rounded-lg bg-linen p-5 sm:bottom-10 sm:left-10"
          >
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-tangerine">
              New season
            </p>
            <p className="mt-1 font-display text-2xl uppercase tracking-tight text-ink">
              From $38
            </p>
          </motion.div>
        </Reveal>

        {/* Tangerine panel */}
        <Reveal delay={120} direction="left" className="flex items-center bg-tangerine">
          <div className="relative px-6 py-20 sm:px-14 lg:px-20 lg:py-0">
            {/* Oversized watermark */}
            <motion.span
              animate={shouldReduceMotion ? {} : { x: [0, 4, 0], y: [0, -2, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-8 font-display text-[9rem] uppercase leading-none text-linen/15 sm:-right-6 sm:text-[12rem]"
            >
              SS
            </motion.span>

            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-linen/90">
              <span className="h-px w-10 bg-linen/90" />
              Terra Drop 01
            </p>
            <h2 className="max-w-md font-display text-5xl uppercase leading-[0.95] tracking-tight text-linen sm:text-6xl">
              New Season.
              <br />
              New Gear.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-linen/90">
              Trail-tested cushioning, recycled knits and colorways made for
              golden hour. The drop is live — before it's gone.
            </p>
            <motion.a
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              href="#trending"
              className="group mt-9 inline-flex items-center gap-3 rounded-md border-2 border-linen px-8 py-4 text-sm font-bold uppercase tracking-wide text-linen transition-colors hover:bg-linen hover:text-ink"
            >
              Shop the Drop
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
