import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactChannels } from "@/components/contact-channels";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/ui";
import { siteImages } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Myanmar Institute of Earth and Planetary Sciences.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={siteImages.myanmar}
        imageAlt="Mountain ridges and waters illustrating Myanmar's landscape"
        eyebrow="Contact"
        title="Start a conversation."
        description="Reach the Myanmar Institute of Earth and Planetary Sciences for research collaborations, student administration, and institutional inquiries."
        crumb="Contact"
      />
      <section className="page-section section-tint">
        <Container className="contact-grid">
          <ContactChannels />
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
