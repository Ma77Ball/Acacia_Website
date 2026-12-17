// Shared content + presentational pieces for the site.
//
// Person-specific content lives in the config + data objects below.
import Link from "next/link";
import { Sprig } from "./Doodles";

/* ------------------------------------------------------------------ */
/*  Profile                                                            */
/* ------------------------------------------------------------------ */
export const PROFILE = {
  name: "Acacia Faucett",
  tagline: "Anthropology → Medicine",
  headline: "Anthropology student and aspiring physician assistant (PA).",
  location: "Fountain Valley, CA",
  // No email address is exposed on the public site - it lives only on the
  // résumé (given to applications/companies). The contact form POSTs to the
  // server route /api/contact, which holds the recipient server-side.
  resume: "/resume.pdf",
  blurb:
    "Studying people and cultures, and bringing that human-first lens to patient care.",
};

// Top-nav routes (multi-page).
export const NAV = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */
export const ABOUT: string[] = [
  "I'm an anthropology student at UC Irvine, drawn to medicine through a fascination with how people live, heal, and care for one another. Studying culture taught me to listen first, to notice the context around a person, and to treat every story as evidence.",
  "I'm working toward a career as a physician assistant (PA), building clinical and patient-facing experience along the way. I bring years of front-office and customer-service experience, public-health coursework, and a genuinely people-first approach to care. Alongside school I volunteer with science and humanitarian projects, including mapping high-risk areas for Doctors Without Borders, and I've traveled to more than 15 countries, which shaped how I connect with people across cultures.",
];

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */
export type School = {
  period: string;
  school: string;
  degree: string;
  detail: string;
  accent: string;
};

export const EDUCATION: School[] = [
  {
    period: "Dec 2027",
    school: "University of California, Irvine",
    degree: "B.A. in Anthropology (in progress)",
    detail:
      "GPA 3.60 · Health-focused coursework: Concepts in Public Health; Drugs, Health, and Society; Physical Anthropology; Psychology of Personality; Research Methods.",
    accent: "#7C8C6E",
  },
  {
    period: "Dec 2024",
    school: "Goldenwest Community College",
    degree: "A.A. Anthropology · A.A. Social & Behavioral Science",
    detail: "Both degrees earned with Honors.",
    accent: "#C08552",
  },
];

/* ------------------------------------------------------------------ */
/*  Experience (work)                                                  */
/* ------------------------------------------------------------------ */
export type Experience = {
  period: string;
  role: string;
  org: string;
  summary: string;
  tags: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    period: "2023",
    role: "Office Assistant / Leasing Agent",
    org: "Star Management",
    summary:
      "Delivered high-volume, face-to-face customer service, scheduling appointments and resolving concerns with patience, and processed applications end-to-end, handling confidential credit, background, and employment records with accuracy and discretion.",
    tags: ["Front office", "Scheduling", "Confidential records"],
  },
  {
    period: "2022 – 2023",
    role: "Sales Associate",
    org: "Cost Plus World Market",
    summary:
      "Provided consistent, friendly service at a busy register, processed transactions, and kept the floor clean, organized, and compliant with all safety policies.",
    tags: ["Customer service", "Safety & compliance"],
  },
  {
    period: "2020",
    role: "Office Assistant",
    org: "Star Management",
    summary:
      "Managed high-volume multi-line phones, logged and routed requests, and handled daily administrative tasks: scanning, filing, shredding, data entry, and scheduling.",
    tags: ["Reception", "Data entry", "Administration"],
  },
];

