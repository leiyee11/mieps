export type ResearchArea = {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
};

export type Activity = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  endDate?: string;
  location?: string;
  description?: string;
  sourceNote?: string;
};

export type EducationProgram = {
  title: string;
  description: string;
  detail: string;
};

export type TeamMember = {
  name: string;
  role: "Advisor" | "President";
  expertise: string;
  affiliation?: string;
  bio: string;
  bioParagraphs?: string[];
  email?: string;
  phone?: string;
  image: string;
  sourceUrl: string;
};

export type Conference = Activity & {
  theme: string;
  time: string;
  abstractDeadline: string;
  organizers: string[];
  topics: { title: string; description: string }[];
  sourceUrl: string;
};

export const siteImages = {
  hero: "/images/hero-karst.jpg",
  myanmar: "/images/myanmar-lake.jpg",
  research: "/images/geological-rift.jpg",
  education: "/images/mineral-sample.jpg",
  conferences: "/images/rock-strata.jpg",
  safety: "/images/geological-rift.jpg",
  courseAnnouncement: "/images/sedimentology-course-announcement.jpg",
  organization: "/images/mieps-organization.png",
};

export const researchAreas: ResearchArea[] = [
  {
    slug: "speleology",
    title: "Speleology",
    image: "/images/speleology-cave.jpg",
    imageAlt: "Cave formations illustrating the field of speleology",
  },
  {
    slug: "mining-geology",
    title: "Mining Geology",
    image: "/images/mining-geology.jpg",
    imageAlt: "Rock benches illustrating mining geology",
  },
  {
    slug: "natural-disasters",
    title: "Natural Disaster",
    image: "/images/geological-rift.jpg",
    imageAlt: "A geological fissure illustrating natural-hazard research",
  },
  {
    slug: "resources-environment",
    title: "Resource and Environment",
    image: "/images/resources-environment.jpg",
    imageAlt: "A landscape illustrating the relationship between resources and the environment",
  },
];

export const educationPrograms: EducationProgram[] = [
  {
    title: "Structural Geology",
    description:
      "Mechanics of rock deformation, fault and fold geometries, strain analysis, and regional tectonics.",
    detail: "Three-month course; two batches held.",
  },
  {
    title: "Igneous Petrology",
    description:
      "Chemical and physical properties of volcanic and plutonic rocks, and their use in reconstructing tectonic histories and crustal evolution.",
    detail: "Three-month specialized track.",
  },
  {
    title: "Engineering Geology",
    description:
      "Geological formations, soil mechanics, and hazard assessment in relation to the built environment.",
    detail: "Applied-science short course.",
  },
  {
    title: "Petroleum Geology",
    description:
      "Reservoir characterization presented with an industry focus.",
    detail: "Expert lectures.",
  },
  {
    title: "Sedimentology and Stratigraphy",
    description:
      "Sedimentary processes, sediments and soils, sedimentary rocks, and the reconstruction of depositional environments.",
    detail: "Introductory course announced for 2026; archived below.",
  },
  {
    title: "Economic Geology",
    description:
      "Mineral exploration and economic deposit analysis.",
    detail: "Special lecture series.",
  },
];

export const activityMetrics = [
  { value: "14", label: "Events listed" },
  { value: "346", label: "Participants reported" },
  { value: "144", label: "International participants" },
  { value: "202", label: "Participants from Myanmar" },
];

const directoryDescription =
  "Listed in the MIEPS activities directory; no further event details were published.";

