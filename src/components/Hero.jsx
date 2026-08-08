import { ArrowRight, ChevronsDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const chevronVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delay: shouldReduceMotion ? 0 : 0.9, duration: 0.5 },
    },
  };

  return (
    <section
      id="top"
      className="clip-angle relative -mt-[4.5rem] min-h-screen supports-[height:100svh]:min-h-[100svh] lg:-mt-20 overflow-hidden"
    >
      {/* Background photo with Ken Burns effect */}
      <motion.img
        src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=2000&q=80"
        alt="Athletes sprinting at full pace on a track"
        className="img-warm absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        initial={{ scale: 1 }}
        animate={shouldReduceMotion ? {} : { scale: 1.06 }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/35 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-32 pt-36 supports-[height:100svh]:min-h-[100svh] lg:px-12 lg:pb-36"
      >
        <motion.p
          variants={itemVariants}
          className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-tangerine"
        >
          <span className="h-px w-10 bg-tangerine" />
          New Season · Terra Drop 01
        </motion.p>

        <h1 className="max-w-4xl font-display text-5xl uppercase leading-[0.95] tracking-tight text-linen sm:text-7xl lg:text-8xl">
          <motion.span variants={itemVariants} className="block">
            Move Without
          </motion.span>
          <motion.span variants={itemVariants} className="block text-tangerine">
            Limits
          </motion.span>
        </h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-xl text-base leading-relaxed text-linen/80 sm:text-lg"
        >
          Performance apparel and footwear built to keep up — engineered for
          motion, designed for the planet.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <motion.a
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            href="#trending"
            className="group inline-flex items-center justify-center gap-3 rounded-md bg-tangerine px-8 py-4 text-sm font-bold uppercase tracking-wide text-linen transition-all duration-300 hover:bg-linen hover:text-ink"
          >
            Shop New Arrivals
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            href="#collections"
            className="inline-flex items-center justify-center gap-3 rounded-md border border-linen/40 px-8 py-4 text-sm font-bold uppercase tracking-wide text-linen transition-all duration-300 hover:border-linen hover:bg-linen hover:text-ink"
          >
            Explore Collections
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator — sits just above the angled clip edge */}
      <motion.a
        variants={chevronVariants}
        initial="hidden"
        animate="visible"
        href="#categories"
        aria-label="Scroll to categories"
        style={{ bottom: "calc(3vw + 1.25rem)" }}
        className="animate-chevron absolute left-1/2 z-10 -translate-x-1/2 text-linen/70 transition-colors hover:text-tangerine"
      >
        <ChevronsDown className="h-7 w-7" />
      </motion.a>
    </section>
  );
}
