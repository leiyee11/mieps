import Image from "next/image";
import type { Metadata } from "next";
import { Compass, Globe2, GraduationCap, Microscope } from "lucide-react";
import { OrganizationChart } from "@/components/organization-chart";
import { TeamSectionList } from "@/components/team-showcase";
import { HeroDepth3D, ScrollStage3D } from "@/components/scroll-3d";
import { CloudLayer } from "@/components/cloud-layer";
import { RouteBreadcrumb } from "@/components/route-breadcrumb";
import { Badge, ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { siteImages, team } from "@/data/site";

export const metadata: Metadata = {
  title: "About MIEPS",
  description:
    "Learn about the Myanmar Institute of Earth and Planetary Sciences, its vision, mission, values, leadership, and advisory board.",
  alternates: { canonical: "/about" },
};

const missionPillars = [
  {
    title: "Education & Future Leaders",
    icon: GraduationCap,
    body: "To provide the quality education and research, compelling and inclusive learning environments and experiences for students to tackle problems related to the earth and planetary sciences, and become future skillful generations/leaders in academics, industry and government.",
  },
  {
    title: "Interdisciplinary Research",
    icon: Microscope,
    body: "To endeavour to conduct high quality and standard interdisciplinary research works, and professional developments with academic freedom for faculty, researchers and students.",
  },
  {
    title: "Societal & Community Impact",
    icon: Globe2,
    body: "To contribute advanced research findings and knowledge to society and concerned government agencies, and educators of all levels such as elementary, middle and high schools, and serve community through engagement with government agencies, non-government organizations, and industries; philanthropic activities; and solving local, regional and global problems.",
  },
];

const president = team.find((member) => member.role === "President");
const advisors = team.filter((member) => member.role === "Advisor");

export default function AboutPage() {
  return (
    <>
      {/* COMBINED DARK HERO + PURPOSE & VALUES */}
      <section className="about-hero">
        <div className="page-hero-image">
          <Image
            src={siteImages.myanmar}
            alt="Landscape illustrating the earth-science context of Myanmar"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <CloudLayer className="page-hero-clouds" />
        <div className="contour-lines" aria-hidden="true" />
        <div className="film-grain" aria-hidden="true" />
        <Container className="about-hero-content">
          <HeroDepth3D>
            <RouteBreadcrumb />
            <div className="about-hero-grid">
              <div className="about-hero-main">
                <Eyebrow light>About the institute</Eyebrow>
                <h1>Building earth-science knowledge for Myanmar.</h1>
                <p className="about-hero-lead">
                  MIEPS is founded with the purposes of delivering quality
                  education and research opportunities for students and faculty of
                  the Higher Education Institutions, particularly in the earth and
                  planetary sciences field.
                </p>
              </div>
              <aside className="about-values-card" aria-label="Purpose and Values">
                <Eyebrow light>Purpose &amp; Values</Eyebrow>
                <h2>Quality education, diversity, well-being, and equity.</h2>
                <p>
                  We value advancing the diversity and inclusiveness of faculty,
                  researchers, students, and staffs; providing resources for the
                  well-being of all members of the institute and community; and
                  ensuring equity without discrimination on the basis of race,
                  color, sex, gender identity, religion, disability, age, genetic
                  information, veteran status, ancestry, or national or ethnic
                  origin.
                </p>
              </aside>
            </div>
          </HeroDepth3D>
        </Container>
      </section>

      {/* VISION & MISSION — SIGNATURE BANNER + 3-PILLAR LAYOUT */}
      <section className="page-section">
        <Container>
          <SectionHeading
            eyebrow="Vision & Mission"
            title="Guided toward a safer and sustainable society."
          />

          <ScrollStage3D intensity={0.85}>
            <article className="vision-banner">
              <div className="vision-banner-meta">
                <Badge variant="glass">
                  <Compass size={13} aria-hidden="true" />
                  <span>Our Vision</span>
                </Badge>
                <h3>A pre-eminent institute in earth and planetary sciences.</h3>
              </div>
              <blockquote className="vision-banner-quote">
                To emerge a pre-eminent institute in contributing skills and
                knowledge, attitudes and values to students and faculty through
                education and research in the areas of earth and planetary
                sciences, addressing societal challenges towards safer and
                sustainable society.
              </blockquote>
            </article>
          </ScrollStage3D>

          <div className="mission-block">
            <div className="mission-block-header">
              <Eyebrow>Our Mission</Eyebrow>
              <h3>Three commitments guiding education, research, and public service.</h3>
            </div>
            <div className="mission-grid">
              {missionPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article className="mission-card h-full" key={pillar.title}>
                    <div className="mission-card-top">
                      <span className="mission-icon">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    </div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ABOUT US — DISTINCT PARTITIONED TINT BAND WITH HARMONIOUS TYPOGRAPHY */}
      <section className="page-section section-tint">
        <Container>
          <ScrollStage3D intensity={0.8}>
            <div className="about-story-card">
              <div className="about-story-heading">
                <Eyebrow>About Us</Eyebrow>
                <h2>A pioneering initiative for geoscience students in Myanmar.</h2>
                <div className="about-story-tags">
                  <Badge variant="default">Systematic Geoscience Training</Badge>
                  <Badge variant="teal">International Advisory Network</Badge>
                  <Badge variant="gold">Short · Medium · Long-Term Plans</Badge>
                </div>
              </div>
              <div className="about-story-copy">
                <p>
                  Myanmar Institute of Earth and Planetary Sciences (MIEPS) is a
                  pioneering initiative that aims to fill the gap of quality
                  education and research opportunities for geoscience students in
                  Myanmar, especially in the wake of the COVID-19 pandemic. MIEPS
                  offers a systematic and progressive approach to equip students
                  and lecturers with advanced knowledge and skills in geosciences
                  and related technologies, and to prepare them for the global
                  standards of professional and academic excellence. MIEPS also
                  envisions to expand its scope to the broader field of earth and
                  planetary sciences, and to conduct cutting-edge research on the
                  earth system in the near future.
                </p>
                <p>
                  MIEPS is organized by a network of international partners from
                  various disciplines, who serve as the part of advisory board of
                  the institute, international burmese geoscientists and
                  researchers, who contribute their expertise and experience to
                  the institute. MIEPS follows short-term, medium-term and
                  long-term plans that are consistent with its vision and mission,
                  and that will be expanded according to the circumstances.
                </p>
              </div>
            </div>
          </ScrollStage3D>
        </Container>
      </section>

      {/* LEADERSHIP — CLEAN WHITE BAND */}
      <section className="page-section">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Institute leadership"
            description="Select a profile to view research expertise and academic background."
          />
          {president && <TeamSectionList members={[president]} featured />}
        </Container>
      </section>

      {/* ADVISORY BOARD — DISTINCT MINERAL TINT BAND */}
      <section className="page-section section-tint">
        <Container>
          <SectionHeading
            eyebrow="Advisory board"
            title="A network of international earth-science expertise."
            description="Select any advisor to open their full profile and research focus."
          />
          <TeamSectionList members={advisors} />
        </Container>
      </section>

      {/* ORGANIZATION STRUCTURE — CLEAN WHITE BAND */}
      <section className="page-section">
        <Container>
          <SectionHeading
            eyebrow="Organization"
            title="Institute organization structure."
            description="Governance councils, executive leadership, administrative offices, academic directorates, and specialized earth and planetary science divisions."
          />
          <ScrollStage3D intensity={0.65}>
            <OrganizationChart />
          </ScrollStage3D>
          <div style={{ marginTop: 36 }}>
            <ButtonLink href="/contact" variant="primary">Contact the institute</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
