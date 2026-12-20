"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { activityMetrics, siteImages, team } from "@/data/site";
import { Eyebrow } from "@/components/ui/site-primitives";
import { RevealText } from "@/components/reveal-text";
import { LottieScene } from "@/components/lottie-player";

type StatItem = {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  ratioBar?: { primaryPct: number; primaryLabel: string; secondaryLabel: string };
};

const totalParticipants = Number(activityMetrics[1]?.value ?? 346);
const myanmarParticipants = Number(activityMetrics[3]?.value ?? 202);
const intlParticipants = Number(activityMetrics[2]?.value ?? 144);
const eventsListed = Number(activityMetrics[0]?.value ?? 14);
const myanmarPct = Math.round((myanmarParticipants / totalParticipants) * 100);

const stats: StatItem[] = [
  {
    value: totalParticipants,
    label: "Participants Reported",
    detail: "Geoscience students, lecturers, and practitioners engaging across MIEPS programs.",
    ratioBar: {
      primaryPct: myanmarPct,
      primaryLabel: `${myanmarPct}% Myanmar`,
      secondaryLabel: `${100 - myanmarPct}% International`,
    },
  },
  {
    value: myanmarParticipants,
    label: "Participants from Myanmar",
    detail: "Expanding access to advanced earth and planetary science training nationwide.",
  },
  {
    value: intlParticipants,
    label: "International Participants",
    detail: "Cross-border scientific exchange with global researchers and educators.",
  },
  {
    value: eventsListed,
    label: "Published Events & Courses",
    detail: "Specialized courses, technical lectures, and international symposia archived.",
  },
  {
    value: 14,
    label: "Academic Divisions",
    detail: "Specialized fields across earth materials, geohazards, climate, and planetary science.",
  },
];

export function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, value]);

  const shown = reduceMotion ? value : display;

  return (
    <span ref={ref} className="stat-counter">
      {shown}
      {suffix && <span className="stat-suffix">{suffix}</span>}
    </span>
  );
}

export function GlowGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    gridRef.current.style.setProperty("--glow-x", `${x}px`);
    gridRef.current.style.setProperty("--glow-y", `${y}px`);
    gridRef.current.style.setProperty("--glow-opacity", "1");
  }

  function handleLeave() {
    if (!gridRef.current) return;
    gridRef.current.style.setProperty("--glow-opacity", "0");
  }

  return (
    <section className="section section-dark glow-stats-section" aria-labelledby="impact-heading">
      <div className="container">
        <div className="glow-stats-header">
          <div>
            <Eyebrow light>Institute at a Glance</Eyebrow>
            <RevealText
              text="Measured commitment to geoscience in Myanmar."
              as="h2"
              className="glow-stats-title"
            />
          </div>
          <p className="glow-stats-lead">
            Published institutional figures from MIEPS’s activities directory,
            organization structure, and international advisory network.
          </p>
        </div>

        <div
          ref={gridRef}
          className="glow-bento-grid"
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          <div className="glow-spotlight-overlay" aria-hidden="true" />
          {stats.map((item) => (
            <article key={item.label} className="glow-bento-cell">
              <div className="glow-cell-inner">
                <StatCounter value={item.value} suffix={item.suffix} />
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
                {item.ratioBar && (
                  <div className="glow-ratio-wrap">
                    <div className="glow-ratio-track" aria-hidden="true">
                      <span
                        className="glow-ratio-fill"
                        style={{ width: `${item.ratioBar.primaryPct}%` }}
                      />
                    </div>
                    <div className="glow-ratio-labels">
                      <span>{item.ratioBar.primaryLabel}</span>
                      <span>{item.ratioBar.secondaryLabel}</span>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}

          {/* 6th Tile: Visual Feature Card (eliminates blank space & showcases global advisory network) */}
          <Link href="/about" className="glow-bento-cell glow-bento-feature">
            <div className="glow-feature-bg" aria-hidden="true">
              <Image
                src={siteImages.research}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 420px"
              />
            </div>
            <div className="glow-feature-scrim" aria-hidden="true" />
            <div className="glow-feature-orbit" aria-hidden="true">
              <LottieScene name="planetary-orbit" className="h-full w-full" />
            </div>
            <div className="glow-cell-inner glow-feature-content">
              <StatCounter value={team.length} />
              <h3>Leadership &amp; Global Advisors</h3>
              <p>
                Institute President and international advisors across Japan,
                Taiwan, the United States, and Myanmar.
              </p>
              <span className="glow-feature-link">
                <span>Meet the advisory board</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
