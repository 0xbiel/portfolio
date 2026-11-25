export type PillTone = "purple" | "green" | "ink";

export interface ProjectTag {
  label: string;
  tone?: PillTone;
}

export interface ProjectLink {
  label: string;
  href: string;
  muted?: boolean;
}

export interface FeaturedProject {
  id: string;
  title: string;
  kicker: string;
  story: string;
  detail?: string;
  image?: string;
  imageAlt?: string;
  links: ProjectLink[];
  tags: ProjectTag[];
}

export interface ArchiveProject {
  title: string;
  year: string;
  summary: string;
  href: string;
  linkLabel: string;
  tools: string[];
}

export interface ParticipationItem {
  title: string;
  org: string;
  period: string;
  summary: string;
}

export interface CredentialItem {
  title: string;
  issuer: "OpenAI" | "Anthropic";
  issued: string;
  expires?: string;
  credentialId: string;
}

export const profile = {
  name: "Biel Oliver",
  handle: "0xbiel",
  location: "Mallorca, Spain",
  heroSubtitleTop: "COMPUTER ENGINEERING & BUSINESS",
  heroSubtitleBottom: "UNIVERSITAT POLITÈCNICA DE VALÈNCIA",
  heroNote:
    "I build macOS software and AI tools around things I'm curious about.",
  intro:
    "I'm Biel, a Computer Engineering and Business Administration student at UPV. I build software around problems I want to solve myself. Lately that means getting racing wheel force feedback running on Mac, digging into low-level graphics and macOS ports, and learning how AI systems work beyond the API.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bieloliver/", value: "in/bieloliver" },
    { label: "GitHub", href: "https://github.com/0xbiel", value: "@0xbiel" },
    { label: "X", href: "https://x.com/0xbiel", value: "@0xbiel" },
    { label: "Dune", href: "https://dune.com/0xbiel", value: "dune.com/0xbiel" },
  ],
};

export const leadProject: FeaturedProject = {
  id: "kerbform",
  title: "Kerbform",
  kicker: "01 · MACOS SYSTEMS & HARDWARE",
  story:
    "My racing games ran on my Mac, but the wheel had no force feedback. I built Kerbform to get the game's steering forces back to the wheel, and worked with a community tester to debug and fix Logitech G29 support in Assetto Corsa.",
  detail:
    "It pairs a macOS menu bar app with a C DirectInput 8 bridge that sends 500 Hz motor effects and telemetry haptics over USB HID in CrossOver and Wine. You can install or undo the bridge in one click, and Swift and C tests cover the pipeline.",
  image: "/images/kerbform-app.png",
  imageAlt: "Kerbform macOS app showing Logitech G923 wheel steering angle, force feedback, and TrueForce controls",
  links: [
    { label: "Kerbform", href: "https://kerbform.biel.codes" },
    { label: "GitHub", href: "https://github.com/0xbiel/crossover-ffb" },
  ],
  tags: [
    { label: "SWIFT", tone: "purple" },
    { label: "C", tone: "green" },
    { label: "DIRECTINPUT 8", tone: "ink" },
    { label: "USB HID", tone: "purple" },
    { label: "MACOS", tone: "ink" },
  ],
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "palladium",
    title: "Palladium",
    kicker: "02 · AI SYSTEMS & NATIVE MACOS",
    story:
      "I built this native macOS Markdown notebook to see how AI works beyond single-turn chat. It supports multi-file transactional edits, conflict detection, recoverable checkpoints, and an on-device embedding graph.",
    detail:
      "It includes local dictation through whisper.cpp with Metal acceleration, LaTeX compilation, and automated universal macOS builds.",
    image: "/images/palladium.png",
    imageAlt: "Palladium macOS notebook showing Markdown editing and assistant chat",
    links: [
      { label: "GitHub", href: "https://github.com/0xbiel/notes" },
      { label: "Releases", href: "https://github.com/0xbiel/notes/releases" },
    ],
    tags: [
      { label: "SWIFT", tone: "purple" },
      { label: "APPKIT", tone: "ink" },
      { label: "WHISPER.CPP", tone: "green" },
      { label: "LOCAL AI", tone: "purple" },
    ],
  },
  {
    id: "upv-grade-stats",
    title: "UPV Grade Stats",
    kicker: "03 · WEB TOOLING",
    story:
      "Classmates use this web app to compare their grades with the class, and teachers use it to inspect grade distributions. Shared links encrypt data in the browser with AES-GCM.",
    links: [
      { label: "Live app", href: "https://grades.biel.works" },
      { label: "GitHub", href: "https://github.com/0xbiel/upv-grade-stats" },
    ],
    tags: [
      { label: "TYPESCRIPT", tone: "purple" },
      { label: "NEXT.JS", tone: "ink" },
      { label: "SUPABASE", tone: "green" },
      { label: "AES-GCM", tone: "ink" },
    ],
  },
  {
    id: "goat-analytics",
    title: "Goat Analytics",
    kicker: "04 · DATA & ON-CHAIN ANALYTICS",
    story:
      "I built SQL Dune dashboards for the Goat core team to track TVL, protocol revenue, and vault performance across chains. Goat has since shut down, so the dashboard stays up as an archive.",
    image: "/images/goat-dune.png",
    imageAlt: "Goat Analytics Dune dashboard",
    links: [
      {
        label: "Dune dashboard",
        href: "https://dune.com/0xbiel/goat",
        muted: true,
      },
    ],
    tags: [
      { label: "SQL", tone: "green" },
      { label: "DUNE", tone: "purple" },
      { label: "DATA", tone: "ink" },
    ],
  },
];

