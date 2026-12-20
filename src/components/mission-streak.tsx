"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/reveal-text";
import { Eyebrow } from "@/components/ui/site-primitives";
import { useLanguage } from "@/components/language-provider";

export function MissionStreak() {
  const { t } = useLanguage();

  return (
    <section className="mission-streak-section" aria-label="Mission and Vision">
      <div className="mission-light-streak" aria-hidden="true" />
      <div className="mission-edge-glow" aria-hidden="true" />
      <div className="contour-lines" aria-hidden="true" />

      <div className="container mission-streak-inner">
        <Eyebrow light>Our Mission &amp; Vision</Eyebrow>
        <RevealText
          text={t.missionHeadline}
          as="h2"
          className="mission-streak-headline"
        />
        <div className="mission-streak-columns">
          <div className="mission-streak-card">
            <span className="mission-streak-tag">Vision</span>
            <p>
              To emerge a pre-eminent institute in contributing skills and
              knowledge, attitudes and values to students and faculty through
              education and research in the areas of earth and planetary
              sciences, addressing societal challenges towards safer and
              sustainable society.
            </p>
          </div>
          <div className="mission-streak-card">
            <span className="mission-streak-tag">Mission</span>
            <p>
              Delivering compelling, inclusive learning environments,
              high-standard interdisciplinary research with academic freedom, and
              meaningful scientific service to communities, educators, and
              public institutions.
            </p>
          </div>
        </div>
        <div className="mission-streak-action">
          <Link href="/about" className="hero-cta-primary" data-cursor="Explore">
            <span>Read Full Vision &amp; Organization</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
