"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

const smoothSpring = { stiffness: 120, damping: 24, mass: 0.55 };
const tiltSpring = { stiffness: 220, damping: 26, mass: 0.45 };

/**
 * Top viewport scroll progress line with glacial-teal -> champagne-gold glow.
 */
export function ScrollProgressBar() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Scroll-scrubbed 3D architectural stage: gently pitches out of perspective
 * on entry and settles cleanly into focus while in view.
 */
export function ScrollStage3D({
  children,
  className,
  intensity = 1,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, smoothSpring);

  const rotateX = useTransform(
    smoothProgress,
    [0, 0.28, 0.72, 1],
    [8 * intensity, 0, 0, -4 * intensity],
  );
  const y = useTransform(
    smoothProgress,
    [0, 0.28, 0.72, 1],
    [40 * intensity, 0, 0, -18 * intensity],
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.28, 0.75, 1],
    [1 - 0.035 * intensity, 1, 1, 1 - 0.015 * intensity],
  );
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.88, 1], [0.76, 1, 1, 0.92]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className="perspective-stage">
      <motion.div
        className={cn("stage-3d-inner", className)}
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformPerspective: 1200,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Multi-plane scroll parallax layer for background/foreground depth separation.
 */
export function ParallaxLayer3D({
  children,
  className,
  offset = 36,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, smoothSpring);
  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);
  const rotateY = useTransform(smoothProgress, [0, 1], [-rotate, rotate]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("parallax-3d-wrap", className)}>
      <motion.div
        className="parallax-3d-inner"
        style={{
          y,
          rotateY,
          transformPerspective: 1100,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-driven Hero 3D parallax wrapper for Home & inner PageHero banners.
 */
export function HeroDepth3D({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, smoothSpring);
  const y = useTransform(smoothProgress, [0, 1], [0, 56]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 0.965]);
  const rotateX = useTransform(smoothProgress, [0, 1], [0, 5]);
  const opacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.9, 0.72]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("hero-3d-perspective", className)}>
      <motion.div
        className="hero-3d-plane"
        style={{
          y,
          scale,
          rotateX,
          opacity,
          transformPerspective: 1300,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Interactive pointer-tracked 3D card with subtle specular glass glare.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 5.5,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawX, tiltSpring);
  const rotateY = useSpring(rawY, tiltSpring);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 180, damping: 28 });

  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(126, 231, 220, 0.16), rgba(214, 179, 110, 0.08) 40%, transparent 72%)`;

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rawX.set((0.5 - py) * maxTilt * 2);
    rawY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
    glareOpacity.set(0);
  }

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("tilt-3d-card", className)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      {glare && (
        <motion.div
          className="tilt-3d-glare"
          style={{
            background: glareBackground,
            opacity: smoothGlareOpacity,
          }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}
