import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "../data/site.js";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

export default function CategoryStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="categories" className="bg-linen px-5 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-tangerine">
              Shop by category
            </p>
            <h2 className="font-display text-4xl uppercase tracking-tight sm:text-5xl">
              Find Your Discipline
            </h2>
          </div>
          <a
            href="#trending"
            className="group hidden items-center gap-2 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:text-tangerine sm:flex"
          >
            All categories
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        {/* Snap carousel on mobile → grid on desktop */}
        <Reveal
          stagger
          staggerChildren={0.08}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {CATEGORIES.map((category, i) => (
            <Reveal
              key={category.name}
              className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-[32%] lg:w-auto"
            >
              <motion.a
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                href="#trending"
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-cotton"
              >
                <img
                  src={category.image}
                  alt={`${category.name} collection`}
                  loading="lazy"
                  className="img-warm absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />

                {/* Number chip */}
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-linen/90 font-display text-xs text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-tight text-linen transition-colors duration-300 group-hover:text-tangerine">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-widest text-linen/60">
                      {category.count}
                    </p>
                  </div>
                  <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-md bg-tangerine text-linen opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
