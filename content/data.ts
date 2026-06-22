export const SITE = {
  name: "Derek Dsouza",
  role: "Full Stack Developer",
  subRole: "Cloud & DevOps Enthusiast",
  email: "derekdesouza1310@gmail.com",
  github: "https://github.com/derekdesouza13",
  linkedin: "https://linkedin.com/in/derekdesouza1310",
  location: "Available for internships",
  url: "https://derekdsouza.dev",
  description:
    "Full-stack developer focused on cloud-native systems, real-time platforms, and AI-assisted tooling. Building with Next.js, FastAPI, and AWS.",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Infra", href: "#infra" },
  { label: "Contact", href: "#contact" },
];

export const DEPLOY_LOG = [
  { t: "12:00:01", msg: "Cloning repository derekdesouza13/portfolio" },
  { t: "12:00:02", msg: "Installing dependencies — next@15, typescript@5" },
  { t: "12:00:08", msg: "Running type-check ... 0 errors" },
  { t: "12:00:11", msg: "Building production bundle" },
  { t: "12:00:16", msg: "Optimizing images and fonts" },
  { t: "12:00:19", msg: "Build complete — Lighthouse 98/100" },
  { t: "12:00:20", msg: "Deployment ready ✓ status: live" },
];

export const ABOUT_PILLARS = [
  {
    title: "Software Engineering",
    body: "I write production-grade code with a focus on readability, type safety, and test coverage — not just code that runs once and works.",
  },
  {
    title: "Full-Stack Development",
    body: "Comfortable across the stack: React/Next.js front ends, FastAPI/Node services, and the PostgreSQL or MongoDB layer underneath.",
  },
  {
    title: "Cloud Infrastructure",
    body: "I design systems with AWS from the start — provisioning, storage, and networking decisions made with cost and scale in mind.",
  },
  {
    title: "DevOps & Automation",
    body: "Docker images and GitHub Actions pipelines that ship code safely, with CI checks that catch problems before users do.",
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  architecture: string[];
  github: string;
  demo: string;
  metric: { label: string; value: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "solarbrix",
    name: "SolarBrix",
    tagline: "AI-powered solar design automation platform",
    description:
      "SolarBrix automates the solar planning and design workflow — turning a property address into a fully modeled, code-compliant solar layout in minutes instead of days. I built the full-stack platform end to end, from the 3D rooftop visualizer to the backend services that run panel-placement optimization.",
    highlights: [
      "Full-stack delivery — React frontend, Python/FastAPI backend, PostgreSQL data layer",
      "AI-assisted layout engine that scores panel placement against shading, setback, and roof-pitch constraints",
      "Interactive 3D rooftop visualization rendered client-side for instant design feedback",
      "System architecture designed for multi-tenant use across solar installation companies",
      "Shipped to real installers — directly reduced manual design time per project",
    ],
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Three.js", "AWS S3", "Docker"],
    architecture: [
      "Client renders 3D roof models and streams design parameters to the API as the user adjusts panel layout",
      "FastAPI service exposes a layout-optimization endpoint backed by a constraint-scoring engine",
      "PostgreSQL stores project, roof-geometry, and panel-catalog data behind a typed data-access layer",
      "Generated design exports (PDF/CAD-ready) are rendered async and stored in S3",
    ],
    github: "https://github.com/derekdesouza13/solar-base-builder",
    demo: "https://github.com/derekdesouza13/solar-base-builder",
    metric: { label: "design time reduced", value: "~70%" },
  },
  {
    slug: "sentinel-ai",
    name: "Sentinel AI",
    tagline: "Real-time incident detection and monitoring platform",
    description:
      "Sentinel AI watches live system signals and surfaces incidents the moment they happen, instead of waiting on someone to notice a dashboard. The platform streams events over WebSockets, scores them asynchronously, and pushes alerts to the right channel before an outage compounds.",
    highlights: [
      "FastAPI backend with WebSocket channels for live event streaming",
      "Async processing pipeline that scores and de-duplicates incidents under load",
      "Architecture built to scale horizontally as monitored services grow",
      "Alerting integrations that route by severity instead of flooding one channel",
      "Designed for sub-second detection-to-alert latency",
    ],
    stack: ["FastAPI", "WebSockets", "Python", "Redis", "PostgreSQL", "React", "Docker", "GitHub Actions"],
    architecture: [
      "Ingestion layer accepts event streams over WebSocket connections from monitored services",
      "Async workers consume a Redis queue to score severity and detect duplicate incidents",
      "Scored incidents persist to PostgreSQL and broadcast to subscribed clients in real time",
      "GitHub Actions pipeline runs tests and deploys the worker fleet independently of the API",
    ],
    github: "https://github.com/derekdesouza13/sentinel-ai",
    demo: "https://github.com/derekdesouza13/sentinel-ai",
    metric: { label: "detection latency", value: "<800ms" },
  },
  {
    slug: "dr-arvind",
    name: "Dr. Arvind — Clinic Website",
    tagline: "Client website built for a practicing Oral and Maxillofacial Surgeon",
    description:
      "A professional, conversion-focused website built for a doctor's private practice. The brief was simple: load fast, read clearly on any device, and make it effortless for a patient to find hours, location, and a way to book. I owned the project from design through deployment and SEO.",
    highlights: [
      "End-to-end client work — requirements, design, build, and handoff",
      "Hand-built UI/UX tailored to a non-technical client and their patients",
      "Performance-tuned for low-end mobile connections common among patients",
      "Fully responsive across phone, tablet, and desktop",
      "On-page SEO so the practice ranks for local search terms",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    architecture: [
      "Static-generated pages for instant load with no client-side data fetching on the critical path",
      "Structured data (LocalBusiness schema) added for local search visibility",
      "Contact and appointment-request form submits via a serverless function",
    ],
    github: "https://github.com/derekdesouza13/drarvind-website",
    demo: "https://drarvind-website.vercel.app/",
    metric: { label: "Lighthouse score", value: "99/100" },
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  type: string;
  points: string[];
  stack: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Engineer Intern",
    org: "SolarBrix",
    period: "2025 — Present",
    type: "Internship",
    points: [
      "Built the core full-stack platform from the ground up, including the 3D design interface and the FastAPI services behind it",
      "Designed the PostgreSQL schema and data-access layer used across the product",
      "Set up Docker-based environments and a GitHub Actions pipeline for automated testing and deployment",
      "Worked directly with the founder to translate solar-industry requirements into shipped product decisions",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Docker", "AWS"],
  },
  {
    role: "Full-Stack Developer (Freelance)",
    org: "Independent Client Work",
    period: "2024 — 2025",
    type: "Freelance",
    points: [
      "Delivered a production website for a healthcare client, owning the project from design through deployment",
      "Optimized for Core Web Vitals and mobile performance, hitting a 99/100 Lighthouse score",
      "Implemented local SEO and structured data to improve discoverability for a service-based business",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
  },
  {
    role: "Personal Projects — Sentinel AI",
    org: "Self-directed",
    period: "2024",
    type: "Project",
    points: [
      "Designed and built a real-time monitoring platform using WebSockets and async Python",
      "Implemented a Redis-backed queue for incident scoring under concurrent load",
      "Wrote CI pipelines to keep the API and worker fleet independently testable and deployable",
    ],
    stack: ["FastAPI", "Redis", "WebSockets", "GitHub Actions"],
  },
];

export const SKILLS: { category: string; items: string[] }[] = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Python", "FastAPI", "Node.js", "REST APIs", "WebSockets"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { category: "Cloud", items: ["AWS (EC2, S3, RDS)", "Vercel", "Cloudflare"] },
  { category: "DevOps", items: ["Docker", "GitHub Actions", "CI/CD", "Linux"] },
  { category: "Languages", items: ["TypeScript", "Python", "JavaScript", "SQL"] },
  { category: "AI / ML", items: ["LLM Integration", "Prompt Engineering", "AI-assisted Pipelines"] },
];

export const INFRA_ITEMS = [
  {
    title: "Containerized by default",
    body: "Every service I ship runs in Docker locally and in production, so the environment that passes CI is the one that runs in the cloud.",
    icon: "container",
  },
  {
    title: "CI/CD on every push",
    body: "GitHub Actions runs type-checks, tests, and a build on every pull request, with automatic deploys to Vercel or AWS on merge.",
    icon: "workflow",
  },
  {
    title: "Cloud-native architecture",
    body: "Services are designed around AWS primitives — S3 for assets, RDS for relational data — with cost and scale considered up front.",
    icon: "cloud",
  },
  {
    title: "Observability in mind",
    body: "Structured logging and health checks are part of the first commit, not an afterthought added before launch.",
    icon: "activity",
  },
];

export const GITHUB_REPOS = [
  {
    name: "solar-base-builder",
    description: "AI-powered solar design automation platform",
    language: "TypeScript",
    stars: 2,
  },
  {
    name: "sentinel-ai",
    description: "Real-time incident detection over WebSockets",
    language: "Python",
    stars: 1,
  },
  {
    name: "drarvind-website",
    description: "Production client website for a medical practice",
    language: "TypeScript",
    stars: 4,
  },
   {
    name: "DentalFix",
    description: "Created for a dental clinic, this is a simple website that showcases the services offered by the clinic and allows patients to book appointments online.",
    language: "TypeScript",
    stars: 1,
  },
  {
    name: "railsense-ai",
    description: "AI-powered real-time monitoring platform",
    language: "Python",
    stars: 2,
  },
  {
    name: "A-Smart-Environment-Monitoring-Alert-System",
    description: "System that collects real-time air quality and weather data using IoT sensors, predicts environmental risk levels using AI/ML models, and deploys a cloud-native monitoring dashboard with a CI/CD DevOps pipeline for scalable and reliable operation.",
    language: "JavaScript",
    stars: 1,
  }
];
