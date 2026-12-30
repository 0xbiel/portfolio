export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  kicker: string;
  accent: string;
  story: string;
  detail?: string;
  /** Checkable numbers, kept rounded down so they stay true */
  proof?: string[];
  links: ProjectLink[];
  tools: string[];
}

export interface ArchiveProject {
  title: string;
  year?: string;
  summary: string;
  links: ProjectLink[];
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

export interface Photo {
  /** Path under public/, such as "/images/me.jpg" */
  src: string;
  alt: string;
  caption?: string;
}

export const profile = {
  name: "Biel Oliver",
  handle: "0xbiel",
  email: "biel@biel.codes",
  location: "Mallorca, Spain",
  heroSubtitleTop: "COMPUTER ENGINEERING & BUSINESS · 2029",
  heroSubtitleBottom: "UNIVERSITAT POLITÈCNICA DE VALÈNCIA",
  intro:
    "I’m Biel Oliver. I build software around things I’m curious about, like running PS4 games on a Mac.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bieloliver/", value: "in/bieloliver" },
    { label: "GitHub", href: "https://github.com/0xbiel", value: "@0xbiel" },
    { label: "X", href: "https://x.com/0xbiel", value: "@0xbiel" },
    { label: "Dune", href: "https://dune.com/0xbiel", value: "dune.com/0xbiel" },
  ],
};

export const about = {
  statement:
    "A lot of my projects start with something I want to do on my Mac that doesn’t quite work yet.",
  paragraph:
    "So I take it apart, work out what’s missing, and build that piece. It has led me into graphics, networking, USB hardware and the occasional smart contract. A small part of it ends up on GitHub.",
  from: "Mallorca",
  studyingAt: "UPV, Alcoi campus",
  graduating: "July 2029",
  portrait: {
    src: "/images/about-portrait.jpg",
    alt: "Biel smiling in front of a glacier and snowy peaks",
  } as Photo,
};

export const leadProject = {
  id: "armgt",
  accent: "#ed4247",
  title: "armGT",
  kicker: "GRAPHICS & EMULATION",
  story:
    "I wanted to race in Gran Turismo 7 on my Mac. Running a PS4 emulator through Wine and Rosetta worked, but it was painfully slow. So I got rid of both.",
  detail:
    "armGT translates the game’s code to ARM64 ahead of time and draws it with Metal, building on shadGT, Rellume and LLVM. I work out the causes, choose the approach and test each fix, with LLMs helping write the code.",
  proof: ["About 38–48 FPS at 1080p in this demo, on an M3 Pro", "50+ GitHub stars"],
  video: "/armgt.mp4",
  preview: "/armgt-preview.mp4",
  poster: "/images/armgt.jpg",
  links: [
    { label: "How I built it", href: "/armgt" },
    { label: "GitHub", href: "https://github.com/0xbiel/armGT" },
    { label: "Releases", href: "https://github.com/0xbiel/armGT/releases" },
  ],
  tools: ["ARM64", "METAL", "SPIRV-CROSS"],
} satisfies FeaturedProject & { video: string; preview: string; poster: string };

