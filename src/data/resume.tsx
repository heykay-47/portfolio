import { Icons } from "@/components/icons";
import { ArrowUpRight, CreditCard, Database, Download, FileText, HomeIcon, Network, NotebookIcon } from "lucide-react";
import { makeSimpleIcon } from "@/components/ui/simple-icon";
import type { ReactNode } from "react";
import {
  siCplusplus,
  siCss,
  siDocker,
  siExpress,
  siFastapi,
  siFfmpeg,
  siGit,
  siGithubactions,
  siGoogleclassroom,
  siGooglecloud,
  siGoogledrive,
  siGooglegemini,
  siHono,
  siHtml5,
  siJavascript,
  siJetpackcompose,
  siJsonwebtokens,
  siKotlin,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWhatsapp,
} from "simple-icons";

type OpenSourceContribution = {
  project: string;
  repoUrl: string;
  stars?: string;
  summary: string;
  pr: { number: number; url: string };
};

type HackathonLink = {
  title: string;
  icon: ReactNode;
  href: string;
};

const skillIcons = {
  react: makeSimpleIcon(siReact),
  next: makeSimpleIcon(siNextdotjs),
  typescript: makeSimpleIcon(siTypescript),
  node: makeSimpleIcon(siNodedotjs),
  express: makeSimpleIcon(siExpress),
  tailwind: makeSimpleIcon(siTailwindcss),
  html: makeSimpleIcon(siHtml5),
  css: makeSimpleIcon(siCss),
  javascript: makeSimpleIcon(siJavascript),
  python: makeSimpleIcon(siPython),
  sql: makeSimpleIcon(siSqlite),
  fastapi: makeSimpleIcon(siFastapi),
  ffmpeg: makeSimpleIcon(siFfmpeg),
  classroom: makeSimpleIcon(siGoogleclassroom),
  drive: makeSimpleIcon(siGoogledrive),
  jwt: makeSimpleIcon(siJsonwebtokens),
  whatsapp: makeSimpleIcon(siWhatsapp),
  postgresql: makeSimpleIcon(siPostgresql),
  mongodb: makeSimpleIcon(siMongodb),
  docker: makeSimpleIcon(siDocker),
  git: makeSimpleIcon(siGit),
  linux: makeSimpleIcon(siLinux),
  cplusplus: makeSimpleIcon(siCplusplus),
  kotlin: makeSimpleIcon(siKotlin),
  compose: makeSimpleIcon(siJetpackcompose),
  hono: makeSimpleIcon(siHono),
  mysql: makeSimpleIcon(siMysql),
  githubActions: makeSimpleIcon(siGithubactions),
  googleCloud: makeSimpleIcon(siGooglecloud),
  gemini: makeSimpleIcon(siGooglegemini),
  vercel: makeSimpleIcon(siVercel),
};

