import type { Metadata } from "next";
import { ActivityBrowser } from "@/components/activity-browser";
import { PageHero } from "@/components/page-hero";
import { Container, SectionHeading } from "@/components/ui";
import { conferences, siteImages } from "@/data/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Conferences",
  description: "Conference information and an archive of earth-science events.",
  alternates: { canonical: "/conferences" },
};

export default function ConferencesPage() {
  return (
    <>
      <PageHero
        image={siteImages.conferences}
        imageAlt="Illustrative strata visible in an exposed rock face"
        eyebrow="Conferences"
        title="Scientific exchange, recorded and accessible."
        description="Browse conference information published by MIEPS. Past events are kept in the archive rather than presented as upcoming opportunities."
        crumb="Conferences"
      />
      <section className="page-section section-tint">
        <Container>
          <SectionHeading
            eyebrow="Conference hub"
            title="MIEPS conference archive."
            description="The source website lists a memorial conference on the March 28, 2025 M7.7 Myanmar earthquake, held online in March 2026."
          />
          <ActivityBrowser items={conferences} detailPrefix="/conferences" archiveLabel="Previous conferences" />
        </Container>
      </section>
    </>
  );
}
