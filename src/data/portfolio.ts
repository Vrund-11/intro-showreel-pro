import postikImg from "@/assets/project-postik.jpg";
import coologsImg from "@/assets/project-coologs.jpg";
import talk2hireImg from "@/assets/project-talk2hire.jpg";
import flatmateImg from "@/assets/project-flatmate.jpg";

export const profile = {
  name: "Vrund Upadhyay",
  role: "AI/ML Engineer",
  location: "Ahmedabad, IN",
  phone: "99788 03941",
  phoneHref: "tel:+919978803941",
  email: "vrundupadhyay1103@gmail.com",
  linkedin: "https://www.linkedin.com/in/vrund-upadhyay",
  github: "https://github.com/Vrund-11",
  about:
    "AI/ML Engineer (B.Tech AI-ML, Silver Oak University 2026) with practical experience designing and deploying ML classification systems and LLM integrations in production. Built CooLogs — a 3-tier BERT + LLM hybrid classifier. Integrated Gemini 2.0 Flash for structured complaint analysis in Postik Aahar. Integrated DistilBERT sentiment classifier and multilingual NLP into Canovet. Shipped Gemini-powered subscription apps generating real revenue at EaseTech4.",
};

export const stats = [
  { value: "4+", label: "Shipped products" },
  { value: "3-tier", label: "Hybrid ML pipeline" },
  { value: "172", label: "REST endpoints built" },
  { value: "2026", label: "B.Tech AI & ML" },
];

