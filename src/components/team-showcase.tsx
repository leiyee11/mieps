"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, BookOpen, Building2, Mail, Phone, Sparkles } from "lucide-react";
import type { TeamMember } from "@/data/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Eyebrow } from "@/components/ui/site-primitives";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/reveal";

function parseExpertiseTags(expertise: string): string[] {
  return expertise
    .replace(/\.$/, "")
    .split(/,\s*(?:and\s+)?|\s+and\s+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1));
}

export function TeamSectionList({
  members,
  featured = false,
}: {
  members: TeamMember[];
  featured?: boolean;
}) {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  return (
    <>
      <div className={featured ? "" : "advisor-grid"}>
        {members.map((member, index) => (
          <Reveal key={member.name} delay={index * 0.04}>
            <article
              className={`advisor-card h-full ${featured ? "advisor-card-president" : ""}`}
            >
              <Image
                className="advisor-image"
                src={member.image}
                alt={member.name}
                width={featured ? 144 : 112}
                height={featured ? 144 : 112}
              />
              <div className="advisor-copy">
                <Eyebrow>{member.role}</Eyebrow>
                <h3>{member.name}</h3>
                {member.affiliation && (
                  <p className="advisor-affiliation">{member.affiliation}</p>
                )}
                <p>{member.bio}</p>
                <button
                  type="button"
                  className="advisor-detail-trigger"
                  onClick={() => setSelected(member)}
                >
                  <span>View profile details</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        titleId="professor-dialog-title"
        className="prof-dialog-shell"
      >
        {selected && (
          <div className="prof-dialog">
            <div className="prof-dialog-header">
              <div className="prof-dialog-portrait">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  width={120}
                  height={120}
                />
              </div>
              <div className="prof-dialog-identity">
                <Badge variant={selected.role === "President" ? "goldSolid" : "glass"}>
                  {selected.role === "President" ? "Institute President" : "Advisory Board"}
                </Badge>
                <h2 id="professor-dialog-title">{selected.name}</h2>
                {selected.affiliation && (
                  <p className="prof-dialog-affiliation">
                    <Building2 size={14} aria-hidden="true" />
                    <span>{selected.affiliation}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="prof-dialog-body" data-lenis-prevent>
              <div className="prof-dialog-section">
                <h3 className="prof-dialog-label">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Areas of Expertise</span>
                </h3>
                <div className="prof-dialog-tags">
                  {parseExpertiseTags(selected.expertise).map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="prof-dialog-section">
                <h3 className="prof-dialog-label">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Biography &amp; Research Profile</span>
                </h3>
                <div className="prof-dialog-bio-list">
                  {(selected.bioParagraphs ?? [selected.bio]).map((paragraph) => (
                    <p className="prof-dialog-bio" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {(selected.email || selected.phone) && (
                <>
                  <Separator />
                  <div className="prof-dialog-section">
                    <h3 className="prof-dialog-label">
                      <Mail size={14} aria-hidden="true" />
                      <span>Contact</span>
                    </h3>
                    <div className="prof-dialog-contacts">
                      {selected.email && (
                        <a className="prof-dialog-contact-pill" href={`mailto:${selected.email}`}>
                          <Mail size={14} aria-hidden="true" />
                          <span>{selected.email}</span>
                        </a>
                      )}
                      {selected.phone && (
                        <a
                          className="prof-dialog-contact-pill"
                          href={`tel:${selected.phone.replace(/\s+/g, "")}`}
                        >
                          <Phone size={14} aria-hidden="true" />
                          <span>{selected.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="prof-dialog-footer">
              <span className="prof-dialog-note">
                Myanmar Institute of Earth and Planetary Sciences
              </span>
              <Button variant="default" size="sm" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
