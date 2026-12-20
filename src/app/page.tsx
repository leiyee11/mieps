import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  activities,
  conferences,
  educationPrograms,
  featuredCourse,
  homeImage,
  newsItems,
  researchAreas,
  siteImages,
} from "@/data/site";
import { isUpcoming, formatDate } from "@/lib/dates";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  Container,
  Eyebrow,
  ResearchCard,
  SectionHeading,
} from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { LottieScene } from "@/components/lottie-player";
import {
  HeroDepth3D,
  ParallaxLayer3D,
  ScrollStage3D,
} from "@/components/scroll-3d";

export const dynamic = "force-dynamic";
export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const upcoming = [
    ...activities.map((activity) => ({ ...activity, href: `/activities/${activity.slug}` })),
    ...conferences.map((activity) => ({ ...activity, href: `/conferences/${activity.slug}` })),
  ]
    .filter((activity) => isUpcoming(activity))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-image">
          <Image
            src={homeImage}
            alt="Illustrative limestone formations in a dramatic karst landscape"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-scrim" />
        <div className="hero-aurora" aria-hidden="true" />
        <div className="contour-lines" aria-hidden="true" />
        <Container className="hero-content">
          <HeroDepth3D>
            <div className="hero-grid">
              <div>
                <p className="hero-kicker">Myanmar Institute of Earth and Planetary Sciences</p>
                <h1 id="home-title">
                  <span>Understanding Earth.</span>
                  <span>Advancing <em>Knowledge.</em></span>
                  <span>Building a Safer Future.</span>
                </h1>
                <p className="hero-subtitle">
                  Advancing earth and planetary sciences through research, education,
                  collaboration, and community engagement.
                </p>
                <div className="hero-actions">
                  <ButtonLink href="/research">Explore our research</ButtonLink>
                  <ButtonLink href="/about" variant="outline">Discover MIEPS</ButtonLink>
                </div>
              </div>
              <div className="hero-orbit-stage" aria-hidden="true">
                <LottieScene name="planetary-orbit" className="hero-orbit-lottie" />
                <div className="hero-orbit-caption">
                  <span className="hero-orbit-dot">Earth &amp; Planetary Systems</span>
                  <span>MIEPS · 21°N 96°E</span>
                </div>
              </div>
            </div>
          </HeroDepth3D>
        </Container>
        <a className="hero-scroll" href="#introduction" aria-label="Scroll to introduction">
          <span>Scroll</span>
          <LottieScene name="scroll-beacon" className="hero-scroll-lottie" />
        </a>
      </section>

      <section id="introduction" className="section">
        <Container className="intro-grid">
          <div className="intro-visual">
            <ParallaxLayer3D offset={26} rotate={2} className="intro-visual-main">
              <Image
                src={siteImages.myanmar}
                alt="Illustrative aerial view of a lake village beneath Shan State mountains"
                fill
                sizes="(max-width: 760px) 90vw, 45vw"
              />
            </ParallaxLayer3D>
            <ParallaxLayer3D offset={-22} className="intro-visual-mark-wrap">
              <div className="intro-visual-mark">
                <strong>Science for a deeper understanding of our planet.</strong>
              </div>
            </ParallaxLayer3D>
          </div>
          <Reveal className="intro-copy">
            <Eyebrow>About MIEPS</Eyebrow>
            <h2>Science for a deeper understanding of <em>our planet.</em></h2>
            <p>
              The Myanmar Institute of Earth and Planetary Sciences advances
              earth and planetary sciences through research, education,
              collaboration, and community engagement. MIEPS was founded to
              expand quality geoscience education and research opportunities
              for students in Myanmar.
            </p>
            <p>
              Its stated vision connects earth-science learning and research
              with societal challenges and a safer, more sustainable society.
            </p>
            <ArrowLink href="/about">Discover the institute</ArrowLink>
          </Reveal>
        </Container>
      </section>

      <section className="section section-tint">
        <Container>
          <div className="section-topline">
            <SectionHeading
              eyebrow="Research areas"
              title="Explore the systems that shape our world."
              description="MIEPS lists four research areas on its source website."
            />
            <ArrowLink href="/research">View all research</ArrowLink>
          </div>
          <div className="research-grid">
            {researchAreas.map((area, index) => (
              <ResearchCard
                key={area.slug}
                title={area.title}
                description="Research area listed by MIEPS."
                image={area.image}
                imageAlt={area.imageAlt}
                href={`/research/${area.slug}`}
                index={index}
              />
            ))}
          </div>
          <p className="research-disclaimer">The source website names these areas but does not publish specific project descriptions or publications.</p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Featured learning program"
            title="Sedimentology and Stratigraphy — I."
            description="An introductory course announced by MIEPS for geology students, lecturers, and practitioners."
          />
          <ScrollStage3D intensity={0.9}>
            <div className="feature-grid">
              <div className="feature-image">
                <Image
                  src={featuredCourse.image}
                  alt="MIEPS announcement poster for the Sedimentology and Stratigraphy introductory course"
                  fill
                  sizes="(max-width: 760px) 100vw, 55vw"
                />
              </div>
              <div className="feature-copy">
                <span className="feature-meta">Course archive · September–November 2026</span>
                <h3>{featuredCourse.title}</h3>
                <p>
                  {featuredCourse.description} The course concluded on November
                  15, 2026; registration is closed.
                </p>
                <div style={{ marginTop: 27 }}>
                  <ArrowLink href="/registration" light>View course archive</ArrowLink>
                </div>
              </div>
            </div>
          </ScrollStage3D>
        </Container>
      </section>

      <section className="section section-dark">
        <Container>
          <div className="section-topline">
            <SectionHeading
              eyebrow="Education & activities"
              title="Courses and training published by MIEPS."
              description="The institute’s activities page lists specialized courses, technical lectures, and completed programs."
              light
            />
            <ArrowLink href="/education" light>Explore education</ArrowLink>
          </div>
          <div className="learning-paths">
            {educationPrograms.slice(0, 3).map((program, index) => (
              <Link className="learning-path" href="/education" key={program.title}>
                <span>0{index + 1}</span>
                <strong>{program.title}</strong>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="event-note">Program descriptions are based on the MIEPS activities page.</p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-topline">
            <SectionHeading
              eyebrow="Events"
              title="Gathering around earth science."
              description="MIEPS event listings are separated into upcoming opportunities and the archive by date."
            />
            <ArrowLink href="/conferences">Conference hub</ArrowLink>
          </div>
          {upcoming.length ? (
            <div className="activity-grid">
              {upcoming.map((activity) => (
                <Reveal key={activity.slug} className="activity-card">
                  <div className="activity-card-top">
                    <span className="activity-date">{activity.dateLabel || formatDate(activity.date)}</span>
                  </div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description ?? "Listed in the MIEPS activities directory."}</p>
                  {activity.location && <p className="activity-location">{activity.location}</p>}
                  <Link className="arrow-link" href={activity.href} style={{ marginTop: 18 }}>
                    View details <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="empty-note">There are no upcoming event listings in the MIEPS source data. Browse the archive for past activities.</p>
          )}
        </Container>
      </section>

      <section className="section section-small">
        <Container>
          <ScrollStage3D intensity={0.85}>
            <div className="safety-panel">
              <div className="safety-copy">
                <Eyebrow>Earthquake safety</Eyebrow>
                <h2>Knowledge today. Safer communities tomorrow.</h2>
                <p>
                  Explore clear, educational preparedness guidance and links to
                  established public-safety resources. This website is not a
                  real-time emergency alert service.
                </p>
                <ButtonLink href="/earthquake-safety">Explore safety resources</ButtonLink>
              </div>
              <div className="safety-side">
                <div className="safety-lottie-card">
                  <LottieScene
                    name="seismic-wave"
                    className="safety-lottie-box"
                    ariaLabel="Animated seismic wave propagation diagram"
                  />
                  <div className="safety-lottie-meta">
                    <Badge variant="teal" className="mb-1.5">Preparedness Guide</Badge>
                    <strong>Seismic Awareness</strong>
                    <span>Educational guidance structured across before, during, and after shaking.</span>
                  </div>
                </div>
                <ul className="safety-points">
                  <li><strong>Before</strong> Prepare a plan and understand your surroundings.</li>
                  <li><strong>During</strong> Follow established protective actions for your situation.</li>
                  <li><strong>After</strong> Check for immediate hazards and follow official guidance.</li>
                </ul>
              </div>
            </div>
          </ScrollStage3D>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-topline">
            <SectionHeading
              eyebrow="From the institute"
              title="Ideas, learning, and updates."
              description="An editorial space for verified announcements, educational opportunities, and research stories."
            />
            <ArrowLink href="/contact">Share an inquiry</ArrowLink>
          </div>
          <div className="news-list">
            {newsItems.map((item, index) => (
              <Reveal className="news-item" delay={index * 0.06} key={item.title}>
                <span className="news-index">0{index + 1}</span>
                <div className="news-copy">
                  <Eyebrow>{item.category}</Eyebrow>
                  <h3>{item.title}</h3>
                  <span className="activity-date">{item.date}</span>
                  <p>{item.description}</p>
                </div>
                <ArrowLink href={item.href}>Explore</ArrowLink>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-tint section-small">
        <Container>
          <ScrollStage3D intensity={0.85}>
            <div className="collab-panel">
              <div>
                <Eyebrow light>Collaboration</Eyebrow>
                <h2 style={{ maxWidth: 760, margin: 0, fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 540, letterSpacing: "-.045em", lineHeight: 1.12 }}>
                  Better questions emerge when disciplines meet.
                </h2>
                <p className="section-lead" style={{ color: "#bfd3da" }}>
                  MIEPS describes an advisory network of international partners and Myanmar geoscientists. Its 2026 earthquake memorial conference listed academic departments in Taiwan and the United States, alongside Kyoto University’s Disaster Prevention Research Institute, as co-organizers.
                </p>
                <div style={{ marginTop: 28 }}>
                  <ButtonLink href="/about">About the institute</ButtonLink>
                </div>
              </div>
              <div className="collab-lottie-wrap" aria-hidden="true">
                <LottieScene name="tectonic-strata" className="collab-lottie" />
                <Badge variant="glass" className="mt-3">Interdisciplinary Geoscience</Badge>
              </div>
            </div>
          </ScrollStage3D>
        </Container>
      </section>
    </>
  );
}
