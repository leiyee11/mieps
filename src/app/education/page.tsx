import type { Metadata } from "next";
import { ActivityBrowser } from "@/components/activity-browser";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";
import {
  activities,
  activityMetrics,
  educationPrograms,
  siteImages,
} from "@/data/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Education & Activities",
  description: "Explore educational activities and learning opportunities.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <>
      <PageHero
        image={siteImages.education}
        imageAlt="Illustrative hands examining a mineral sample"
        eyebrow="Education & activities"
        title="Courses, training, and scientific exchange."
        description="Explore MIEPS course areas and the activities recorded in its published events directory."
        crumb="Education & activities"
      />
      <section className="page-section">
        <Container>
          <div className="metric-grid" aria-label="MIEPS activities figures">
            {activityMetrics.map((metric, index) => (
              <Reveal key={metric.label} delay={index * 0.05}>
                <article className="metric-card h-full">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="research-disclaimer">
            Figures are reproduced from the MIEPS activities page, which does not state a reporting period.
          </p>
          <SectionHeading
            eyebrow="Specialized educational courses"
            title="Course areas featured by MIEPS."
            description="Program descriptions below are taken from the institute’s published activities page. Individual dates are shown only when the source provides them."
          />
          <div className="program-grid">
            {educationPrograms.map((program, index) => (
              <Reveal key={program.title} delay={index * 0.06}>
                <article className="program-card h-full">
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <p className="program-detail">{program.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 72 }}>
            <SectionHeading
              eyebrow="Activity archive"
              title="Events listed by MIEPS."
              description="All entries in the source directory are past events. Listings with no published location or additional details are shown without invented information."
            />
          </div>
          <ActivityBrowser items={activities} detailPrefix="/activities" />
        </Container>
      </section>
    </>
  );
}
