import { Leaf, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { VALUE_PROPS } from "../data/site.js";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

const ICONS = {
  truck: Truck,
  rotate: RotateCcw,
  leaf: Leaf,
  shield: ShieldCheck,
};

export default function USPStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-y border-ink/5 bg-cotton">
      <Reveal
        stagger
        staggerChildren={0.08}
        className="mx-auto grid max-w-7xl grid-cols-2 divide-ink/10 px-5 lg:grid-cols-4 lg:divide-x lg:px-12"
      >
        {VALUE_PROPS.map((prop) => {
          const Icon = ICONS[prop.icon];
          return (
            <Reveal
              key={prop.title}
              className="flex flex-col items-start gap-3 p-7 lg:p-10"
            >
              <motion.span
                whileHover={shouldReduceMotion ? {} : { scale: 1.12, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="flex h-12 w-12 items-center justify-center rounded-md bg-linen text-tangerine"
              >
                <Icon className="h-6 w-6" />
              </motion.span>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                  {prop.title}
                </h3>
                <p className="mt-1.5 hidden text-sm leading-relaxed text-ink/60 sm:block">
                  {prop.copy}
                </p>
              </div>
            </Reveal>
          );
        })}
      </Reveal>
    </section>
  );
}