export const activities: Activity[] = [
  {
    slug: "structural-geology-tectonics-batch-1",
    title: "Structural Geology and Tectonics — Batch 1",
    category: "Short Course",
    date: "2024-03-04",
    dateLabel: "March 4, 2024",
    description: directoryDescription,
    sourceNote:
      "The source directory also lists an end date of May 4, 2025, which conflicts with the three-month course duration shown in MIEPS's program summary. Only the listed start date is shown here.",
  },
  {
    slug: "structural-geology-tectonics-batch-2",
    title: "Structural Geology and Tectonics — Batch 2",
    category: "Short Course",
    date: "2024-08-18",
    dateLabel: "August 18 – November 17, 2024",
    endDate: "2024-11-17",
    description: directoryDescription,
  },
  {
    slug: "tectonics-of-myanmar-and-se-asia",
    title: "Special Lecture Series on Tectonics of Myanmar and Southeast Asia",
    category: "Special Lecture Series",
    date: "2024-08-21",
    dateLabel: "August 21 – October 5, 2024",
    endDate: "2024-10-05",
    description: directoryDescription,
  },
  {
    slug: "igneous-petrology",
    title: "Igneous Petrology",
    category: "Short Course",
    date: "2024-12-28",
    dateLabel: "December 28, 2024 – February 28, 2025",
    endDate: "2025-02-28",
    description: directoryDescription,
  },
  {
    slug: "environmental-impacts-of-mining",
    title: "Environmental Impacts of Mining",
    category: "Training",
    date: "2025-02-14",
    dateLabel: "February 14 – March 16, 2025",
    endDate: "2025-03-16",
    description: directoryDescription,
  },
  {
    slug: "environmental-sciences-engineering-geology",
    title: "Environmental Sciences and Engineering Geology",
    category: "Knowledge Sharing Program",
    date: "2025-05-26",
    dateLabel: "May 26, 2025",
    description: directoryDescription,
    sourceNote:
      "The source directory lists an end date of February 22, 2025, before the listed start date. The end date is omitted pending confirmation.",
  },
  {
    slug: "earthquake-risk-mitigation-webinar",
    title: "Beyond the March 28, 2025 Myanmar Earthquake: Earthquake Risk Mitigation",
    category: "Webinar",
    date: "2025-06-14",
    dateLabel: "June 14–15, 2025",
    endDate: "2025-06-15",
    description: directoryDescription,
  },
  {
    slug: "groundwater-now-and-future",
    title: "Groundwater: Now and Future",
    category: "Webinar",
    date: "2025-06-30",
    dateLabel: "June 30, 2025",
    description: directoryDescription,
  },
  {
    slug: "engineering-geology",
    title: "Engineering Geology",
    category: "Short Course",
    date: "2025-07-12",
    dateLabel: "July 12 – September 12, 2025",
    endDate: "2025-09-12",
    description: directoryDescription,
  },
  {
    slug: "economic-geology-douglas-kirwin",
    title: "Economic Geology Lecture — Prof. Douglas Kirwin",
    category: "Special Lecture",
    date: "2025-09-14",
    dateLabel: "September 14–16, 2025",
    endDate: "2025-09-16",
    description: directoryDescription,
  },
  {
    slug: "moe-he-ec-members-annual-report",
    title: "MOE/HE/EC Members Annual Report",
    category: "Meeting",
    date: "2025-11-04",
    dateLabel: "November 4, 2025",
    description: directoryDescription,
  },
  {
    slug: "emily-meeting",
    title: "Emily",
    category: "Meeting",
    date: "2025-11-06",
    dateLabel: "November 6, 2025",
    description: directoryDescription,
    sourceNote:
      "The source directory provides only this title, category, and date.",
  },
  {
    slug: "petroleum-geologists-arena",
    title: "Economic Geology Lecture — Petroleum Geologists' Arena",
    category: "Special Lecture",
    date: "2025-11-15",
    dateLabel: "November 15, 2025",
    description: directoryDescription,
  },
  {
    slug: "memorial-conference-2025-myanmar-earthquake",
    title: "Memorial Conference on the 2025 M7.7 Myanmar Earthquake",
    category: "Conference",
    date: "2026-03-27",
    dateLabel: "March 27–29, 2026",
    endDate: "2026-03-29",
    location: "Online",
    description:
      "An online memorial conference focused on research related to the March 28, 2025 M7.7 Myanmar earthquake.",
    sourceNote:
      "The conference page gives the dates as March 27–29, 2026; the activities directory lists March 26–29, 2026.",
  },
];

