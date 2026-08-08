import { Zap } from "lucide-react";
import { MARQUEE_MESSAGES } from "../data/site.js";
import { motion } from "framer-motion";

function MessageRow({ ariaHidden = false }) {
  /* Repeat each message 3× so a single copy is always wider than any
     viewport — guarantees a seamless -50% marquee loop */
  return (
    <div aria-hidden={ariaHidden} className="flex w-max shrink-0 items-center">
      {[0, 1, 2].flatMap((round) =>
        MARQUEE_MESSAGES.map((message, i) => (
          <span key={`${round}-${i}`} className="flex items-center">
            <span className="whitespace-nowrap px-8 text-xs font-medium uppercase tracking-[0.18em]">
              {message}
            </span>
            <Zap className="h-3 w-3 shrink-0 fill-tangerine text-tangerine" />
          </span>
        ))
      )}
    </div>
  );
}

export default function AnnouncementBar() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="marquee-paused relative overflow-hidden bg-ink text-linen"
    >
      <div className="animate-marquee flex w-max">
        <MessageRow />
        <MessageRow ariaHidden />
      </div>
    </motion.div>
  );
}
