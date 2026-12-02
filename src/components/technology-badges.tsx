"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type TechnologyBadgesProps = {
  technologies: readonly string[];
  className: string;
  isInView?: boolean;
  staggerDelay?: number;
};

export function TechnologyBadges({
  technologies,
  className,
  isInView: sharedInView,
  staggerDelay = 0.045,
}: TechnologyBadgesProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const isInView = useInView(listRef, {
    once: false,
    amount: 0.15,
    margin: "-24px 0px -24px 0px",
  });
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = prefersReducedMotion === false;
  const isActive = sharedInView ?? isInView;

  return (
    <ul className={className} ref={listRef}>
      {technologies.map((technology, index) => (
        <motion.li
          animate={
            !shouldAnimate || isActive
              ? { opacity: 1, y: 0, rotate: 0 }
              : { opacity: 0, y: index % 2 === 0 ? -8 : 8, rotate: index % 2 === 0 ? -0.7 : 0.7 }
          }
          key={technology}
          transition={
            shouldAnimate
              ? {
                  type: "spring",
                  stiffness: 380,
                  damping: 25,
                  mass: 0.42,
                  delay: isActive ? index * staggerDelay : 0,
                }
              : { duration: 0 }
          }
        >
          {technology}
        </motion.li>
      ))}
    </ul>
  );
}
