import { BadgeCheck, Star } from "lucide-react";
import { TESTIMONIALS } from "../data/site.js";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

function Stars() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const starVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 15 },
    },
  };

  if (shouldReduceMotion) {
    return (
      <div className="flex gap-1" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-tangerine text-tangerine" />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex gap-1"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span key={i} variants={starVariants} className="inline-block">
          <Star className="h-4 w-4 fill-tangerine text-tangerine" />
        </motion.span>
      ))}
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-ink px-5 py-24 text-linen lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-tangerine">
              The movement talks
            </p>
            <h2 className="font-display text-4xl uppercase tracking-tight sm:text-5xl">
              Built for the
              <span className="text-tangerine"> Obsessed</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-5xl leading-none text-linen">4.8</p>
            <div>
              <Stars />
              <p className="mt-1.5 text-xs uppercase tracking-widest text-linen/60">
                12,400+ verified reviews
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal
          stagger
          staggerChildren={0.11}
          className="grid gap-5 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <Reveal
              key={t.name}
              className="flex h-full flex-col rounded-xl border border-linen/10 p-7 transition-all duration-300 hover:border-tangerine/40"
            >
              <Stars />
              <blockquote className="mt-5 flex-1 leading-relaxed text-linen/85">
                “{t.quote}”
              </blockquote>
              <div className="mt-7 flex items-center gap-3 border-t border-linen/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tangerine font-display text-sm uppercase text-linen">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-linen/60">
                    <BadgeCheck className="h-3.5 w-3.5 text-tangerine" />
                    Verified Buyer · {t.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
