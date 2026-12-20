import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ScrollStage3D } from "@/components/scroll-3d";
import { Badge, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { LottieScene } from "@/components/lottie-player";
import { earthquakeSafety, siteImages } from "@/data/site";

export const metadata: Metadata = {
  title: "Earthquake Safety",
  description:
    "MIEPS earthquake preparedness guidance and Burmese posters for before, during, and after an earthquake.",
  alternates: { canonical: "/earthquake-safety" },
};

const resources = [
  { title: "Ready.gov — Earthquakes", href: "https://www.ready.gov/earthquakes" },
  { title: "USGS — Earthquake Hazards Program", href: "https://www.usgs.gov/programs/earthquake-hazards" },
  { title: "FEMA — Earthquake Risk", href: "https://www.fema.gov/emergency-managers/risk-management/earthquake" },
];

export default function EarthquakeSafetyPage() {
  return (
    <>
      <PageHero
        image={siteImages.safety}
        imageAlt="A geological fissure illustrating earthquake hazards"
        eyebrow="Earthquake safety"
        title="Knowledge today. Safer communities tomorrow."
        description="Explore MIEPS preparedness guidance and original Burmese posters. This page is educational and is not a real-time emergency alert service."
        crumb="Earthquake safety"
      />
      <section className="page-section">
        <Container>
          <div className="safety-callout">
            The English summaries below are adapted from MIEPS’s published Burmese earthquake-safety guide. They are general educational information, not emergency instructions for a specific event. Follow local emergency-management authorities.
          </div>
          <div className="page-intro" style={{ marginTop: 46 }}>
            <div>
              <Eyebrow>Understanding earthquakes</Eyebrow>
              <h2>Preparedness is useful before, during, and after shaking.</h2>
              <div className="safety-lottie-card" style={{ marginTop: 24 }}>
                <LottieScene
                  name="seismic-wave"
                  className="safety-lottie-box"
                  ariaLabel="Animated seismic wave diagram"
                />
                <div className="safety-lottie-meta">
                  <Badge variant="teal" className="mb-1">3-Stage Framework</Badge>
                  <strong>Before · During · After</strong>
                  <span>Clear community reminders adapted from published MIEPS guides.</span>
                </div>
              </div>
            </div>
            <div className="page-intro-copy">
              <p>
                MIEPS organizes its earthquake-safety guide around three
                stages: before an earthquake, during shaking, and after an
                earthquake. The guide encourages households, schools, and
                workplaces to plan ahead and to consider people who may need
                additional support.
              </p>
              <a className="text-link" href={earthquakeSafety.sourceUrl} target="_blank" rel="noreferrer">
                Open the original MIEPS Burmese guide <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div style={{ marginTop: 52 }}>
            <SectionHeading
              eyebrow="Preparedness guide"
              title="Practical reminders from the MIEPS guide."
            />
          </div>
          <div className="safety-step-grid">
            {earthquakeSafety.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <article className="safety-step h-full">
                  <h2>{step.title}</h2>
                  <ul>
                    {step.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="page-section section-tint">
        <Container>
          <SectionHeading
            eyebrow="MIEPS resources"
            title="Download the original Burmese posters."
            description="These posters are reproduced from the MIEPS earthquake-safety page. The summaries above provide a text alternative to the poster images."
          />
          <ScrollStage3D intensity={0.75}>
            <div className="safety-poster-grid">
              {earthquakeSafety.steps.map((step) => (
                <figure className="safety-poster" key={step.title}>
                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={1024}
                    height={683}
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <figcaption>
                    <span>{step.title}</span>
                    <a href={step.image} download>
                      Download <Download size={13} aria-hidden="true" />
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </ScrollStage3D>
        </Container>
      </section>
      <section className="page-section">
        <Container>
          <SectionHeading
            eyebrow="Further learning"
            title="Consult established public-safety sources."
            description="These external resources provide additional general guidance. Use locally relevant instructions from emergency authorities."
          />
          <div className="resource-links">
            {resources.map((resource) => (
              <a className="resource-link" href={resource.href} target="_blank" rel="noreferrer" key={resource.href}>
                {resource.title}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
