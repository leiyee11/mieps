"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { siteImages } from "@/data/site";
import { CloudLayer } from "@/components/cloud-layer";
import { RevealText } from "@/components/reveal-text";
import { useLanguage } from "@/components/language-provider";

export function JoinCta() {
  const { t } = useLanguage();

  return (
    <section className="join-cta-section" aria-label="Join MIEPS">
      <div className="join-cta-bg">
        <Image
          src={siteImages.conferences}
          alt="Stratified rock cliffs beneath atmospheric mist"
          fill
          sizes="100vw"
        />
      </div>
      <div className="join-cta-scrim" aria-hidden="true" />
      <CloudLayer className="join-cta-clouds" />
      <div className="film-grain" aria-hidden="true" />

      <div className="container join-cta-inner">
        <p className="aerial-eyebrow">Myanmar Institute of Earth &amp; Planetary Sciences</p>
        <RevealText text={t.ctaHeading} as="h2" className="join-cta-title" />
        <p className="join-cta-subtitle">{t.ctaSubtitle}</p>
        <div className="join-cta-actions">
          <Link href="/contact" className="hero-cta-primary" data-cursor="Explore">
            <span>{t.ctaButton}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/earthquake-safety" className="hero-cta-secondary" data-cursor="View">
            <ShieldAlert size={16} aria-hidden="true" />
            <span>Earthquake Safety Resources</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