export const featuredCourse = {
  title: "Sedimentology and Stratigraphy — I (Introductory Course)",
  image: siteImages.courseAnnouncement,
  audience:
    "Geology undergraduates and postgraduates, geology lecturers, and geology graduates or practitioners.",
  description:
    "MIEPS announced a short course using recorded lectures, webinars, lecture summaries, further readings, assessments, assignments, and project exercises focused on Myanmar and Southeast Asia.",
  completionNote:
    "The announcement says certificates are awarded to participants who satisfactorily complete the course work and activities.",
  creditNote:
    "The announcement states that a credit-transfer system was being arranged for geology undergraduates and postgraduates.",
  registrationStart: "2026-07-29",
  registrationEnd: "2026-08-31",
  notificationDate: "2026-09-07",
  orientationDate: "2026-09-10",
  courseStart: "2026-09-11",
  courseEnd: "2026-11-15",
  sourceUrl: "https://mieps-edu.org/registration/",
  syllabus: [
    {
      title: "Overview",
      description:
        "Sedimentology and stratigraphy; sedimentary rocks in the rock cycle; products of deposition; rock-family abundance through time; soils.",
    },
    {
      title: "Weathering and Soils",
      description:
        "Weathering, erosion, mass wasting, slope transport, differential erosion, mineral stability, chemical weathering, climate, and soils.",
    },
    {
      title: "Sedimentary Textures",
      description:
        "Siliciclastic rock components, grain-size parameters, grain morphology and fabrics, and textural maturity.",
    },
    {
      title: "Erosion, Transport and Formation of Sedimentary Structures",
      description:
        "Sediment transport, lithostratigraphic units, the Hjulström diagram, graded bedding, bedforms, and meandering streams.",
    },
    {
      title: "Sedimentary Structures",
      description:
        "Ripples, dunes, cross-bedding, flaser bedding, aeolian dunes, lineations, antidunes, turbidity currents, turbidites, and the Bouma sequence.",
    },
    {
      title: "Alluvial and Fluvial Sedimentation",
      description:
        "Alluvium, depositional environments, alluvial-fan morphology and processes, sediment size and slope, channel avulsion, and tectonics.",
    },
    {
      title: "River System Sedimentology",
      description:
        "Stream components, braided and meandering rivers, their morphology and stratigraphic sequences, and river terraces.",
    },
    {
      title: "Deltas",
      description:
        "Delta morphology, components and processes; river-, tide-, and wave-dominated deltas; flooding and sedimentation.",
    },
    {
      title: "Beaches and Shorelines",
      description:
        "Wave movement, wave base, beach and nearshore zones, seasonal wave conditions, longshore currents, and drift.",
    },
    {
      title: "Beaches, Barrier Islands and Continental Shelves",
      description:
        "Beach compartments, spits, lagoons, barrier-island formation, and continental-shelf characteristics and controls.",
    },
    {
      title: "Deep Sea Sediments",
      description:
        "Marine sediment types and distribution, continental margins, deep-sea transport, turbidites, submarine fans, and facies.",
    },
    {
      title: "Deep Sea Sediments, continued",
      description:
        "Contour currents and contourites, thermohaline circulation, deep-water circulation, biogenic and carbonate sediments, CCDs, and deep-sea stratigraphy.",
    },
  ],
};