export const skillGroups = [
  {
    title: "ML & NLP",
    items: [
      "BERT / Sentence Transformers (all-MiniLM-L6-v2)",
      "DistilBERT (@xenova/transformers)",
      "scikit-learn (Logistic Regression, classification)",
      "joblib model serialization",
      "Hugging Face",
      "Multilingual regex NLP (EN/HI/GU)",
    ],
  },
  {
    title: "LLMs & Gen AI",
    items: [
      "Gemini 2.0 Flash (zero-SDK REST, structured JSON)",
      "OpenRouter (Mistral)",
      "OpenAI API",
      "VAPI",
      "n8n",
    ],
  },
  {
    title: "ML Engineering",
    items: [
      "3-tier hybrid classification pipelines",
      "Confidence thresholding",
      "Lazy model loading",
      "FastAPI model serving",
      "Async fire-and-forget job pipelines",
    ],
  },
  {
    title: "Python",
    items: ["Python 3", "FastAPI", "pandas", "NumPy", "scikit-learn", "matplotlib", "Jupyter Notebooks"],
  },
  {
    title: "Backend & Infra",
    items: ["Node.js", "TypeScript", "Hono.js", "PostgreSQL", "Redis", "Cloudflare R2", "Render", "Vercel"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Prisma Studio", "Jupyter", "Turborepo"],
  },
];

export const techMarquee = [
  "Python",
  "FastAPI",
  "BERT",
  "DistilBERT",
  "scikit-learn",
  "Hugging Face",
  "Gemini 2.0 Flash",
  "OpenRouter",
  "OpenAI",
  "VAPI",
  "n8n",
  "TypeScript",
  "Node.js",
  "Hono.js",
  "Next.js 14",
  "React 19",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "Cloudflare R2",
  "Turborepo",
  "Tailwind CSS 4",
];

export type ExperienceItem = {
  kind: "Internship" | "Entrepreneurial";
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    kind: "Internship",
    role: "Full-Stack Developer Intern (AI Systems)",
    company: "Canovet",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, IN",
    points: [
      "Integrated DistilBERT sentiment classifier (@xenova/transformers) into complaint triage: 2-tier pipeline — multilingual regex pre-filter (EN/HI/GU) → DistilBERT inference for ambiguous cases.",
      "Built heuristic-weighted partner ranking engine: 4-stage filtering + Haversine distance + scoring formula (Distance×1 + ActiveBookings×2 + DailyCompletions×1) — analogous to supervised ranking models on domain features.",
      "Designed temporal constraint satisfaction system for slot generation: filters available 2-hour windows by querying overlapping confirmed bookings.",
      "Architected Redis caching strategy (SHA-256 hashing, SETEX TTL, dual-window rate limiting) demonstrating low-latency optimization patterns applicable to ML model serving.",
    ],
  },
  {
    kind: "Internship",
    role: "Full-Stack Engineer",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
    points: [
      "Designed SHA-256 content fingerprinting pipeline for idempotent event deduplication — applies cryptographic hashing as a lightweight similarity detection mechanism for structured web-scraped data.",
      "Built multi-source automated data ingestion pipeline (Bevy REST/RSS APIs) with keyword classification (19-city Indian tech geography dictionary) — analogous to a rule-based NLP entity extraction and geolocation tagging system.",
    ],
  },
  {
    kind: "Entrepreneurial",
    role: "Co-Founder & AI Developer",
    company: "EaseTech4 (Freelance Studio)",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
    points: [
      "Co-founded EaseTech4; shipped 3 Gemini API-powered subscription apps — applied structured prompt engineering for context-aware conversational AI, resume analysis, and document processing in production monetized consumer apps.",
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  period: string;
  image: string;
  tech: string[];
  points: string[];
  urls: { github?: string; demo?: string };
};

export const projects: Project[] = [
  {
    title: "Postik Aahar",
    category: "Multi-tenant SaaS",
    period: "2025 – 2026 · Personal Project",
    image: postikImg,
    tech: [
      "Turborepo",
      "Hono.js",
      "Next.js 14",
      "PostgreSQL",
      "Prisma ORM",
      "Gemini 2.0 Flash",
      "Cloudflare R2",
      "SSE",
      "TanStack Query",
      "Zustand",
    ],
    points: [
      "Built a multi-tenant SaaS restaurant OS: 3 Next.js 14 apps (customer PWA, staff/KDS dashboard, super-admin portal) + Hono.js backend API — Turborepo monorepo, 327 files, ~50K LOC, 172 REST endpoints across 13 modular controllers.",
      "Engineered a lightweight SSE real-time transport engine (replacing Socket.io) for live Kitchen Display System (KDS) — custom in-memory pub/sub channel manager for sub-second order ticket streaming to kitchen staff.",
      "Integrated Gemini 2.0 Flash via zero-SDK native REST fetch (responseMimeType: application/json) — async fire-and-forget complaint analysis pipeline extracting sentiment, 8-domain categorization, multilingual translation, keyword extraction, and 4-tier urgency classification.",
      "Built binary magic byte header validation (Buffer.slice: PNG 0x89504E47, JPEG 0xFFD8FF, WebP RIFF) before Cloudflare R2 uploads — blocking spoofed file extension attacks at the API layer.",
      "28-table PostgreSQL schema with 15 custom enums; dual-token auth (JWT access + DB-backed refresh tokens across Admin/Customer/Staff sessions); strict Zod env validation at startup.",
    ],
    urls: { github: "https://github.com/Vrund-11" },
  },
  {
    title: "CooLogs",
    category: "Final Year Project · ML",
    period: "2025 – 2026",
    image: coologsImg,
    tech: ["Python", "FastAPI", "BERT (all-MiniLM-L6-v2)", "scikit-learn", "Gemini API", "Next.js", "TypeScript"],
    points: [
      "3-tier hybrid log classifier: Regex → BERT (all-MiniLM-L6-v2 + Logistic Regression, >0.5 confidence gate, 8 categories) → Gemini LLM fallback. Lazy model loading prevents cold-start crashes on Render.",
      "FastAPI backend + Next.js TypeScript dashboard deployed to Vercel (coologs.vercel.app).",
    ],
    urls: { github: "https://github.com/Vrund-11/coologs-backend", demo: "https://coologs.vercel.app" },
  },
  {
    title: "Talk2Hire",
    category: "Voice AI Platform",
    period: "Aug – Nov 2025",
    image: talk2hireImg,
    tech: ["Next.js", "Supabase", "VAPI", "OpenRouter (Mistral)", "n8n"],
    points: [
      "Real-time AI interviewer platform: VAPI voice agents for live speech + Mistral LLM (OpenRouter) for dynamic role-specific question generation via structured prompt pipelines.",
      "n8n multi-step automation for candidate evaluation and structured report generation; Supabase for auth and multi-turn conversation state.",
    ],
    urls: { github: "https://github.com/Vrund-11" },
  },
  {
    title: "Flatmate Finder Pro",
    category: "Web App",
    period: "2026",
    image: flatmateImg,
    tech: ["React 19", "TanStack Router", "TanStack Query", "Radix UI", "Tailwind CSS 4", "Zod", "Cloudflare Workers"],
    points: [
      "Flatmate discovery web app: TanStack Query (async caching) + TanStack Router (type-safe file-based routing) + Radix UI + Tailwind CSS 4. Deployed on Cloudflare Workers for edge-native performance.",
    ],
    urls: { github: "https://github.com/Vrund-11/flatmate-finder-pro" },
  },
];

export const education = [
  {
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    org: "Silver Oak University, Ahmedabad",
    period: "2022 – 2026",
  },
  {
    title: "Job Ready Full-Stack Development Cohort",
    org: "Sheryians Coding School",
    period: "Sep 2025",
  },
];
