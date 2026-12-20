import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { featuredCourse, siteImages } from "@/data/site";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Registration",
  description:
    "Archived registration information and syllabus for the MIEPS Sedimentology and Stratigraphy introductory course.",
  alternates: { canonical: "/registration" },
};

export default function RegistrationPage() {
  return (
    <>
      <PageHero
        image={siteImages.education}
        imageAlt="Mineral sample illustrating earth-science education"
        eyebrow="Registration"
        title="Course announcements and registration status."
        description="The MIEPS course announcement available for migration has concluded. No current registration opportunity is listed."
        crumb="Registration"
      />
      <section className="page-section">
        <Container>
          <div className="safety-callout">
            Archived course: registration closed on {formatDate(featuredCourse.registrationEnd)}, and the course ended on {formatDate(featuredCourse.courseEnd)}. No registration link is active.
          </div>
          <div className="page-intro" style={{ marginTop: 42 }}>
            <div className="organization-figure">
              <Image
                src={featuredCourse.image}
                alt="MIEPS announcement poster for the Sedimentology and Stratigraphy introductory course"
                width={768}
                height={432}
                sizes="(max-width: 760px) 100vw, 42vw"
              />
            </div>
            <div className="page-intro-copy">
              <Eyebrow>Course archive</Eyebrow>
              <h2>{featuredCourse.title}</h2>
              <p>{featuredCourse.description}</p>
              <p><strong>Audience:</strong> {featuredCourse.audience}</p>
              <p>
                <strong>Registration:</strong> {formatDate(featuredCourse.registrationStart)} – {formatDate(featuredCourse.registrationEnd)}
              </p>
              <p>
                <strong>Notification:</strong> {formatDate(featuredCourse.notificationDate)} ·{" "}
                <strong>Orientation:</strong> {formatDate(featuredCourse.orientationDate)}
              </p>
              <p>
                <strong>Course dates:</strong> {formatDate(featuredCourse.courseStart)} – {formatDate(featuredCourse.courseEnd)}
              </p>
              <p>{featuredCourse.completionNote}</p>
              <p>{featuredCourse.creditNote}</p>
              <a className="text-link" href={featuredCourse.sourceUrl} target="_blank" rel="noreferrer">
                View original MIEPS announcement <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </section>
      <section className="page-section section-tint">
        <Container>
          <SectionHeading
            eyebrow="Indicative syllabus"
            title="Twelve topics in sedimentology and stratigraphy."
            description="Topic summaries are adapted from the syllabus published in the MIEPS course announcement."
          />
          <ol className="syllabus-list">
            {featuredCourse.syllabus.map((module, index) => (
              <li key={module.title}>
                <details>
                  <summary>{String(index + 1).padStart(2, "0")} · {module.title}</summary>
                  <p>{module.description}</p>
                </details>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
