import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { activities, siteImages } from "@/data/site";

export function generateStaticParams() {
  return activities.map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = activities.find((item) => item.slug === slug);
  return activity ? {
    title: activity.title,
    description: activity.description ?? `${activity.title} in the MIEPS activities archive.`,
    alternates: { canonical: `/activities/${activity.slug}` },
  } : {};
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = activities.find((item) => item.slug === slug);
  if (!activity) notFound();

  return (
    <>
      <PageHero
        image={siteImages.education}
        imageAlt="Geological materials illustrating MIEPS educational activities"
        eyebrow={`Education & activities · ${activity.category}`}
        title={activity.title}
        description={activity.description ?? "Listed in the MIEPS activities directory."}
        crumb="Education & activities"
      />
      <section className="page-section">
        <Container className="page-intro">
          <div>
            <Eyebrow>Activity archive · {activity.category}</Eyebrow>
            <h2>{activity.dateLabel}</h2>
          </div>
          <div className="page-intro-copy">
            <p>{activity.description ?? "Listed in the MIEPS activities directory."}</p>
            <p><strong>Location:</strong> {activity.location ?? "Not specified in the source listing."}</p>
            {activity.sourceNote && <p>{activity.sourceNote}</p>}
            <a className="text-link" href="https://mieps-edu.org/activities/" target="_blank" rel="noreferrer">
              View MIEPS activities source <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <ButtonLink href="/education">Back to education &amp; activities</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
