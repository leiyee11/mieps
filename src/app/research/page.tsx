import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ArrowLink, Container, ResearchCard, SectionHeading } from "@/components/ui";
import { researchAreas, siteImages } from "@/data/site";

export const metadata: Metadata = {
  title: "Research",
  description: "Explore MIEPS research themes in earth and planetary sciences.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        image={siteImages.research}
        imageAlt="Illustrative geological fissure through a rocky landscape"
        eyebrow="Research"
        title="Research areas at MIEPS."
        description="The MIEPS website lists four areas under its research projects: Speleology, Mining Geology, Natural Disaster, and Resource and Environment."
        crumb="Research"
      />
      <section className="page-section section-tint">
        <Container>
          <SectionHeading
            eyebrow="Research areas"
            title="Four areas named by the institute."
            description="The published source identifies these areas but does not provide named project summaries, publications, or researcher assignments."
          />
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
        </Container>
      </section>
      <section className="page-section">
        <Container className="page-intro">
          <div>
            <h2>Research stories and publications</h2>
          </div>
          <div className="page-intro-copy">
            <p>
              The MIEPS source website does not list project descriptions,
              publication records, or research staff for these areas. The
              research pages preserve the published categories without
              attributing unverified work or findings to the institute.
            </p>
            <ArrowLink href="/contact">Research inquiries</ArrowLink>
          </div>
        </Container>
      </section>
    </>
  );
}
