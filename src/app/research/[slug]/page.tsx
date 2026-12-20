import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { researchAreas } from "@/data/site";

export function generateStaticParams() {
  return researchAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = researchAreas.find((item) => item.slug === slug);
  return area
    ? {
        title: area.title,
        description: `${area.title} is listed as a research area by MIEPS.`,
        alternates: { canonical: `/research/${area.slug}` },
      }
    : {};
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = researchAreas.find((item) => item.slug === slug);
  if (!area) notFound();

  return (
    <>
      <PageHero
        image={area.image}
        imageAlt={area.imageAlt}
        eyebrow="MIEPS research area"
        title={area.title}
        description={`${area.title} is one of the four research areas listed on the MIEPS website.`}
        crumb="Research"
      />
      <section className="page-section">
        <Container className="page-intro">
          <div>
            <Eyebrow>Published category</Eyebrow>
            <h2>{area.title}</h2>
          </div>
          <div className="page-intro-copy">
            <p>
              MIEPS names this area on its research page. The source does not
              provide specific project descriptions, objectives, results,
              publications, or researcher assignments for this category.
            </p>
            <p>
              This page therefore presents the institute’s published
              classification without attributing unverified work to MIEPS.
            </p>
            <ButtonLink href="/research">Back to research</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