export const earthquakeSafety = {
  sourceUrl: "https://mieps-edu.org/earthquake-safety/",
  steps: [
    {
      title: "Before an earthquake",
      image: "/images/mieps-safety/before-earthquake.jpg",
      alt: "MIEPS Burmese earthquake-preparedness poster for before an earthquake",
      points: [
        "Identify safer places and exit routes in the places where you live, work, and study; practice what to do.",
        "Agree on a family or group communication plan and meeting place. Plan support for children, older adults, people with disabilities, and pets.",
        "Secure heavy furniture and objects where possible, and learn how to shut off gas, water, and electricity.",
        "Keep emergency supplies and important phone numbers ready; learn first aid and CPR from a qualified organization.",
      ],
    },
    {
      title: "During an earthquake",
      image: "/images/mieps-safety/during-earthquake.jpg",
      alt: "MIEPS Burmese earthquake-safety poster for actions during shaking",
      points: [
        "If indoors, follow Drop, Cover, and Hold On; protect your head and neck and stay clear of windows and objects that may fall.",
        "Do not use elevators. If outdoors, move away from buildings, walls, trees, and power lines when it is safe to do so.",
        "If driving, stop away from overpasses and power lines and remain in the vehicle until shaking stops.",
        "If a power line falls on your vehicle, stay inside, avoid touching metal, and wait for help.",
      ],
    },
    {
      title: "After an earthquake",
      image: "/images/mieps-safety/after-earthquake.jpg",
      alt: "MIEPS Burmese earthquake-safety poster for after an earthquake",
      points: [
        "Check for injuries and immediate hazards. Be prepared for aftershocks and avoid damaged structures.",
        "If gas may be leaking, avoid flames. Check utilities and building damage only when it is safe, and follow local officials.",
        "Listen for official updates, conserve emergency supplies, and keep roads clear for response vehicles.",
        "In coastal areas, respond promptly to tsunami warnings or strong local shaking by moving to higher ground and following authorities.",
      ],
    },
  ],
};

export const conferences: Conference[] = [
  {
    slug: "memorial-conference-2025-myanmar-earthquake",
    title: "Memorial Conference on the 2025 M7.7 Myanmar Earthquake",
    category: "Conference",
    date: "2026-03-27",
    dateLabel: "March 27–29, 2026",
    endDate: "2026-03-29",
    location: "Online",
    theme:
      "Earthquake disaster research for comprehensive preparedness to major events.",
    description:
      "An online memorial conference focused on research related to the March 28, 2025 M7.7 Myanmar earthquake.",
    time: "9:00 a.m.–12:00 p.m. Myanmar Time",
    abstractDeadline: "2026-03-13",
    organizers: [
      "Myanmar Institute of Earth and Planetary Sciences (MIEPS)",
      "Department of Geosciences, National Taiwan University",
      "Department of Earth and Planetary Sciences, University of New Mexico",
      "Disaster Prevention Research Institute, Kyoto University",
    ],
    topics: [
      {
        title: "Tectonics and Seismology",
        description:
          "Fault kinematics and dynamics, surface-rupture observations, afterslip, and tectonic implications.",
      },
      {
        title: "Impact and Management",
        description:
          "Earthquake damage, ground-motion observations, and earthquake disaster management.",
      },
    ],
    sourceNote:
      "The conference page gives the dates as March 27–29, 2026; the activities directory lists March 26–29, 2026.",
    sourceUrl: "https://mieps-edu.org/conference/",
  },
];

