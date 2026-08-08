import { createContext, useContext } from "react";
import { motion, useReducedMotion } from "framer-motion";

const RevealContext = createContext(false);

/**
 * Subtle fade + rise on scroll. Elements start hidden and reveal once,
 * when they enter the viewport. `delay` staggers children nicely.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  direction = "up",
  stagger = false,
  staggerChildren = 0.08,
}) {
  const shouldReduceMotion = useReducedMotion();
  const isInsideStagger = useContext(RevealContext);
  const MotionTag = motion(Tag);

  if (shouldReduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const getOffset = () => {
    switch (direction) {
      case "up":
        return { y: 24 };
      case "down":
        return { y: -24 };
      case "left":
        return { x: 24 };
      case "right":
        return { x: -24 };
      default:
        return { y: 24 };
    }
  };

  const variants = {
    hidden: {
      opacity: 0,
      ...getOffset(),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: delay / 1000,
        staggerChildren: stagger ? staggerChildren : undefined,
      },
    },
  };

  if (stagger) {
    return (
      <RevealContext.Provider value={true}>
        <MotionTag
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={variants}
          className={className}
        >
          {children}
        </MotionTag>
      </RevealContext.Provider>
    );
  }

  if (isInsideStagger) {
    return (
      <MotionTag variants={variants} className={className}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
