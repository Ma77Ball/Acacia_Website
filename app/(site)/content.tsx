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
  headline: "Anthropology student and aspiring medical assistant.",
  location: "Fountain Valley, CA",
  // Her email is intentionally NOT shown anywhere on the public site - it is
  // only on the résumé (given to applications/companies). The contact form
  // forwards messages to the address below (a stand-in inbox for now).
  formTo: "matthewball820@gmail.com",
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
  "I'm working toward a role as a medical assistant, bringing years of front-office and customer-service experience, public-health coursework, and a genuinely people-first approach to care. Alongside school I volunteer with science and humanitarian projects, including mapping high-risk areas for Doctors Without Borders, and I've traveled to more than 15 countries, which shaped how I connect with people across cultures.",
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
      "18,500+ plant identifications and 1,100+ observations supporting open biodiversity data.",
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

/* ------------------------------------------------------------------ */
/*  Blog posts. Newest first.                                         */
/*  STAND-IN content - the per-location posts (Japan/Italy/Mexico) are */
/*  made up for now; replace title/place/date/body with her real       */
/*  stories (and add photos later). Each `slug` becomes /blog/<slug>.  */
/* ------------------------------------------------------------------ */
export type BlogPost = {
  slug: string;
  title: string;
  place: string;
  date: string;
  excerpt: string;
  body: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "japan-art-of-attention",
    title: "Japan, and the art of attention",
    place: "Japan",
    date: "2025",
    excerpt:
      "Japan taught me how much care can live in the smallest gestures: the bow, the wrapped package, the cup set down just so.",
    body: [
      "What struck me first in Japan was the attention. Not to me, exactly, but to everything: the way a shopkeeper wrapped a small purchase as if it mattered, the quiet precision of a train arriving to the second, the care taken over a bowl of noodles at a counter barely wide enough to stand at.",
      "There is a word I kept coming back to, omotenashi, a kind of wholehearted hospitality that anticipates what you need before you ask. It is less about grand gestures than about noticing, and it quietly changed how I think about service and care.",
      "I spent a lot of time simply watching how people moved through shared spaces with so much consideration for one another. In a crowded city, that consideration is its own kind of kindness.",
      "I came home thinking about how much of good care is just attention paid well: noticing the small things, doing them properly, and treating an ordinary moment as if it deserves your full presence.",
    ],
  },
  {
    slug: "italy-the-long-table",
    title: "Italy, and the long table",
    place: "Italy",
    date: "2025",
    excerpt:
      "In Italy I learned that a meal is never just a meal. It is the afternoon, the family, the argument, the reconciliation, all of it.",
    body: [
      "In Italy, no one seemed to be in a hurry to leave the table. Lunch stretched into the afternoon, plates kept arriving, and the conversation wandered from food to family to politics and back again. I loved how unapologetically slow it was.",
      "I was often the outsider at those tables, piecing together meaning from tone and gesture more than words. And yet I rarely felt outside. The food was the shared language, and being fed was being welcomed.",
      "What stayed with me was how central people were to everything. Relationships were not squeezed in around work; they were the point, and everything else arranged itself around them.",
      "It is a good reminder for the kind of work I want to do. People remember how they were treated, and how present you were, far longer than they remember anything efficient.",
    ],
  },
  {
    slug: "mexico-city-up-close",
    title: "Mexico City, up close",
    place: "Mexico",
    date: "2024",
    excerpt:
      "Mexico City is enormous and intimate at once. Its warmth lives in the details: a greeting, a shared bench, a vendor who remembers your order.",
    body: [
      "Mexico City surprised me. For all its size, it felt intimate, built out of countless small kindnesses: a greeting from a stranger, a vendor who remembered my order, families sharing a bench in the park on a Sunday.",
      "I spent mornings in the markets, where the colors and smells and noise were overwhelming in the best way, and evenings watching neighborhoods come alive. Everywhere, there was a sense that life happened in public, together.",
      "I thought a lot about how a place holds its history, how the old and the new sit side by side, and how people carry tradition lightly and proudly at the same time. It is the kind of thing anthropology trains you to notice and travel lets you feel.",
      "Mostly I remember the warmth. People went out of their way for me more than once, and I left wanting to be that generous with strangers myself.",
    ],
  },
  {
    slug: "why-i-travel",
    title: "Why I travel",
    place: "On the road",
    date: "2025",
    excerpt:
      "Every trip starts with the same question: how do people here live, and what can they teach me? Curiosity is the thread that ties my travels to the rest of my life.",
    body: [
      "Every trip I take starts with the same question: how do people here live, and what can they teach me? Travel, for me, has never really been about the sights. The famous views are wonderful, but they fade quickly. What stays with me are the people, the small daily rituals, and the quiet ways a place shapes everyone who calls it home.",
      "I think I travel for the same reason I was drawn to anthropology. Both ask you to set your own assumptions aside long enough to see how someone else makes sense of the world. You learn that there is rarely one right way to live, eat, grieve, or heal, and that the differences are usually where the most interesting conversations begin.",
      "Some of my favorite moments have been the unplanned ones: a shopkeeper who insisted on walking me to the place I was looking for, a family who waved me over to share what they were cooking, a long bus ride spent trading half-sentences and a lot of gestures with the person next to me. None of it made the itinerary, and all of it is the reason I keep going.",
      "That curiosity is the same one that pulls me toward medicine. Sitting with someone whose language I barely speak, trying to understand what actually matters to them, turns out to be good practice for the kind of patient, attentive listening that care depends on. You cannot help people you have not taken the time to understand.",
      "This journal is where I will share those stories, one trip at a time. The entries here are a starting point, and I will keep adding the places and people who have shaped how I see the world.",
    ],
  },
  {
    slug: "markets-and-mealtimes",
    title: "Markets and mealtimes",
    place: "Somewhere new",
    date: "2024",
    excerpt:
      "If you want to understand a place, go to its market in the morning and its table at night. That is where a culture tells you who it is.",
    body: [
      "If you want to understand a place, go to its market in the morning and its table at night. The market is where a community decides what it values, and the table is where it decides who belongs. Both say more about a culture than any monument ever could.",
      "I love a morning market before the day gets loud. The produce tells you what the season is and what the land can give. The prices, the haggling, the easy familiarity between vendors and regulars: it is a whole social world, and you can feel the rhythm of a place just by standing in it for a while.",
      "Mealtimes are where that world opens up to you. I have been handed food by people who had every reason to keep walking, and I have learned that accepting an invitation is its own kind of respect. A shared meal is a small act of trust, offered and returned, and it has led to more real conversations than any plan I could have made.",
      "Food also has a way of carrying memory and meaning. A dish can hold a family's history, a region's hardship, a holiday, a grandmother. Asking about it, and really listening to the answer, is one of the warmest ways I know to be let in.",
      "I want to bring that same openness into patient care. People arrive with their own traditions and their own ways of understanding health, and meeting them there, with curiosity instead of judgment, is the whole point. More markets and meals to come as I fill this page in.",
    ],
  },
  {
    slug: "the-art-of-listening",
    title: "The art of listening",
    place: "Everywhere",
    date: "2024",
    excerpt:
      "When you cannot rely on words, you learn to listen with everything else. It is a skill I carry home with me.",
    body: [
      "When you travel somewhere you do not share a language, you learn to listen with everything else: tone, gesture, expression, the pause before an answer. You slow down. You stop rushing to the next word and start paying attention to the whole person in front of you.",
      "It is humbling, at first, to be the one who does not understand. But that humility is useful. It strips away the assumption that you already know what someone means, and it forces a kind of patience that is easy to lose in a hurry at home.",
      "I remember more than one moment of understanding something important without a single shared word: a worried look, a hand on a shoulder, a nod that said we are alright. Communication, it turns out, is much bigger than language, and most of it is in the listening.",
      "That is the part of travel I most want to carry into a clinic. People tell you what they need in all sorts of ways, and not all of them are spoken. A good caregiver notices the quiet signals, the things left unsaid, the fear underneath the question.",
      "So I think of listening as a skill worth practicing on purpose, at home and abroad. There is more to come here, with the specific places and people who taught me how.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Home-page travel map (TravelMap.tsx)                               */
/*                                                                     */
/*  PLACES  = labelled pins, each [longitude, latitude].               */
/*  VISITED = country names to highlight; must match the world-atlas   */
/*            `properties.name` (e.g. "United States of America").     */
/*                                                                     */
/*  PLACEHOLDER DATA - only "Home" is real. Swap the rest for Acacia's */
/*  actual stops (add as many as you like; labels auto-place).         */
/* ------------------------------------------------------------------ */
export const PLACES: { label: string; coords: [number, number] }[] = [
  { label: "Home: Fountain Valley, CA", coords: [-117.957, 33.709] },
  { label: "Mexico", coords: [-99.13, 19.43] },
  { label: "Italy", coords: [12.49, 41.9] },
  { label: "Japan", coords: [139.69, 35.68] },
];

export const VISITED: string[] = [
  "United States of America",
  "Mexico",
  "Italy",
  "Japan",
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
          Open to medical-assistant roles, collaborations, or a simple hello.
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
