/**
 * Single source of truth for every project shown on the site.
 * To add a project: append an object to `projects`. To add a real link: fill `links[].href`
 * (leave it null to show a "not yet available" placeholder). Never invent URLs or claims.
 */
export const categories = [
  "Education",
  "Productivity",
  "Communication",
  "AI & Infrastructure",
  "Hardware & Experiments",
] as const;
export type Category = (typeof categories)[number];

export type ProjectStatus = "In development" | "Experimental" | "Concept" | "Exploring";

export interface ProjectLink {
  label: string;
  /** null = not published yet; rendered as a placeholder */
  href: string | null;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  category: Category;
  status: ProjectStatus;
  /** Extra status wording shown next to the badge, e.g. "Infrastructure" */
  statusNote?: string;
  featured: boolean;
  overview: string;
  problem: string;
  solution: string;
  capabilities: string[];
  stack: string[];
  /** Honest caveats displayed on the detail page */
  notes?: string[];
  links: ProjectLink[];
}

const defaultLinks: ProjectLink[] = [
  { label: "Live project", href: null },
  { label: "Source code", href: null },
  { label: "Documentation", href: null },
];

export const projects: Project[] = [
  {
    slug: "resolutions",
    name: "Resolutions",
    tagline: "A goals and resolutions companion built around daily check-ins.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Notebook and laptop on a bright desk, representing planning and personal goals",
    category: "Productivity",
    status: "In development",
    featured: true,
    overview:
      "Resolutions is an Android app for setting personal goals and following through on them with small, regular check-ins.",
    problem:
      "Goals are easy to set and easy to forget. Without a lightweight routine for reflecting on progress, resolutions tend to fade within weeks.",
    solution:
      "The app pairs daily check-ins with progress tracking, streaks and weekly reviews, so keeping a goal becomes a short daily habit rather than an occasional effort.",
    capabilities: [
      "Daily check-ins",
      "Progress tracking",
      "Streaks",
      "Reminders",
      "Weekly reviews",
      "Backup and restore",
    ],
    stack: ["Android", "Kotlin"],
    notes: ["Features listed are planned or in progress and may change before any release."],
    links: defaultLinks,
  },
  {
    slug: "examflow",
    name: "ExamFlow",
    tagline: "Examination and education management for multiple schools.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Bright classroom with desks and a teaching board",
    category: "Education",
    status: "In development",
    featured: true,
    overview:
      "ExamFlow is a multi-school platform for managing examinations and related education workflows, with dashboards tailored to each role.",
    problem:
      "Schools often run examinations with fragmented tools, making it hard to coordinate across roles and keep scoring consistent and trustworthy.",
    solution:
      "ExamFlow brings exam workflows into one platform with role-based dashboards, and treats backend scoring and security as core design priorities.",
    capabilities: [
      "Multi-school support",
      "Role-based dashboards",
      "Examination management",
      "Backend-driven scoring (priority)",
      "Security-focused design (priority)",
    ],
    stack: ["Flutter", "Dart", "Firebase"],
    notes: ["The architecture described is planned or current and may evolve."],
    links: defaultLinks,
  },
  {
    slug: "6pin",
    name: "6PIN",
    tagline: "An Android messaging app focused on private communication.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "People collaborating with mobile devices and a laptop",
    category: "Communication",
    status: "In development",
    featured: true,
    overview:
      "6PIN is an Android messaging app being designed around private, focused communication.",
    problem:
      "Many messaging apps are built around engagement rather than privacy, leaving people with few simple options centred on private conversation.",
    solution:
      "6PIN explores a messaging experience built with privacy as a guiding goal, using a modern native Android interface.",
    capabilities: ["Native Android messaging", "Privacy-focused design goals", "Modern Compose interface"],
    stack: ["Kotlin", "Jetpack Compose"],
    notes: [
      "End-to-end encryption is not yet implemented. Messages should not be considered end-to-end encrypted.",
    ],
    links: defaultLinks,
  },
  {
    slug: "hermes-ai",
    name: "Hermes AI",
    tagline: "Personal AI-agent and automation infrastructure.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Abstract digital artificial intelligence visualization",
    category: "AI & Infrastructure",
    status: "Experimental",
    statusNote: "Infrastructure",
    featured: true,
    overview:
      "Hermes AI is an experimental infrastructure project for running personal AI agents and automations.",
    problem:
      "Using AI models day to day often means juggling separate tools and providers with no single place to route requests or automate tasks.",
    solution:
      "Hermes explores a self-managed layer that routes requests between models and connects agents to everyday channels such as Telegram.",
    capabilities: ["Model routing", "Telegram integration", "Agent and automation workflows"],
    stack: ["Python", "Node.js", "Linux"],
    notes: ["This is an experimental, personal infrastructure project."],
    links: defaultLinks,
  },
  {
    slug: "sabiscore",
    name: "SabiScore",
    tagline: "An educational assessment and scoring app concept.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Student desk with books and study materials",
    category: "Education",
    status: "Concept",
    statusNote: "Early project",
    featured: false,
    overview: "SabiScore is an early-stage concept for an app that supports educational assessment and scoring.",
    problem: "Assessing and scoring learners can be slow and inconsistent without simple, purpose-built tools.",
    solution:
      "SabiScore explores a mobile-first approach to assessment and scoring. Scope and features are still being defined.",
    capabilities: ["Assessment workflows (concept)", "Scoring (concept)", "Cross-platform mobile app"],
    stack: ["React Native", "Expo"],
    notes: ["This project is at the concept stage; details are subject to change."],
    links: defaultLinks,
  },
  {
    slug: "hardware-experiments",
    name: "Hardware & Experiments",
    tagline: "Practical electronics, networking and DIY technology experiments.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Close-up of an electronic circuit board",
    category: "Hardware & Experiments",
    status: "Exploring",
    featured: false,
    overview:
      "A running collection of hands-on experiments in electronics, networking and do-it-yourself technology.",
    problem: "Some ideas are best understood by building and testing them with real hardware.",
    solution:
      "This collection is a space for practical experiments. Individual write-ups will be added here as experiments are documented.",
    capabilities: ["Electronics", "Networking", "DIY technology"],
    stack: ["Varies by experiment"],
    notes: ["No specific completed devices are listed yet. [Placeholder: add documented experiments here.]"],
    links: [{ label: "Experiment log", href: null }],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function filterProjects(list: Project[], query: string, category?: string): Project[] {
  const q = query.trim().toLowerCase();
  return list.filter((p) => {
    if (category && p.category !== category) return false;
    if (!q) return true;
    return [p.name, p.tagline, p.overview, p.category, p.status, ...p.stack, ...p.capabilities]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}