export const upcomingWork = [
  {
    title: "Low-level graphics and macOS ports",
    status: "Coming soon",
    summary:
      "I'm porting PS4 graphics and runtime layers to macOS to get a seventh-entry console racing sim running on Apple Silicon. It is not public yet.",
    area: ["PS4", "Graphics", "macOS"],
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    title: "ConvexFix",
    year: "2025",
    summary:
      "I investigated a live issue after people I knew couldn't withdraw their LP tokens. I reproduced the missing reward-token edge case in Solidity to see what caused the lock.",
    href: "https://github.com/0xbiel/ConvexFix",
    linkLabel: "GitHub",
    tools: ["Solidity", "EVM"],
  },
  {
    title: "Goat Sim",
    year: "2025",
    summary:
      "An open-source web simulator that models asset growth and compounding inside Goat vaults with monthly deposits. Goat has since shut down, though the code stays public.",
    href: "https://github.com/0xbiel/goat-simulator",
    linkLabel: "GitHub",
    tools: ["Next.js", "React"],
  },
  {
    title: "UPV Bot",
    year: "2024",
    summary:
      "A Python CLI that automates gym and facility reservations on the UPV intranet.",
    href: "https://github.com/0xbiel/upv-bot",
    linkLabel: "GitHub",
    tools: ["Python", "CLI"],
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Swift",
      "SQL",
      "Rust",
      "C",
      "Java",
      "C#",
      "Solidity",
    ],
  },
  {
    label: "Frameworks and tools",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "SwiftUI",
      "AppKit",
      "PostgreSQL",
      "Supabase",
      "Redis",
      "Firebase",
      "Flutter",
      "Docker",
      "Git",
      "Foundry",
      "Hardhat",
      "Viem",
      "Cisco IOS",
    ],
  },
];

export const education = [
  {
    institution: "Universitat Politècnica de València",
    location: "Spain",
    program: "Double Degree in Computer Engineering and Business Administration",
    period: "Expected Jul 2029",
    highlights: [
      "First-year academic excellence award in the joint-degree category.",
    ],
  },
];

export const participations: ParticipationItem[] = [
  {
    title: "OpenAI DevDay",
    org: "San Francisco",
    period: "2026",
    summary: "I attended OpenAI DevDay in San Francisco.",
  },
  {
    title: "UPV Investment League: Premier League",
    org: "Universitat Politècnica de València and HollyMont",
    period: "Mar 2026 to Apr 2026",
    summary:
      "I managed a virtual portfolio for four weeks in an online investment competition and finished third in the Premier League on risk-adjusted returns.",
  },
  {
    title: "Blended Intensive Programme in Lahti",
    org: "LAB University of Applied Sciences, Finland",
    period: "Jan 2026",
    summary:
      "I joined an international Erasmus team in Lahti to apply AI to circular economy and sustainability problems.",
  },
  {
    title: "Innovation Banking Hack Fest 2025",
    org: "Sabadell Digital",
    period: "Oct 2025",
    summary:
      "I built a digital banking prototype with workflow automation and AI features during a Sabadell Digital hackathon.",
  },
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "Catalan", level: "Native" },
  { name: "English", level: "Fluent" },
];

export const credentials: CredentialItem[] = [
  {
    title: "Get Started with Codex",
    issuer: "OpenAI",
    issued: "Nov 2026",
    expires: "May 2027",
    credentialId: "199186975",
  },
  {
    title: "Scale Codex Across Teams and Systems",
    issuer: "OpenAI",
    issued: "Nov 2026",
    expires: "May 2027",
    credentialId: "199110116",
  },
  {
    title: "Claude Academy: Building with the Claude API",
    issuer: "Anthropic",
    issued: "Sep 2026",
    credentialId: "6b8ac53195c9942570853d29cbf5fca1",
  },
  {
    title: "Claude Academy: Claude Code 101",
    issuer: "Anthropic",
    issued: "Sep 2026",
    credentialId: "330918bbaf22ef944d254867e17c67b0",
  },
];