/* ------------------------------------------------------------------ */
/*  Community service / volunteering                                   */
/* ------------------------------------------------------------------ */
export const SERVICE: Experience[] = [
  {
    period: "2024 – Now",
    role: "Missing Maps Project",
    org: "for Médecins Sans Frontières",
    summary:
      "Mapped 1,500+ sq.km of high-risk areas to support humanitarian and medical relief by Doctors Without Borders.",
    tags: ["Humanitarian", "Public health"],
  },
  {
    period: "2024 – 2025",
    role: "California Academy of Sciences",
    org: "Herbarium digitization",
    summary:
      "Classified and digitized 24 herbarium specimens for scientific collections.",
    tags: ["Research", "Digitization"],
  },
  {
    period: "2024 – 2025",
    role: "Southern Photometric Local Universe Survey",
    org: "Citizen science",
    summary:
      "Contributed 32+ hours of image and anomaly classification for astronomical research.",
    tags: ["Citizen science", "Classification"],
  },
  {
    period: "2022 – Now",
    role: "iNaturalist",
    org: "Open biodiversity data",
    summary:
      "20,000+ plant identifications and 1,100+ observations supporting open biodiversity data.",
    tags: ["Fieldwork", "Data"],
  },
];

/* ------------------------------------------------------------------ */
/*  Travel - 15+ countries. Add real countries/photos later.          */
/* ------------------------------------------------------------------ */
export const TRAVEL = {
  count: "15+",
  blurb:
    "Traveling to more than 15 countries has shaped how I connect with people across cultures, a skill I bring to every patient and community I work with.",
  // PLACEHOLDER: replace with her real list once she sends it.
  countries: [
    "Add country",
    "Add country",
    "Add country",
    "Add country",
    "Add country",
    "Add country",
  ],
};

/* Blog posts now live as Markdown files in content/blog/ and are loaded by
   app/(site)/blog/posts.ts (gray-matter + marked). See content/blog/README.md. */

/* ------------------------------------------------------------------ */
/*  Home-page travel map (TravelMap.tsx)                               */
/*                                                                     */
/*  PLACES  = labelled pins, each [longitude, latitude].               */
/*  VISITED = country names to highlight; must match the world-atlas   */
/*            `properties.name` (e.g. "United States of America").     */
/*                                                                     */
/*  Acacia's real travels (from countries.md). PLACES = labelled pins  */
/*  at each country's capital/representative city; VISITED = filled     */
/*  countries, whose names MUST match the world-atlas `properties.name`.*/
/*  Singapore has no polygon in the 110m map, so it is a pin only.      */
/* ------------------------------------------------------------------ */
export const PLACES: { label: string; coords: [number, number] }[] = [
  { label: "Home: Fountain Valley, CA", coords: [-117.957, 33.709] },
  { label: "Mexico", coords: [-99.13, 19.43] },
  { label: "Belize", coords: [-88.19, 17.5] },
  { label: "Guatemala", coords: [-90.51, 14.63] },
  { label: "United Kingdom", coords: [-0.13, 51.51] },
  { label: "France", coords: [2.35, 48.86] },
  { label: "Spain", coords: [-3.7, 40.42] },
  { label: "Switzerland", coords: [7.44, 46.95] },
  { label: "Italy", coords: [12.49, 41.9] },
  { label: "Greece", coords: [23.73, 37.98] },
  { label: "Ukraine", coords: [30.52, 50.45] },
  { label: "Nepal", coords: [85.32, 27.71] },
  { label: "Myanmar", coords: [96.16, 16.87] },
  { label: "Thailand", coords: [100.5, 13.75] },
  { label: "Cambodia", coords: [104.92, 11.56] },
  { label: "Malaysia", coords: [101.69, 3.14] },
  { label: "Singapore", coords: [103.82, 1.35] },
];

export const VISITED: string[] = [
  "United States of America",
  "Mexico",
  "Belize",
  "Guatemala",
  "United Kingdom",
  "France",
  "Spain",
  "Switzerland",
  "Italy",
  "Greece",
  "Ukraine",
  "Nepal",
  "Myanmar",
  "Thailand",
  "Cambodia",
  "Malaysia",
];

