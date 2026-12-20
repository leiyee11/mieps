import Image from "next/image";
import { siteImages } from "@/data/site";
import { ArrowLink, Container, Eyebrow } from "@/components/ui";
import { Hero3D } from "@/components/hero-3d";
import { RevealText } from "@/components/reveal-text";
import { StrataReveal } from "@/components/strata-reveal";
import { ResearchCarousel } from "@/components/research-carousel";
import { GlowGrid } from "@/components/glow-grid";
import { MyanmarMap } from "@/components/myanmar-map";
import { NewsBento } from "@/components/news-bento";
import { MissionStreak } from "@/components/mission-streak";
import { Marquee } from "@/components/marquee";
import { JoinCta } from "@/components/join-cta";

export const dynamic = "force-dynamic";
export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1 & 2. Announcement Bar (in Navigation) + Floating Rocks Misty Hero (Ref A) */}
      <Hero3D />

      {/* 3. About Intro — Word-by-Word Reveal + Rock Strata Mask */}
      <section id="introduction" className="section about-intro-section">
        <Container className="intro-grid">
          <div className="intro-visual">
            <StrataReveal className="intro-strata-frame">
              <Image
                src={siteImages.myanmar}
                alt="Aerial view of Shan State valley waters beneath mountain ridges"
                fill
                sizes="(max-width: 760px) 92vw, 46vw"
              />
            </StrataReveal>
            <div className="intro-visual-mark-wrap">
              <div className="intro-visual-mark">
                <strong>Science for a deeper understanding of our planet.</strong>
              </div>
            </div>
          </div>

          <div className="intro-copy">
            <Eyebrow>About MIEPS</Eyebrow>
            <RevealText
              text="Science grounded in Myanmar’s living Earth."
              as="h2"
              className="intro-serif-title"
            />
            <p>
              The Myanmar Institute of Earth and Planetary Sciences advances
              earth and planetary sciences through quality education,
              interdisciplinary research, international collaboration, and
              community engagement.
            </p>
            <p>
              Founded to expand geoscience opportunities for students and
              faculty, MIEPS connects geological observation with societal
              challenges toward a safer, more resilient, and sustainable future.
            </p>
            <ArrowLink href="/about">Discover the institute</ArrowLink>
          </div>
        </Container>
      </section>

      {/* 4. Horizontal Scroll Research & Academic Divisions Showcase */}
      <ResearchCarousel />

      {/* 6. Dark Cursor-Glow Impact Stats Bento Grid (Ref C) */}
      <GlowGrid />

      {/* 7. Interactive Topographic Myanmar Geoscience Map */}
      <MyanmarMap />

      {/* 8. Latest News, Symposia & Public Education Bento Grid */}
      <NewsBento />

      {/* 9. Dark Minimal Mission & Vision with Diagonal Light Streak (Ref D) */}
      <MissionStreak />

      {/* 10. International Academic Collaborators Marquee */}
      <Marquee />

      {/* 11. Full-Width Misty Landscape Join CTA */}
      <JoinCta />
    </>
  );
}
