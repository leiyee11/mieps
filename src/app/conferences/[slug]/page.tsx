import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { conferences, siteImages } from "@/data/site";

export function generateStaticParams() {
  return conferences.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = conferences.find((item) => item.slug === slug);
  return event
    ? {
        title: event.title,
        description: event.description,
        alternates: { canonical: `/conferences/${event.slug}` },
      }
    : {};
}

export default async function ConferenceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = conferences.find((item) => item.slug === slug);
  if (!event) notFound();

  return (
    <>
      <PageHero
        image={siteImages.conferences}
        imageAlt="Rock strata illustrating the geological focus of the conference"
        eyebrow="Conference archive"
        title={event.title}
        description={event.description ?? ""}
        crumb="Conferences"
      />
      <section className="page-section">
        <Container>
          <div className="safety-callout">
            This conference took place in March 2026. Its abstract and registration deadlines have passed; no registration links are active.
          </div>
          <div className="page-intro" style={{ marginTop: 42 }}>
            <div>
              <Eyebrow>Conference details</Eyebrow>
              <h2>{event.dateLabel}</h2>
            </div>
            <div className="page-intro-copy">
              <p><strong>Format:</strong> {event.location}</p>
              <p><strong>Time:</strong> {event.time}</p>
              <p><strong>Theme:</strong> {event.theme}</p>
              <p><strong>Abstract deadline:</strong> March 13, 2026</p>
              {event.sourceNote && <p>{event.sourceNote}</p>}
              <a className="text-link" href={event.sourceUrl} target="_blank" rel="noreferrer">
                View original MIEPS announcement <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </section>
      <section className="page-section section-tint">
        <Container>
          <SectionHeading
            eyebrow="Conference focus"
            title="Research themes in the call for abstracts."
          />
          <div className="two-column">
            {event.topics.map((topic) => (
              <article className="info-card" key={topic.title}>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="page-section">
        <Container className="page-intro">
          <div>
            <Eyebrow>Organizing committee</Eyebrow>
            <h2>Institutions named in the original announcement.</h2>
          </div>
          <div className="page-intro-copy">
            <ul className="objective-list">
              {event.organizers.map((organizer) => <li key={organizer}>{organizer}</li>)}
            </ul>
            <p style={{ marginTop: 24 }}>
              These organizations were listed as co-organizers of this conference; this does not imply a broader institutional partnership.
            </p>
            <ButtonLink href="/conferences">Back to conferences</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
