"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const ringX = useSpring(mx, { stiffness: 280, damping: 28, mass: 0.35 });
  const ringY = useSpring(my, { stiffness: 280, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (reduceMotion) return;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!finePointer.matches) return;

    const onMove = (event: MouseEvent) => {
      mx.set(event.clientX);
      my.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        "a, button, summary, [role='button'], input, select, textarea",
      );
      setActive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my, reduceMotion]);

  if (!visible || reduceMotion) return null;

  return (
    <div
      className={`custom-cursor-layer ${visible ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      <motion.div
        className={`custom-cursor-ring ${active ? "is-active" : ""}`}
        style={{ x: ringX, y: ringY }}
      />
      <motion.div
        className={`custom-cursor-dot ${active ? "is-active" : ""}`}
        style={{ x: mx, y: my }}
      />
    </div>
  );
}