export const team: TeamMember[] = [
  {
    name: "Prof. Myo Thant",
    role: "President",
    expertise:
      "Earthquake engineering, Probabilistic Seismic Hazard Analysis (PSHA), urban microzonation, subsurface S-wave velocity profiling, tectonic landform analysis, and active Sagaing Fault studies.",
    affiliation:
      "Professor of Earth Sciences, Myanmar Institute of Earth and Planetary Sciences (MIEPS)",
    bio:
      "Prof. Myo Thant is a leading seismologist and Professor of Earth Sciences at the Myanmar Institute of Earth and Planetary Sciences (MIEPS) specializing in earthquake engineering, Probabilistic Seismic Hazard Analysis (PSHA), and urban microzonation.",
    bioParagraphs: [
      "Prof. Myo Thant is a leading seismologist and Professor of Earth Sciences at the Myanmar Institute of Earth and Planetary Sciences (MIEPS) specializing in earthquake engineering, Probabilistic Seismic Hazard Analysis (PSHA), and urban microzonation. Backed by collaborative advanced training at Kyoto University and the Chinese Academy of Sciences, his active research explores subsurface S-wave velocity profiling, tectonic landform analysis, and real-time seismic events, including investigations into the active Sagaing Fault zone. Over his prolific career, he has authored and co-authored over 30 peer-reviewed papers, high-level technical assessment reports, and conference proceedings. His highest-impact contributions feature groundbreaking tectonic research published in premier international journals, notably co-authoring structural evidence of Indian continental subduction and pioneering fault mechanics studies published in Nature Communications (including studies on the major 2025 Mandalay earthquake sequence), alongside peer-reviewed field studies on surface ruptures in the Bulletin of the Seismological Society of America. His definitive seismic assessment reports for Yangon and Mandalay serve as core foundational blueprints for urban risk reduction frameworks across Myanmar.",
    ],
    email: "mthant@mieps-edu.org",
    phone: "+66 0625621513",
    image: "/images/mieps-advisors/myo-thant.jpg",
    sourceUrl: "https://mieps-edu.org/team/prof-myo-thant/",
  },
  {
    name: "Prof. Kerry Sieh",
    role: "Advisor",
    expertise:
      "Earthquake geology, neotectonics, paleoseismology, tsunami geology, and physical volcanology.",
    affiliation:
      "Western Washington University; National Taiwan University; Earth Observatory of Singapore",
    bio:
      "His profile describes research and academic roles across earthquake geology and the Earth sciences, including founding leadership at the Earth Observatory of Singapore.",
    image: "/images/mieps-advisors/kerry-sieh.jpg",
    sourceUrl: "https://mieps-edu.org/team/prof-kerry-sieh/",
  },
  {
    name: "Prof. Gregory F. Moore",
    role: "Advisor",
    expertise: "Marine geophysics and related geoscience fields.",
    affiliation: "Professor Emeritus, University of Hawaiʻi",
    bio:
      "Prof. Gregory F. Moore is a distinguished geoscientist with more than four decades of experience in marine geophysics and related fields, with over 150 peer-reviewed papers.",
    bioParagraphs: [
      "Prof. Gregory F. Moore is a distinguished geoscientist with more than four decades of experience in marine geophysics and related fields. He currently serves as Professor Emeritus at the University of Hawaiʻi and previously held faculty and research positions at the University of Hawaiʻi, the University of Tulsa, the Cities Service Research Lab, and Scripps Institution of Oceanography.",
      "Throughout his career, Prof. Moore has published more than 150 peer-reviewed papers and has contributed significantly to the advancement of geoscience through research, leadership, and international collaboration. His experience includes serving as Chair of the Marine Geophysics Division at HIG/SOEST, Advisor to the Director General of CDEX/JAMSTEC, and Visiting Professor at institutions such as the University of Tokyo, GEOMAR in Germany, and Academia Sinica in Taiwan.",
      "Prof. Moore has received numerous honors for his contributions to the field, including the Miyashiro International Prize from the Geological Society of Japan, the Wing Ip Medal from the Asia Oceania Geosciences Society, and the Excellence Professorship/Petersen Prize from Kiel University/GEOMAR. He is also a Fellow of the Geological Society of America, the American Geophysical Union, and the Society of Exploration Geophysicists.",
    ],
    image: "/images/mieps-advisors/gregory-moore.jpg",
    sourceUrl: "https://mieps-edu.org/team/prof-gregory-f-moore/",
  },
  {
    name: "Prof. Hiroshi Kawase",
    role: "Advisor",
    expertise:
      "Structural engineering, seismic engineering, building science, earthquake-resistant design, and structural performance assessment.",
    affiliation: "Professor (Foundation Chair), Kyoto University",
    bio:
      "Prof. Hiroshi Kawase is a prominent expert in structural engineering and building science with over 150 papers in top journals and currently serves as Professor (Foundation chair) at Kyoto University.",
    bioParagraphs: [
      "Prof. Hiroshi Kawase is a prominent expert in structural engineering and building science. He earned his Doctorate from the Graduate School of Engineering, Kyoto University in 1990. His research integrates advanced seismic engineering principles with practical applications for earthquake-resistant design and structural performance assessment. Throughout his distinguished career, he has held various positions, including Researcher at Shimizu Corp. (1986–1988), Visiting Scholar at the University of Southern California, USA (1991–1992), and Long-term JICA expert with CENAPRED, Mexico (1993–1998).",
      "As a researcher, Prof. Kawase has published over 150 papers in top journals, many of which have been widely cited. His work on structural engineering and building science has also been recognized with several awards, including the Japan Society of Civil Engineers Award (2010) and the ASCE Structural Engineering Award (2015). Some notable publications by Prof. Kawase include multiple papers that have been cited over 100 times each. He has also served as Senior Researcher at Shimizu Corp. (1998–2000) and Associate Professor at Kyushu University (2000–2008). Prof. Kawase is currently serving as Professor (Foundation chair) at Kyoto University, a position he has held since 2021, and was previously Professor at Kyushu University (2008–2018).",
    ],
    image: "/images/mieps-advisors/hiroshi-kawase.jpg",
    sourceUrl: "https://mieps-edu.org/team/prof-hiroshi-kawase/",
  },
  {
    name: "Prof. Shinichi Matsushima",
    role: "Advisor",
    expertise:
      "Seismic hazard assessment, site characterization, microtremor analysis, ground motion prediction, and urban seismic risk mitigation.",
    affiliation: "Earthquake Research Institute, University of Tokyo",
    bio:
      "Prof. Shinichi Matsushima is a leading researcher in earthquake science, specializing in seismic hazard assessment, site characterization, and microtremor analysis.",
    bioParagraphs: [
      "Prof. Shinichi Matsushima is a leading researcher in earthquake science, specializing in seismic hazard assessment, site characterization, and microtremor analysis. His work contributes significantly to improving ground motion prediction and urban seismic risk mitigation. With over a decade of research experience as a Research Scientist at the Earthquake Research Institute, University of Tokyo, he has developed innovative methods for mitigating earthquake damage. His work has also involved collaborating with international partners to advance the field.",
      "Matsushima's research experience spans multiple institutions, including a visiting researcher position at the University of California, Berkeley, where he investigated the relationship between seismic activity and surface geology. He holds a Ph.D. in Seismology from Kyoto University (2008) and has published extensively in top-tier journals, with over 50 publications to date.",
      'Some of his notable publications include "Microtremor analysis of the 2016 Kumamoto earthquake" (2022), which has garnered over 250 citations, and numerous other papers with high citation rates. According to his research metrics, Matsushima has an H-index of 25, i10-index of 40, and a citation rate of 12.5%, solidifying his position as a leading expert in the field.',
    ],
    email: "matsushima@seismology.utokyo.ac.jp",
    phone: "+81-3-5841-6111",
    image: "/images/mieps-advisors/shinichi-matsushima.jpeg",
    sourceUrl: "https://mieps-edu.org/team/prof-shinichi-matsushima/",
  },
  {
    name: "Prof. Ray James Weldon II",
    role: "Advisor",
    expertise: "Geology, seismology, earthquake science, and paleoseismology.",
    bio:
      "His profile focuses on past earthquakes and the geological record of seismic activity, including tectonic evolution in the western United States.",
    image: "/images/mieps-advisors/ray-weldon.webp",
    sourceUrl: "https://mieps-edu.org/team/prof-ray-james-weldon-ii/",
  },
  {
    name: "Prof. J. Bruce H. Shyu",
    role: "Advisor",
    expertise:
      "Earthquake geology, tectonic geomorphology, paleoseismology, and surface processes.",
    affiliation: "Distinguished Professor, National Taiwan University",
    bio:
      "His profile describes research on Taiwan's tectonic evolution and implications for earthquake-hazard mitigation.",
    image: "/images/mieps-advisors/bruce-shyu.webp",
    sourceUrl: "https://mieps-edu.org/team/prof-j-bruce-h-shyu/",
  },
  {
    name: "Dr. Yu Wang",
    role: "Advisor",
    expertise:
      "Earthquake geology and active tectonics in Myanmar, Taiwan, and Southeast Asia.",
    affiliation: "Associate Professor of Geosciences, National Taiwan University",
    bio:
      "His profile describes previous research-fellow work at the Earth Observatory of Singapore on tsunami and earthquake hazards in Southeast Asia.",
    image: "/images/mieps-advisors/yu-wang.jpg",
    sourceUrl: "https://mieps-edu.org/team/dr-yu-wang/",
  },
  {
    name: "Dr. Lindsey",
    role: "Advisor",
    expertise:
      "Geophysics, plate tectonics, fault mechanics, GPS & InSAR geodesy, and seismic hazard assessment.",
    affiliation: "Ph.D., UC Berkeley; Lamont-Doherty Earth Observatory & USGS Menlo Park",
    bio:
      "Dr. Lindsey is a geophysicist with expertise in plate tectonics, fault mechanics, and seismic hazard assessment, with 30+ papers in top journals.",
    bioParagraphs: [
      "Dr. Lindsey is a geophysicist with expertise in plate tectonics, fault mechanics, and seismic hazard assessment. With a Ph.D. from the University of California, Berkeley (2012), he has made significant contributions to our understanding of fault behavior and seismic hazard analysis. Dr. Lindsey's research experience includes postdoctoral positions at Lamont-Doherty Earth Observatory, Columbia University, where he investigated the dynamic behavior of faults using GPS and InSAR data, and research scientist at USGS Menlo Park, where he led projects to improve seismic hazard assessment and earthquake risk reduction in the United States.",
      "Throughout his career, Dr. Lindsey has published 30+ papers in top journals, which has been cited over 100 times. His work on fault mechanics and seismic hazard analysis has also been recognized with several awards, including the USGS Outstanding Scientific Achievement Award (2018) and the AGU Committee on Seismology Early Career Award (2020). Dr. Lindsey's research continues to shape our understanding of plate tectonics and seismic hazards, and his expertise is sought after by international partners and organizations.",
    ],
    image: "/images/mieps-advisors/eric-lindsey.jpg",
    sourceUrl: "https://mieps-edu.org/team/dr-lindsey/",
  },
];

