import { Eyebrow } from "@/components/ui/site-primitives";

const collaborators = [
  { name: "National Taiwan University", sub: "Department of Geosciences" },
  { name: "Kyoto University", sub: "Disaster Prevention Research Institute" },
  { name: "University of Tokyo", sub: "Earthquake Research Institute" },
  { name: "University of Hawaiʻi", sub: "SOEST · Marine Geophysics" },
  { name: "Earth Observatory of Singapore", sub: "Regional Geohazards Network" },
  { name: "Western Washington University", sub: "Earthquake Geology" },
  { name: "University of Oregon", sub: "Earth Sciences · Paleoseismology" },
  { name: "University of New Mexico", sub: "Geophysics & InSAR Geodesy" },
];

export function Marquee() {
  const doubled = [...collaborators, ...collaborators];

  return (
    <section className="section section-small marquee-section" aria-label="International academic collaborators">
      <div className="container">
        <div className="marquee-header">
          <Eyebrow>International Academic Network</Eyebrow>
          <p>
            Advisor affiliations and academic co-organizers referenced across
            MIEPS published profiles and conferences.
          </p>
        </div>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track">
          {doubled.map((partner, idx) => (
            <div className="marquee-item" key={`${partner.name}-${idx}`}>
              <strong>{partner.name}</strong>
              <span>{partner.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
