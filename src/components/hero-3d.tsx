"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { homeImage, featuredCourse } from "@/data/site";
import { GlassCard } from "@/components/glass-card";
import { LottieScene } from "@/components/lottie-player";
import { useLanguage } from "@/components/language-provider";

export function Hero3D() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  });

  const bgScale = useTransform(smoothScroll, [0, 1], [1.02, 1.16]);
  const bgY = useTransform(smoothScroll, [0, 1], [0, 72]);
  const titleY = useTransform(smoothScroll, [0, 1], [0, -48]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.72], [1, 0.2]);

  return (
    <section
      ref={ref}
      className="hero-cinematic"
      aria-labelledby="home-title"
    >
      {/* Parallax Misty Landscape Backdrop */}
      <motion.div
        className="hero-cinematic-bg"
        style={reduceMotion ? undefined : { scale: bgScale, y: bgY }}
      >
        <Image
          src={homeImage}
          alt="Misty limestone karst mountains illustrating Myanmar's geological terrain"
          fill
          priority
          sizes="100vw"
        />
      </motion.div>

      <div className="hero-cinematic-scrim" aria-hidden="true" />
      <div className="hero-cinematic-fog" aria-hidden="true" />
      <div className="contour-lines" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* Centered Monumental Title */}
      <div className="container hero-cinematic-inner">
        <motion.div
          className="hero-centerpiece"
          style={reduceMotion ? undefined : { y: titleY, opacity: titleOpacity }}
        >
          <p className="hero-institute-label">
            Myanmar Institute of Earth &amp; Planetary Sciences
          </p>
          <h1 id="home-title" className="hero-monument-title">
            <span>{t.heroTitleTop}</span>
            <span className="hero-monument-accent">{t.heroTitleBottom}</span>
          </h1>
          <div className="hero-center-actions">
            <Link href="/research" className="hero-cta-primary" data-cursor="Explore">
              <span>Explore Research</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/about" className="hero-cta-secondary" data-cursor="View">
              <span>Discover MIEPS</span>
            </Link>
          </div>
        </motion.div>

        {/* Bottom Dock: Left Statement · Center Scroll · Right Frosted Glass Card */}
        <div className="hero-bottom-dock">
          <div className="hero-statement">
            <span className="hero-statement-eyebrow">{t.heroEyebrow}</span>
            <p className="hero-statement-lines">
              {t.heroLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          </div>

          <a
            className="hero-beacon-link"
            href="#introduction"
            aria-label="Scroll to explore MIEPS"
          >
            <LottieScene name="scroll-beacon" className="hero-scroll-lottie" />
          </a>

          <Link href="/registration" className="hero-highlight-link" data-cursor="View">
            <GlassCard tone="dark" className="hero-highlight-card">
              <div className="hero-highlight-top">
                <span className="hero-highlight-dot" aria-hidden="true" />
                <span className="hero-highlight-tag">{t.heroHighlightTag}</span>
                <ArrowUpRight size={15} className="hero-highlight-arrow" aria-hidden="true" />
              </div>
              <strong className="hero-highlight-title">{featuredCourse.title}</strong>
              <span className="hero-highlight-meta">Course Archive · 12-Module Syllabus</span>
            </GlassCard>
          </Link>
        </div>
      </div>
    </section>
  );
}