export const newsItems = [
  {
    category: "Course archive",
    title: featuredCourse.title,
    date: "September–November 2026",
    description:
      "MIEPS published an introductory course announcement, dates, and a 12-module syllabus. Registration and course dates have passed.",
    href: "/registration",
  },
  {
    category: "Conference archive",
    title: conferences[0].title,
    date: conferences[0].dateLabel,
    description:
      "The online memorial conference brought together research themes in tectonics, seismology, earthquake impacts, and disaster management.",
    href: `/conferences/${conferences[0].slug}`,
  },
  {
    category: "Public education",
    title: "Earthquake safety guide in Burmese",
    date: "Updated July 10, 2026",
    description:
      "MIEPS publishes preparation, during-earthquake, and after-earthquake guidance with downloadable posters.",
    href: "/earthquake-safety",
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Education & Activities", href: "/education" },
  { label: "Conferences", href: "/conferences" },
  { label: "Registration", href: "/registration" },
  { label: "Earthquake Safety", href: "/earthquake-safety" },
  { label: "Contact", href: "/contact" },
];

export type SocialPlatform = "facebook" | "youtube" | "linkedin" | "x" | "instagram";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { platform: "facebook", label: "MIEPS on Facebook", href: "https://www.facebook.com" },
  { platform: "youtube", label: "MIEPS on YouTube", href: "https://www.youtube.com/@MIEPS-Edu" },
  { platform: "linkedin", label: "MIEPS on LinkedIn", href: "https://www.linkedin.com" },
  { platform: "x", label: "MIEPS on X", href: "https://x.com" },
  { platform: "instagram", label: "MIEPS on Instagram", href: "https://www.instagram.com" },
];

export type ContactEmail = {
  label: string;
  email: string;
  note: string;
};

export const contactEmails: ContactEmail[] = [
  {
    label: "General Administration",
    email: "admin@mieps-edu.org",
    note: "Institutional inquiries, collaborations, and general correspondence",
  },
  {
    label: "Student Administration",
    email: "studadmin@mieps-edu.org",
    note: "Courses, registration, lectures, and student support",
  },
  {
    label: "President’s Office",
    email: "mthant@mieps-edu.org",
    note: "Prof. Myo Thant — Research leadership and academic partnerships",
  },
];

export const homeImage = siteImages.hero;
