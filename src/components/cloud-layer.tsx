"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { siteImages } from "@/data/site";
import { RevealText } from "@/components/reveal-text";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function CloudLayer({ className }: { className?: string }) {
  return (
    <div className={cn("cloud-layer", className)} aria-hidden="true">
      <div className="cloud-band cloud-band-1" />
      <div className="cloud-band cloud-band-2" />
      <div className="cloud-band cloud-band-3" />
    </div>
  );
}

export function AerialLandscape() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.5 });
  const imgScale = useTransform(smooth, [0, 1], [1.0, 1.24]);
  const imgY = useTransform(smooth, [0, 1], [-24, 34]);
  const contentY = useTransform(smooth, [0, 1], [28, -28]);

  return (
    <section ref={ref} className="aerial-section" aria-label="Aerial Myanmar terrain">
      <motion.div
        className="aerial-backdrop"
        style={reduceMotion ? undefined : { scale: imgScale, y: imgY }}
      >
        <Image
          src={siteImages.myanmar}
          alt="Aerial view of Shan State mountains and valley waters in Myanmar"
          fill
          sizes="100vw"
        />
      </motion.div>

      <div className="aerial-scrim" aria-hidden="true" />
      <CloudLayer />
      <div className="film-grain" aria-hidden="true" />

      <div className="container aerial-content-wrap">
        <motion.div
          className="aerial-content"
          style={reduceMotion ? undefined : { y: contentY }}
        >
          <p className="aerial-eyebrow">{t.aerialEyebrow}</p>
          <RevealText text={t.aerialTitle} as="h2" className="aerial-headline" />
          <p className="aerial-subtitle">{t.aerialSubtitle}</p>
          <div className="aerial-actions">
            <Link href="/research" className="aerial-cta-solid" data-cursor="Explore">
              <span>{t.aerialCta}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href="#myanmar-map" className="aerial-cta-ghost" data-cursor="Explore">
              <Compass size={15} aria-hidden="true" />
              <span>Explore the Map</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
