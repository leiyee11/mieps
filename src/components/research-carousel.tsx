"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CloudRain,
  Compass,
  Globe2,
  Mountain,
  Pickaxe,
  Satellite,
  ShieldAlert,
} from "lucide-react";
import { researchAreas, siteImages } from "@/data/site";
import { Eyebrow } from "@/components/ui/site-primitives";
import { RevealText } from "@/components/reveal-text";

type DisciplineCard = {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  imageAlt: string;
  href: string;
  icon: typeof Mountain;
};

const disciplines: DisciplineCard[] = [
  {
    slug: researchAreas[0].slug,
    title: researchAreas[0].title,
    tag: "Core MIEPS Area",
    summary:
      "Karst cave systems, subterranean hydrology, and carbonate geomorphology across Myanmar’s limestone belts.",
    image: researchAreas[0].image,
    imageAlt: researchAreas[0].imageAlt,
    href: `/research/${researchAreas[0].slug}`,
    icon: Mountain,
  },
  {
    slug: researchAreas[1].slug,
    title: researchAreas[1].title,
    tag: "Core MIEPS Area",
    summary:
      "Earth resources, mineral exploration, ore genesis, and responsible geoscience foundations.",
    image: researchAreas[1].image,
    imageAlt: researchAreas[1].imageAlt,
    href: `/research/${researchAreas[1].slug}`,
    icon: Pickaxe,
  },
  {
    slug: researchAreas[2].slug,
    title: researchAreas[2].title,
    tag: "Core MIEPS Area",
    summary:
      "Earthquake hazards, slope stability, surface ruptures, and disaster risk reduction across vulnerable corridors.",
    image: researchAreas[2].image,
    imageAlt: researchAreas[2].imageAlt,
    href: `/research/${researchAreas[2].slug}`,
    icon: ShieldAlert,
  },
  {
    slug: researchAreas[3].slug,
    title: researchAreas[3].title,
    tag: "Core MIEPS Area",
    summary:
      "Environmental geology, sustainable resource stewardship, and earth-system resilience.",
    image: researchAreas[3].image,
    imageAlt: researchAreas[3].imageAlt,
    href: `/research/${researchAreas[3].slug}`,
    icon: Compass,
  },
  {
    slug: "seismology",
    title: "Seismology & Active Tectonics",
    tag: "Academic Division",
    summary:
      "Fault mechanics, seismic hazard assessment, microzonation, and the Sagaing Fault system.",
    image: siteImages.conferences,
    imageAlt: "Stratified geological formation illustrating active tectonics",
    href: "/conferences",
    icon: Activity,
  },
  {
    slug: "hydrology-climate",
    title: "Hydrology, Oceans & Climate",
    tag: "Academic Division",
    summary:
      "Hydrogeology, monsoon basins, atmospheric dynamics, and regional climate systems.",
    image: siteImages.myanmar,
    imageAlt: "Mountain lake basin illustrating hydrology and climate systems",
    href: "/about",
    icon: CloudRain,
  },
  {
    slug: "planetary-gis",
    title: "Planetary Science & Remote Sensing",
    tag: "Academic Division",
    summary:
      "Astrobiology, cosmochemistry, planetary mineralogy, surveying, GIS, and InSAR earth observation.",
    image: siteImages.education,
    imageAlt: "Mineral specimen illustrating planetary geochemistry and mineralogy",
    href: "/about",
    icon: Satellite,
  },
];

export function ResearchCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [stepPx, setStepPx] = useState(382);
  const [maxIndex, setMaxIndex] = useState(disciplines.length - 1);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const firstCard = trackRef.current.querySelector<HTMLElement>(".discipline-card");
      if (!firstCard) return;
      const gap = 22;
      const step = firstCard.offsetWidth + gap;
      const visibleCount = Math.max(
        1,
        Math.floor((viewportRef.current.clientWidth + gap) / step),
      );
      const nextMax = Math.max(0, disciplines.length - visibleCount);
      setStepPx(step);
      setMaxIndex(nextMax);
      setIndex((curr) => Math.min(curr, nextMax));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const canPrev = index > 0;
  const canNext = index < maxIndex;

  return (
    <section className="section section-tint research-carousel-section">
      <div className="container">
        <div className="carousel-header">
          <div>
            <Eyebrow>Research &amp; Academic Divisions</Eyebrow>
            <RevealText
              text="Explore the systems that shape our planet."
              as="h2"
              className="carousel-title"
            />
          </div>
          <div className="carousel-controls">
            <Link href="/research" className="arrow-link">
              <span>All Research</span>
              <Globe2 size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="carousel-stage">
          <button
            type="button"
            className="carousel-nav-btn carousel-side-btn carousel-side-prev"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={!canPrev}
            aria-label="Previous research areas"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div
            ref={viewportRef}
            className="carousel-viewport"
            role="region"
            aria-label="Research disciplines carousel"
          >
            <motion.div
              ref={trackRef}
              className="carousel-track"
              animate={{ x: -(index * stepPx) }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {disciplines.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.slug} href={item.href} className="discipline-card">
                    <div className="discipline-card-media">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 760px) 84vw, 370px"
                      />
                      <span className="discipline-tag">{item.tag}</span>
                    </div>
                    <div className="discipline-card-body">
                      <div className="discipline-icon-wrap" aria-hidden="true">
                        <Icon size={18} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                      <span className="discipline-cta">
                        <span>Learn more</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </div>

          <button
            type="button"
            className="carousel-nav-btn carousel-side-btn carousel-side-next"
            onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
            disabled={!canNext}
            aria-label="Next research areas"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        {maxIndex > 0 && (
          <div className="carousel-dots" role="tablist" aria-label="Carousel pages">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                role="tab"
                aria-selected={index === dotIdx}
                aria-label={`View slide ${dotIdx + 1}`}
                className={`carousel-dot ${index === dotIdx ? "is-active" : ""}`}
                onClick={() => setIndex(dotIdx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