/* ------------------------------------------------------------------ */
/*  Skills / involvement                                               */
/* ------------------------------------------------------------------ */
export const INVOLVEMENT = [
  {
    group: "Clinical-adjacent",
    items: ["Patient-facing service", "Appointment scheduling", "Intake & screening", "Front-desk reception"],
  },
  {
    group: "Administrative",
    items: ["Records management", "Data entry & QC", "Multi-line phones", "Scanning / filing"],
  },
  {
    group: "Interpersonal",
    items: ["Cross-cultural communication", "Conflict resolution", "Public education & outreach"],
  },
];

// Short blurbs for the Home page's "explore" cards.
export const EXPLORE = [
  { href: "/experience", title: "Experience", blurb: "Work history in front-office, customer service, and administration, plus the skills I bring to patient care." },
  { href: "/experience#service", title: "Community Service", blurb: "Humanitarian and science volunteering, from mapping for Doctors Without Borders to biodiversity fieldwork." },
  { href: "/blog", title: "Blog", blurb: "Stories from the road and reflections on culture, care, and curiosity." },
];

/* ================================================================== */
/*  Presentational components                                          */
/* ================================================================== */

/** Section with a small uppercase kicker heading. */
export function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section">
      <h2 className="kicker">{title}</h2>
      {children}
    </section>
  );
}

/** Hero header for an inner page (eyebrow + big serif title). */
export function PageHero({
  title,
  sub,
  eyebrow,
}: {
  title: string;
  sub?: string;
  eyebrow?: string;
}) {
  return (
    <header className="page-hero">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-title">{title}</h1>
      {sub && <p className="page-sub">{sub}</p>}
    </header>
  );
}

/** Uppercase label link with an orange underline (the documentary CTA style). */
export function LabelLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <a className="label-link" href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className="label-link" href={href}>
      {children}
    </Link>
  );
}

/** Tilted "scrapbook" card linking to another page (Home explore collage). */
export function ScrapCard({
  href,
  index,
  title,
  blurb,
}: {
  href: string;
  index: number;
  title: string;
  blurb: string;
}) {
  return (
    <Link className="scrapcard" href={href}>
      <span className="scrapcard-index">{String(index).padStart(2, "0")}</span>
      <h3 className="scrapcard-title">{title}</h3>
      <p className="scrapcard-blurb">{blurb}</p>
      <span className="scrapcard-go">Explore →</span>
    </Link>
  );
}

/** Small botanical leaf mark used beside headings. */
export function Leaf() {
  return (
    <svg className="leaf" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 2C7 4 3 8 3 14c0 4 3 8 9 8 0-6 2-9 6-12-4 1-7 3-9 7 0-5 1-9 3-15Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Experience / timeline card (also used for community service). */
export function ExperienceCard({ item }: { item: Experience }) {
  return (
    <article className="exp">
      <span className="exp-period">{item.period}</span>
      <div className="exp-body">
        <h3 className="exp-role">
          {item.role} <span className="exp-org">· {item.org}</span>
        </h3>
        <p className="exp-summary">{item.summary}</p>
        <div className="tags">
          {item.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ResumeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </svg>
  );
}

/** Reusable dark contact CTA band (bottom of inner pages). */
export function ContactCta() {
  return (
    <section className="band band--dark band--center">
      <Sprig className="band-sprig" />
      <div className="band-inner band-inner--over">
        <h2 className="band-title">Let&rsquo;s talk.</h2>
        <p className="band-sub">
          Open to clinical and patient-care roles, collaborations, or a simple
          hello.
        </p>
        <Link href="/contact" className="btn-primary">
          Contact me
        </Link>
      </div>
    </section>
  );
}

/** Contact row: CV + contact page (no email address is exposed). */
export function Socials() {
  return (
    <ul className="socials">
      <li>
        <a href={PROFILE.resume} target="_blank" rel="noreferrer" aria-label="Résumé (PDF)">
          <ResumeIcon />
        </a>
      </li>
      <li>
        <Link href="/contact" aria-label="Contact">
          <MailIcon />
        </Link>
      </li>
    </ul>
  );
}
