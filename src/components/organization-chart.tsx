"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  Microscope,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const staffOffices = [
  "Evaluation Dept.",
  "International & External Relation Dept.",
  "Legal Counseling",
  "Public Relations",
];

const adminLeft = [
  "Human Resources",
  "Strategic Planning & Finance Admin",
  "Student Service & Other",
];

const adminRight = ["Info Tech.", "Advertising", "Operation Unit"];

const academicTracks = [
  {
    director: "Executive Director",
    subtitle: "Research",
    icon: Microscope,
    units: ["Research Management", "Research Divisions"],
    highlightedUnit: null,
  },
  {
    director: "Executive Director",
    subtitle: "Education",
    icon: GraduationCap,
    units: ["Academic Divisions"],
    highlightedUnit: "Academic Divisions",
  },
  {
    director: "Executive Director",
    subtitle: "Development",
    icon: Sparkles,
    units: ["Academic Development & Publishing", "Library"],
    highlightedUnit: null,
  },
];

const divisionGroups = [
  {
    label: "Earth Materials & Resources",
    accent: "gold" as const,
    items: [
      "Earth resources, exploration & mining geology",
      "Mineralogy, petrology, gemology & geochemistry",
      "Sedimentology, stratigraphy, paleontology & petroleum geology",
    ],
  },
  {
    label: "Tectonics, Hazards & Earth Systems",
    accent: "teal" as const,
    items: [
      "Active tectonics & structural geology",
      "Geohazard & environmental geology",
      "Geotech & engineering geology & hydrogeology",
      "Surveying, remote sensing & GIS",
      "Geophysics & geodesy",
      "Atmosphere, oceans & climate",
    ],
  },
  {
    label: "Planetary Sciences",
    accent: "ocean" as const,
    items: [
      "Astrobiology",
      "Cosmochemistry",
      "Planetary Geochemistry",
      "Planetary Mineralogy",
      "Planetary Geosciences",
    ],
  },
];

export function OrganizationChart() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="org-shell">
      <div className="org-toolbar">
        <div className="org-toolbar-title">
          <Badge variant="teal">Institutional Chart</Badge>
          <span>MIEPS Governance, Operations &amp; Academic Structure</span>
        </div>
      </div>

      <div className="org-canvas">
        {/* TIER 1: GOVERNANCE & EXECUTIVE LEADERSHIP */}
        <motion.div
          className="org-tier-governance"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="org-gov-top">
            <div className="org-gov-spacer" aria-hidden="true" />
            <div className="org-node org-node-council">
              <span className="org-node-kicker">Governing Body</span>
              <h3>Institute Council</h3>
            </div>
            <div className="org-node org-node-advisory">
              <div className="org-node-head">
                <Globe2 size={16} aria-hidden="true" />
                <span>Advisory Board</span>
              </div>
              <p>Int. partners &amp; Burmese earth scientists (Over the World)</p>
            </div>
          </div>

          <div className="org-stem-short" aria-hidden="true" />

          <div className="org-gov-exec">
            <div className="org-node org-node-side-council">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Executive Council</span>
            </div>
            <div className="org-h-link" aria-hidden="true" />
            <div className="org-node org-node-president">
              <span className="org-node-kicker">Executive Lead</span>
              <h3>President</h3>
            </div>
            <div className="org-h-link" aria-hidden="true" />
            <div className="org-node org-node-side-council">
              <Compass size={16} aria-hidden="true" />
              <span>Education &amp; Research Council</span>
            </div>
          </div>
        </motion.div>

        {/* TRUNK CONNECTOR DOWN FROM PRESIDENT */}
        <div className="org-main-trunk" aria-hidden="true">
          <span className="org-trunk-line" />
        </div>

        {/* TIER 2: PRESIDENT'S DIRECT SUPPORT OFFICES */}
        <div className="org-offices-wrap">
          <div className="org-offices-rail" aria-hidden="true" />
          <div className="org-offices-grid">
            {staffOffices.map((office) => (
              <div className="org-office-col" key={office}>
                <span className="org-office-stem" aria-hidden="true" />
                <div className="org-node org-node-office">{office}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TIER 3: TWO VICE-PRESIDENT PILLARS */}
        <div className="org-pillars">
          {/* LEFT PILLAR: VICE-PRESIDENT (ADMIN) */}
          <motion.section
            className="org-pillar org-pillar-admin"
            aria-label="Vice-president Admin"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <div className="org-pillar-stem" aria-hidden="true" />
            <div className="org-node org-node-vp-admin">
              <div className="org-node-head">
                <Building2 size={17} aria-hidden="true" />
                <span className="org-node-kicker">Operations Pillar</span>
              </div>
              <h3>Vice-president (Admin)</h3>
            </div>

            <div className="org-sub-branch org-sub-branch-2" aria-hidden="true" />

            <div className="org-admin-columns">
              <div className="org-stack">
                {adminLeft.map((unit) => (
                  <div className="org-node org-node-admin-unit" key={unit}>
                    <Users size={14} aria-hidden="true" />
                    <span>{unit}</span>
                  </div>
                ))}
              </div>
              <div className="org-stack">
                {adminRight.map((unit) => (
                  <div className="org-node org-node-admin-unit" key={unit}>
                    <Layers size={14} aria-hidden="true" />
                    <span>{unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* RIGHT PILLAR: VICE-PRESIDENT (ACADEMIC AFFAIRS) */}
          <motion.section
            className="org-pillar org-pillar-academic"
            aria-label="Vice-president Academic Affairs"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <div className="org-pillar-stem" aria-hidden="true" />
            <div className="org-node org-node-vp-academic">
              <div className="org-node-head">
                <GraduationCap size={18} aria-hidden="true" />
                <span className="org-node-kicker">Academic &amp; Research Pillar</span>
              </div>
              <h3>Vice-president (Academic Affairs)</h3>
            </div>

            <div className="org-sub-branch org-sub-branch-3" aria-hidden="true" />

            <div className="org-academic-columns">
              {academicTracks.map((track) => {
                const Icon = track.icon;
                return (
                  <div className="org-track-col" key={track.subtitle}>
                    <div className="org-node org-node-director">
                      <div className="org-node-head">
                        <Icon size={15} aria-hidden="true" />
                        <span>{track.director}</span>
                      </div>
                      <strong>({track.subtitle})</strong>
                    </div>
                    <div className="org-track-units">
                      {track.units.map((unit) => {
                        const isHighlight = unit === track.highlightedUnit;
                        return (
                          <div
                            key={unit}
                            className={cn(
                              "org-node org-node-academic-unit",
                              isHighlight && "org-node-divisions-trigger",
                            )}
                          >
                            {unit}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        </div>

        {/* CONNECTOR FROM ACADEMIC DIVISIONS TO DISCIPLINE GROUPS */}
        <div className="org-divisions-connector" aria-hidden="true">
          <span className="org-div-stem" />
          <span className="org-div-rail" />
        </div>

        {/* TIER 4: ACADEMIC & RESEARCH DIVISIONS */}
        <motion.section
          className="org-divisions-panel"
          aria-label="Academic Divisions"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, delay: 0.16 }}
        >
          <div className="org-divisions-header">
            <Badge variant="gold">Academic Divisions</Badge>
            <span>Fourteen specialized fields across Earth &amp; Planetary Sciences</span>
          </div>
          <div className="org-divisions-grid">
            {divisionGroups.map((group) => (
              <article
                className={cn("org-division-card", `org-division-${group.accent}`)}
                key={group.label}
              >
                <h4>{group.label}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