export const featuredProjects: (FeaturedProject & { image: string; imageAlt: string; imageNote?: string })[] = [
  {
    id: "kerbform",
    accent: "#a564e3",
    title: "Kerbform",
    kicker: "MACOS SYSTEMS & HARDWARE",
    story:
      "My racing games ran on my Mac, but the wheel felt lifeless. I built a DirectInput bridge that sends steering forces to a Logitech G923 over USB at 500 Hz in CrossOver and Wine.",
    detail:
      "A Windows DLL in C shows the game a virtual wheel and shares its forces with a Swift app, which drives the real motor.",
    proof: ["Tested in Assetto Corsa Competizione and EVO"],
    image: "/images/kerbform-app.png",
    imageAlt: "Kerbform steering angle and force feedback controls for a Logitech G923",
    links: [
      { label: "Website", href: "https://kerbform.biel.codes" },
      { label: "GitHub (crossover-ffb)", href: "https://github.com/0xbiel/crossover-ffb" },
    ],
    tools: ["SWIFT", "C", "DIRECTINPUT 8", "USB HID"],
  },
  {
    id: "routeswitch",
    accent: "#377dff",
    title: "RouteSwitch",
    kicker: "MACOS NETWORKING",
    story:
      "I built a menu bar app to send just the apps I choose through NordVPN. Their helper processes follow the same route, while everything else stays on my regular connection.",
    detail:
      "It matches processes to app bundles, so helpers follow their app and anything unidentified connects directly.",
    proof: ["Test suite covers 120 VPN configurations"],
    imageNote: "Simulated connection",
    image: "/images/routeswitch-overview.png",
    imageAlt: "RouteSwitch dashboard showing a simulated New York connection, with two selected apps on the VPN and other apps connecting directly",
    links: [{ label: "GitHub", href: "https://github.com/0xbiel/routeswitch" }],
    tools: ["SWIFTUI", "OPENVPN", "MIHOMO"],
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    title: "ConvexFix",
    year: "2024",
    summary:
      "People I knew couldn’t withdraw from a live Arbitrum pool. I reproduced the bug that blocked deposits, withdrawals and claims, proposed a fix, and added tests for all three.",
    links: [{ label: "GitHub", href: "https://github.com/0xbiel/ConvexFix" }],
    tools: ["Solidity", "EVM"],
  },
  {
    title: "Palladium",
    year: "2026",
    summary: "A native macOS Markdown notebook with local dictation, AI edits you can undo, and an on-device map of related notes.",
    links: [
      { label: "GitHub", href: "https://github.com/0xbiel/notes" },
      { label: "Releases", href: "https://github.com/0xbiel/notes/releases" },
    ],
    tools: ["Swift", "AppKit"],
  },
  {
    title: "Grade Stats",
    year: "2025",
    summary: "Paste a class’s UPV grades and see the average, pass rate and distribution, then share them with an encrypted link.",
    links: [
      { label: "Website", href: "https://grades.biel.codes" },
      { label: "GitHub", href: "https://github.com/0xbiel/grade-stats" },
    ],
    tools: ["Next.js", "Supabase"],
  },
  {
    title: "Goat Analytics",
    summary: "Archived dashboards tracking deposits, revenue, and vault performance for Goat.",
    links: [{ label: "Dune dashboard", href: "https://dune.com/0xbiel/goat" }],
    tools: ["SQL", "Dune"],
  },
  {
    title: "Goat Sim",
    year: "2025",
    summary:
      "An open-source web simulator that models asset growth and compounding inside Goat vaults with monthly deposits. Goat has since shut down, though the code stays public.",
    links: [{ label: "GitHub", href: "https://github.com/0xbiel/goat-simulator" }],
    tools: ["Next.js", "React"],
  },
  {
    title: "UPV Bot",
    year: "2024",
    summary:
      "A Python CLI that automates gym and facility reservations on the UPV intranet.",
    links: [{ label: "GitHub", href: "https://github.com/0xbiel/upv-bot" }],
    tools: ["Python", "CLI"],
  },
];

export const education = [
  {
    institution: "Universitat Politècnica de València",
    location: "Alcoi campus",
    program: "Double Degree in Computer Engineering and Business Administration",
    period: "Expected\u00a0Jul\u00a02029",
    highlights: [
      "First-year academic excellence award and six course distinctions.",
    ],
  },
];

export const experience = {
  title: "Software Development Contributor",
  org: "Goat.fi",
  period: "Mar 2025 to Dec 2025",
  tools: ["SQL", "Dune", "React", "Vite"],
  summary:
    "I built tools the lead developer used to check contract permissions and review rebalances, made the protocol’s Dune dashboards, and implemented its landing page.",
};

export const participations: ParticipationItem[] = [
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
      "I built a digital banking prototype with workflow automation and AI features during a hackathon.",
  },
];

export const eventPhoto: Photo = {
  src: "/images/about-devday.jpg",
  alt: "Biel in front of the OpenAI DevDay 2026 sign and its giant inflatable faces",
  caption: "OpenAI DevDay 2026, San Francisco",
};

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
