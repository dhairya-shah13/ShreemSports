import { CreditCard, Globe } from "lucide-react";
import { Brand } from "./LogoMark.jsx";
import Reveal from "./Reveal.jsx";
import { motion, useReducedMotion } from "framer-motion";

/* Brand/social icons — inline SVGs (removed from lucide-react v1) */
const InstagramIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.9 2.6h3.7l-8.1 9.3L24 21.4h-7.5l-5.9-7.7-6.7 7.7H.2l8.7-9.9L0 2.6h7.7l5.3 7 5.9-7z" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const COLUMNS = [
  {
    title: "Shop",
    links: ["New Arrivals", "Men", "Women", "Footwear", "Accessories", "Sale"],
  },
  {
    title: "Help",
    links: ["Shipping", "Returns", "Size Guide", "Order Tracking", "FAQ"],
  },
  {
    title: "Company",
    links: ["About Us", "Sustainability", "Careers", "Stores", "Press"],
  },
];

const SOCIALS = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Twitter", Icon: TwitterIcon },
  { label: "YouTube", Icon: YoutubeIcon },
];

const PAYMENTS = ["VISA", "MASTERCARD", "AMEX", "UPI", "PAYPAL"];

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-ink text-linen/80">
      <Reveal className="mx-auto max-w-7xl px-5 pt-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Brand variant="stacked" className="text-linen" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-linen/60">
              Performance gear for people who move. Engineered to perform,
              designed for the planet — made with sustainably sourced materials.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map(({ label, Icon }) => (
                <motion.a
                  key={label}
                  href="#top"
                  aria-label={label}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.08, y: -2 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-linen/15 text-linen/70 transition-colors hover:border-tangerine hover:bg-tangerine hover:text-linen"
                >
                  <Icon className="h-4.5 w-4.5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-linen">
                {col.title}
              </h3>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-linen/60 transition-colors hover:text-tangerine"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-linen/10 py-8 md:flex-row">
          <p className="text-xs text-linen/50">
            © 2026 ShreemSports. All rights reserved. Gear up. Move better.
          </p>

          <div className="flex items-center gap-2">
            {PAYMENTS.map((p) => (
              <span
                key={p}
                className="flex items-center gap-1 rounded border border-linen/15 px-2.5 py-1.5 text-[0.6rem] font-bold tracking-widest text-linen/60"
              >
                <CreditCard className="h-3 w-3" />
                {p}
              </span>
            ))}
          </div>

          <motion.button
            whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
            type="button"
            className="flex items-center gap-2 rounded-md border border-linen/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-linen/60 transition-colors hover:border-tangerine hover:text-tangerine"
          >
            <Globe className="h-4 w-4" />
            EN · USD
          </motion.button>
        </div>
      </Reveal>

      {/* Oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-5"
      >
        <motion.p
          animate={shouldReduceMotion ? {} : { x: [-15, 15, -15] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="translate-y-[22%] whitespace-nowrap text-center font-display text-[16vw] uppercase leading-none tracking-tight text-linen/[0.045]"
        >
          ShreemSports
        </motion.p>
      </div>
    </footer>
  );
}
