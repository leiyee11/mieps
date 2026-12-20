"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveals imagery with sliding rock-strata layers parting open on scroll.
 */
export function StrataReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={cn("strata-reveal", className)}>{children}</div>;
  }

  return (
    <div className={cn("strata-reveal", className)}>
      <motion.div
        className="strata-reveal-content"
        initial={{ clipPath: "inset(14% 0% 14% 0% round 18px)", scale: 1.07 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 18px)", scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      <motion.div
        className="strata-curtain strata-curtain-top"
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
      <motion.div
        className="strata-curtain strata-curtain-bottom"
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
    </div>
  );
}