export const DATA = {
  name: "Krithik Jagajeevan",
  initials: "",
  url: "https://www.krithik.dev/",
  location: "Tamil Nadu, India",
  locationLink: "https://www.google.com/maps/place/Tamil+Nadu,+India",
  description: "I ship products and features fast, and make sure they work end to end",
  summary:
    "I'm Krithik, final year CSE undergrad who loves building things that work, fixing things that don't, and learning something new along the way. Most of my time goes into coding, exploring tech, participating in hackathons and CTFs, and working on projects that start with “this should be simple” and turn them into something genuinely fun.",
  resumeUrl:
    "https://drive.google.com/file/d/1g-jddgelD3agQ-EhKK6NWfpSY3ijGBvy/view?usp=drivesdk",
  avatarUrl: "/me/krithik.jpg",
  skills: [
    { name: "Next.js", icon: skillIcons.next },
    { name: "TypeScript", icon: skillIcons.typescript },
    { name: "React.js", icon: skillIcons.react },
    { name: "Node.js", icon: skillIcons.node },
    { name: "Express.js", icon: skillIcons.express },
    { name: "PostgreSQL", icon: skillIcons.postgresql },
    { name: "MongoDB", icon: skillIcons.mongodb },
    { name: "MongoDB Atlas", icon: skillIcons.mongodb },
    { name: "Docker", icon: skillIcons.docker },
    { name: "Dodo Payments", icon: CreditCard },
    { name: "JWT cookies", icon: skillIcons.jwt },
    { name: "Tailwind CSS", icon: skillIcons.tailwind },
    { name: "Python", icon: skillIcons.python },
    { name: "FastAPI", icon: skillIcons.fastapi },
    { name: "SQLite", icon: skillIcons.sql },
    { name: "whatsapp-web.js", icon: skillIcons.whatsapp },
    { name: "yt-dlp", icon: Download },
    { name: "FFmpeg", icon: skillIcons.ffmpeg },
    { name: "Google Classroom API", icon: skillIcons.classroom },
    { name: "Google Drive API", icon: skillIcons.drive },
    { name: "Gotenberg", icon: FileText },
    { name: "HTML", icon: skillIcons.html },
    { name: "CSS", icon: skillIcons.css },
    { name: "JavaScript", icon: skillIcons.javascript },
    { name: "Git", icon: skillIcons.git },
    { name: "Linux/Unix", icon: skillIcons.linux },
    { name: "C++", icon: skillIcons.cplusplus },
    { name: "Kotlin", icon: skillIcons.kotlin },
    { name: "SQL", icon: Database },
    { name: "Jetpack Compose", icon: skillIcons.compose },
    { name: "Hono", icon: skillIcons.hono },
    { name: "REST APIs", icon: Network },
    { name: "MySQL", icon: skillIcons.mysql },
    { name: "GitHub Actions", icon: skillIcons.githubActions },
    { name: "Google Cloud Platform", icon: skillIcons.googleCloud },
    { name: "Gemini API", icon: skillIcons.gemini },
    { name: "Vercel", icon: skillIcons.vercel },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "j.krithik8@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/heykay-47",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/krithik-j/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:j.krithik8@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Mystri AI",
      href: "",
      badges: [],
      location: "Coimbatore",
      title: "Software Engineering Intern",
      logoUrl: "/logos/mystri.jpg",
      start: "Oct 2026",
      end: "Nov 2026",
      description: (
        <ul className="list-disc space-y-1 pl-4">
          <li>
            Closed cross-tenant authorization gaps in 16 Next.js server actions
            across client records, document intake and bill review by enforcing
            firm-scoped Prisma queries and adding HTTP regression tests to CI.
          </li>
          <li>
            Prevented premature escalation in a 3-stage WhatsApp reminder
            workflow by gating state transitions on signed delivery or read
            receipts.
          </li>
          <li>
            Built Mystri Audit’s public Next.js homepage, replacing a sign-in
            redirect with interactive previews of 3 accounting workflows and a
            rate-limited access request form.
          </li>
        </ul>
      ),
    },
    {
      company: "Archimedis Digital",
      href: "",
      badges: [],
      location: "Chennai",
      title: "Full Stack Development Intern",
      logoUrl:
        "https://media.licdn.com/dms/image/v2/D560BAQHVaEpS6X7g-A/company-logo_200_200/B56ZjSYaHmIAAM-/0/1755876271029/archimedis_digital_logo?e=2147483647&v=beta&t=iiVNxr5NpRacZDa4JRntkF916vs1HLVx8Wc-yTF_qoA",
      start: "June 2026",
      end: "",
      description: (
        <ul className="list-disc space-y-1 pl-4">
          <li>
            Improved the performance of a client-facing React application
            through lazy loading, code splitting, component optimization and
            asset compression.
          </li>
          <li>
            Refactored Node.js and Express REST API endpoints, optimized MongoDB
            queries and strengthened error handling to improve backend
            reliability.
          </li>
        </ul>
      ),
    },
    {
      company: "Developer Community SASTRA & Google Developer Groups",
      href: "",
      badges: [],
      location: "SASTRA Deemed University",
      title: "Core Team Member",
      logoUrl: "/logos/gdg.jpg",
      start: "Jan. 2024",
      end: "Present",
      description:
        "Led technical workshops across 5+ summits, mentored 60+ student developers in Git, GitHub and web development, and trained students in Google Cloud Platform through Google Cloud Study Jams.",
    },
  ],
  education: [
    {
      school: "SASTRA Deemed University",
      href: "https://www.sastra.edu/",
      degree:
        "B.Tech, Computer Science & Engineering - Cybersecurity and Blockchain Technology",
      logoUrl: "/logos/sastra.png",
      start: "Aug 2023",
      end: "May 2027",
    },
  ],
  projects: [
    {
      title: "SnapKey Map",
      href: "https://heykay-47.github.io/SnapKeyMap/",
      dates: "Oppo/Oneplus Snap Key Remapper",
      active: true,
      description:
        "Built a native Android app that lets you remap the Snap Key on supported Oppo and OnePlus phones to launch apps, control music, toggle the flashlight, and navigate your phone. Released open source with 1,600+ downloads on GitHub.",
      technologies: ["Kotlin", "Jetpack Compose", "Material 3", "Shizuku"],
      links: [
        {
          type: "Live",
          href: "https://heykay-47.github.io/SnapKeyMap/",
          icon: <ArrowUpRight className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/heykay-47/SnapKeyMap",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/snapkey-map.webp",
      video: "",
    },
    {
      title: "Framewise",
      href: "https://framewise-triage.vercel.app/",
      dates: "AI-Powered Feedback Triage",
      active: true,
      description:
        "Built a multimodal AI workflow that turns client screen recordings into GitHub issues by extracting timestamped feedback, flagging duplicate findings and attaching visual evidence. Structured output validation, human approval and duplicate-safe issue creation cut active human handling time by 78% on a synthetic acceptance recording.",
      technologies: ["Python", "FastAPI", "Gemini", "FFmpeg", "Docker"],
      links: [
        {
          type: "Live",
          href: "https://framewise-triage.vercel.app/",
          icon: <ArrowUpRight className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/heykay-47/framewise",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/framewise.webp",
      video: "",
    },
    {
      title: "llmbid.lol",
      href: "https://llmbid.lol/",
      dates: "Live LLM product",
      active: true,
      description:
        "Built a full-stack LLM popularity market that ranks 50 models through $1 user bids, with all-time and rolling 24-hour leaderboards. Secured leaderboard updates through payment webhooks and limited bids per hour to prevent abuse.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Dodo Payments"],
      links: [
        {
          type: "Live",
          href: "https://llmbid.lol/",
          icon: <ArrowUpRight className="size-3" />,
        },
      ],
      image: "/projects/llmbid_headerPage.png",
      video: "",
    },
    {
      title: "VouchIt",
      href: "https://vouchit-xi.vercel.app/",
      dates: "Voucher Marketplace",
      active: true,
      description:
        "Built a voucher marketplace with a React and TypeScript frontend, a Vercel serverless API using Express, MongoDB Atlas, and email/password authentication with JWT httpOnly cookies.",
      technologies: [
        "React",
        "TypeScript",
        "Express",
        "MongoDB Atlas",
        "JWT cookies",
      ],
      links: [
        {
          type: "Live",
          href: "https://vouchit-xi.vercel.app/",
          icon: <ArrowUpRight className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/heykay-47/vouchit",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/vouchit_headerPage.png",
      video: "",
    },
    {
      title: "ApartCheck",
      href: "https://apartcheck-heykay-47.onrender.com",
      dates: "Asset & Ticket Accountability Ledger",
      active: true,
      description:
        "Built a full-stack accountability ledger for residential societies to track shared assets, ownership, QR lookups, and maintenance tickets with role-based workflows, session security, and MongoDB-backed transactions.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Live",
          href: "https://apartcheck-heykay-47.onrender.com",
          icon: <ArrowUpRight className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/heykay-47/ApartCheck",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/apartcheck_headerPage.png",
      video: "",
    },
    {
      title: "wpdbot",
      href: "https://github.com/heykay-47/wpdbot",
      dates: "WhatsApp Group Media Relay Bot",
      active: true,
      description:
        "Built a WhatsApp group media relay bot that detects Instagram reels/posts and YouTube Shorts, downloads them with yt-dlp, reposts them with attribution, and skips duplicate links within a configurable window.",
      technologies: [
        "Node.js",
        "TypeScript",
        "whatsapp-web.js",
        "yt-dlp",
        "FFmpeg",
        "Docker",
        "SQLite",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/heykay-47/wpdbot",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/wpdbot_dashboard.png",
      video: "",
    },
    {
      title: "Google Classroom Auto File Downloader",
      href: "https://github.com/heykay-47/google-classroom-downloader",
      dates: "Bulk Course Attachment Downloader",
      active: true,
      description:
        "Enhanced fork of Evani Menon’s Google Classroom Downloader. I added safer filename and path handling, atomic downloads, safer Drive exports and PDF conversion, resilient MIME handling, regression tests, an improved web flow, and feature parity between the web app and CLI.",
      technologies: [
        "Python",
        "FastAPI",
        "Google Classroom API",
        "Google Drive API",
        "Docker",
        "Gotenberg",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/heykay-47/google-classroom-downloader",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Upstream",
          href: "https://github.com/evanimenon/google-classroom-downloader",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/classroom_dashboard.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "R3D4CT CTF 2026",
      dates: "2026",
      location: "Capture The Flag",
      description: "2nd Place · two-person team",
      image: "/logos/r3d4ct_steam.png",
      links: [] as HackathonLink[],
    },
    {
      title: "HackQuest CTF 2025",
      dates: "2025",
      location: "Capture The Flag",
      description: "Top 5 · two-person team",
      image: "/logos/hackquest.png",
      links: [] as HackathonLink[],
    },
    {
      title: "Breachpoint CTF 2026",
      dates: "2026",
      location: "Capture The Flag",
      description: "Top 10 · two-person team",
      image: "/logos/breachpoint.png",
      links: [] as HackathonLink[],
    },
    {
      title: "TCS × Amazon AI Hackathon 2026",
      dates: "2026",
      location: "AI Hackathon",
      description: "Top 5",
      details:
        "The team shipped an unnamed AI product. I built the frontend and backend and integrated Amazon Bedrock.",
      image: "/logos/tcsxamz_hackathon.png",
      links: [] as HackathonLink[],
    },
    {
      title: "STEAM Hackathon 2025",
      dates: "2025",
      location: "Hackathon",
      description: "Top 5",
      image: "/logos/r3d4ct_steam.png",
      links: [] as HackathonLink[],
    },
  ],
  openSource: [
    {
      project: "Canta",
      repoUrl: "https://github.com/samolego/Canta",
      stars: "8K",
      summary:
        "Fixed incorrect uninstall-success reporting by verifying package state after success or timeout, surfacing partial failures across Android and ADB workflows, and adding regression tests.",
      pr: { number: 408, url: "https://github.com/samolego/Canta/pull/408" },
    },
    {
      project: "Essentials",
      repoUrl: "https://github.com/sameerasw/essentials",
      stars: "4.1K",
      summary:
        "Fixed an Android status-bar regression that cleared other apps’ flags on unlock, and verified the fix using Shizuku on Android 15.",
      pr: { number: 1960, url: "https://github.com/sameerasw/essentials/pull/1960" },
    },
    {
      project: "Contour",
      repoUrl: "https://github.com/Chronosauros/contour",
      summary:
        "Reduced a synthetic 1,600-profile JSON backup from 9.3 MB to 3.1 MB (67%) to meet restore-size limits, preserving all profiles and testing byte-limit boundaries.",
      pr: { number: 9, url: "https://github.com/Chronosauros/contour/pull/9" },
    },
    {
      project: "BudBuddy",
      repoUrl: "https://github.com/BenEgeDeniz/BudBuddy",
      summary:
        "Fixed Galaxy Buds adaptive-mode cycling and validated the fix with 7 regression tests.",
      pr: { number: 40, url: "https://github.com/BenEgeDeniz/BudBuddy/pull/40" },
    },
    {
      project: "Recall",
      repoUrl: "https://github.com/Vinit1936/recall",
      summary:
        "Implemented persistent light and dark themes with pre-paint initialization and hydration regression tests.",
      pr: { number: 14, url: "https://github.com/Vinit1936/recall/pull/14" },
    },
  ] satisfies OpenSourceContribution[],
} as const;
