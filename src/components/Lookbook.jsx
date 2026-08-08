import { ArrowUpRight } from "lucide-react";
import { LOOKBOOK } from "../data/site.js";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

export default function Lookbook() {
  const shouldReduceMotion = useReducedMotion();
  const directions = ["up", "left", "right", "down"];

  return (
    <section
      id="collections"
      className="bg-cotton/50 px-5 py-20 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        {/* Intro column */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-tangerine">
            The lookbook
          </p>
          <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl">
            Worn in
            <br />
            Motion
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink/70">
            Styled for the street, the track and everything between. Tap any
            look to shop the pieces — head to toe, Terra Drop 01.
          </p>
          <motion.a
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            href="#trending"
            className="group mt-8 inline-flex items-center gap-3 border-2 border-ink px-8 py-4 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-linen"
          >
            Shop the Look
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </Reveal>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[240px]">
          {LOOKBOOK.map((item, i) => (
            <Reveal
              key={item.label}
              direction={directions[i % 4]}
              className={`${item.span} max-md:col-span-2`}
            >
              <motion.a
                initial="initial"
                whileHover="hover"
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                href="#trending"
                className="group relative block aspect-[4/5] h-full w-full overflow-hidden rounded-xl bg-ink md:aspect-auto"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="img-warm absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Shop the Look tag */}
                <motion.span
                  variants={{
                    initial: shouldReduceMotion ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 },
                    hover: { y: 0, opacity: 1 },
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-linen px-4 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-ink max-sm:translate-y-0 max-sm:opacity-100"
                >
                  Shop the Look
                  <ArrowUpRight className="h-3.5 w-3.5 text-tangerine" />
                </motion.span>

                {/* Label */}
                <motion.span
                  variants={{
                    initial: shouldReduceMotion ? { scale: 1, opacity: 0.9 } : { scale: 0.95, opacity: 0.7 },
                    hover: { scale: 1.05, opacity: 1 },
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-4 top-4 font-display text-sm uppercase tracking-tight text-linen/90"
                >
                  {String(i + 1).padStart(2, "0")} — {item.label}
                </motion.span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
