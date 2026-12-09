export type WorkType = "remote" | "onsite" | "hybrid";
export type Level = "junior" | "mid" | "senior";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: WorkType;
  level: Level;
  stack: string[];
  salaryMin: number; // USD / year
  salaryMax: number; // USD / year
  postedAt: string; // ISO date
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  aboutCompany: string;
}

export const JOBS: Job[] = [
  {
    id: "frontend-junior-react-nexova",
    title: "Junior Frontend Developer",
    company: "Nexova Labs",
    location: "Remote — Worldwide",
    workType: "remote",
    level: "junior",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    salaryMin: 45000,
    salaryMax: 60000,
    postedAt: "2026-12-05",
    description:
      "Nexova Labs is looking for a Junior Frontend Developer to join our product team. You'll build user-facing features for our analytics platform, working closely with designers and senior engineers who will mentor you through code reviews and pair programming.",
    responsibilities: [
      "Build responsive UI components with React and TypeScript",
      "Fix bugs and improve accessibility across the product",
      "Write unit tests for new features",
      "Participate in daily stand-ups and sprint planning",
    ],
    requirements: [
      "1+ year of experience with React (personal projects count)",
      "Solid understanding of JavaScript, HTML and CSS",
      "Familiarity with Git and GitHub",
      "Willingness to learn and ask questions",
    ],
    benefits: ["Fully remote", "Home-office stipend", "Mentorship program", "Flexible hours"],
    aboutCompany:
      "Nexova Labs is a 40-person startup building analytics tools for e-commerce teams. We are remote-first since 2021.",
  },
  {
    id: "frontend-junior-vue-clarity",
    title: "Frontend Developer (Junior)",
    company: "Clarity Health",
    location: "Austin, TX",
    workType: "hybrid",
    level: "junior",
    stack: ["Vue.js", "TypeScript", "Nuxt", "SCSS"],
    salaryMin: 55000,
    salaryMax: 70000,
    postedAt: "2026-12-07",
    description:
      "Clarity Health builds patient-facing web apps used by clinics across the US. We're hiring a junior frontend developer to help us rebuild our appointment booking flow in Vue 3.",
    responsibilities: [
      "Implement new screens for the booking flow",
      "Collaborate with the design team on Figma handoff",
      "Help maintain our internal component library",
    ],
    requirements: [
      "Experience with Vue.js or another modern framework",
      "Basic TypeScript knowledge",
      "Understanding of REST APIs",
    ],
    benefits: ["Health insurance", "Hybrid schedule (2 days in office)", "Learning budget"],
    aboutCompany:
      "Clarity Health is a health-tech company with 120 employees, focused on making healthcare scheduling painless.",
  },
  {
    id: "fullstack-mid-node-atlas",
    title: "Mid-Level Full-Stack Developer",
    company: "Atlas Freight",
    location: "Remote — Americas",
    workType: "remote",
    level: "mid",
    stack: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS"],
    salaryMin: 80000,
    salaryMax: 110000,
    postedAt: "2026-12-04",
    description:
      "Atlas Freight runs logistics software for freight brokers. We need a mid-level full-stack developer to own features end to end — from React interfaces to Node.js APIs and PostgreSQL queries.",
    responsibilities: [
      "Design and ship full-stack features independently",
      "Improve API performance and reliability",
      "Review pull requests and mentor junior developers",
    ],
    requirements: [
      "3+ years building web apps with React and Node.js",
      "Experience with PostgreSQL and REST API design",
      "Familiarity with AWS (EC2, S3, RDS)",
    ],
    benefits: ["Fully remote", "Equity", "Quarterly bonus", "Unlimited PTO"],
    aboutCompany:
      "Atlas Freight is a Series B logistics startup with 200 employees and offices in Chicago and São Paulo.",
  },
  {
    id: "frontend-mid-next-lumen",
    title: "Frontend Engineer (Mid)",
    company: "Lumen Commerce",
    location: "Berlin, Germany",
    workType: "hybrid",
    level: "mid",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GraphQL"],
    salaryMin: 65000,
    salaryMax: 85000,
    postedAt: "2026-12-06",
    description:
      "Lumen Commerce powers storefronts for European fashion brands. We're looking for a mid-level frontend engineer to lead the migration of our checkout to Next.js App Router and improve Core Web Vitals.",
    responsibilities: [
      "Lead the checkout migration to Next.js App Router",
      "Optimize page performance (LCP, CLS, INP)",
      "Work with GraphQL APIs and server components",
    ],
    requirements: [
      "3+ years with React and Next.js",
      "Strong TypeScript skills",
      "Experience with performance profiling",
    ],
    benefits: ["Hybrid (Berlin office)", "Relocation support", "30 days vacation"],
    aboutCompany:
      "Lumen Commerce is a 90-person e-commerce platform company based in Berlin, serving 300+ brands.",
  },
  {
    id: "frontend-senior-react-orbit",
    title: "Senior Frontend Engineer",
    company: "Orbit Pay",
    location: "Remote — US/EU",
    workType: "remote",
    level: "senior",
    stack: ["React", "TypeScript", "Next.js", "Node.js", "AWS"],
    salaryMin: 130000,
    salaryMax: 170000,
    postedAt: "2026-12-03",
    description:
      "Orbit Pay processes payments for marketplaces. We're hiring a senior frontend engineer to own our merchant dashboard — the highest-traffic surface in the company — and set the technical direction for the frontend guild.",
    responsibilities: [
      "Own the merchant dashboard architecture",
      "Define frontend standards and mentor the team",
      "Drive accessibility and performance initiatives",
    ],
    requirements: [
      "5+ years of frontend experience, 2+ in a senior role",
      "Deep knowledge of React internals and rendering performance",
      "Experience with design systems at scale",
    ],
    benefits: ["Fully remote", "Equity", "Home-office budget", "Annual retreat"],
    aboutCompany:
      "Orbit Pay is a fintech scale-up with 350 employees, processing $2B+ in payments every year.",
  },
  {
    id: "backend-mid-go-pulsar",
    title: "Backend Developer (Go)",
    company: "Pulsar Data",
    location: "Toronto, Canada",
    workType: "onsite",
    level: "mid",
    stack: ["Go", "PostgreSQL", "Kafka", "Docker", "Kubernetes"],
    salaryMin: 95000,
    salaryMax: 120000,
    postedAt: "2026-12-02",
    description:
      "Pulsar Data ingests telemetry from millions of IoT devices. We need a backend developer to build high-throughput Go services and the data pipelines behind them.",
    responsibilities: [
      "Build and maintain Go microservices",
      "Design Kafka-based event pipelines",
      "Improve observability and alerting",
    ],
    requirements: [
      "3+ years with Go in production",
      "Experience with PostgreSQL and message queues",
      "Comfort with Docker and Kubernetes",
    ],
    benefits: ["On-site in Toronto", "Stock options", "Gym membership"],
    aboutCompany:
      "Pulsar Data is a 60-person IoT infrastructure company headquartered in Toronto.",
  },
  {
    id: "frontend-junior-react-harbor",
    title: "Junior React Developer",
    company: "Harbor & Co.",
    location: "Remote — Brazil",
    workType: "remote",
    level: "junior",
    stack: ["React", "TypeScript", "JavaScript", "CSS"],
    salaryMin: 30000,
    salaryMax: 42000,
    postedAt: "2026-12-08",
    description:
      "Harbor & Co. is a digital agency serving clients in Brazil and abroad. We're hiring a junior React developer to work on client websites and landing pages, with a senior developer guiding you every step of the way.",
    responsibilities: [
      "Build landing pages and marketing sites in React",
      "Convert Figma designs into pixel-perfect pages",
      "Learn our component library and contribute to it",
    ],
    requirements: [
      "Basic React knowledge (courses and personal projects count)",
      "Good HTML/CSS fundamentals",
      "Portuguese and basic English",
    ],
    benefits: ["Fully remote", "Flexible hours", "English classes", "Mentorship"],
    aboutCompany:
      "Harbor & Co. is a 25-person digital agency based in Florianópolis, working fully remote across Brazil.",
  },
  {
    id: "fullstack-senior-python-nimbus",
    title: "Senior Full-Stack Engineer",
    company: "Nimbus AI",
    location: "San Francisco, CA",
    workType: "hybrid",
    level: "senior",
    stack: ["Python", "React", "TypeScript", "FastAPI", "AWS"],
    salaryMin: 150000,
    salaryMax: 190000,
    postedAt: "2026-12-01",
    description:
      "Nimbus AI builds copilots for customer-support teams. We're looking for a senior full-stack engineer to lead development of our agent orchestration layer, from FastAPI services to the React console our customers use daily.",
    responsibilities: [
      "Lead the agent orchestration product area",
      "Design APIs consumed by internal and external clients",
      "Set engineering standards for the team",
    ],
    requirements: [
      "5+ years full-stack experience with Python and React",
      "Experience with LLM-powered products is a plus",
      "Strong system-design skills",
    ],
    benefits: ["Hybrid (SF office)", "Equity", "Top-tier health plan", "Catered lunch"],
    aboutCompany:
      "Nimbus AI is a well-funded AI startup with 80 employees, backed by top-tier VCs.",
  },
  {
    id: "frontend-mid-angular-vertex",
    title: "Frontend Developer (Angular)",
    company: "Vertex Bank",
    location: "São Paulo, Brazil",
    workType: "onsite",
    level: "mid",
    stack: ["Angular", "TypeScript", "RxJS", "NgRx"],
    salaryMin: 70000,
    salaryMax: 90000,
    postedAt: "2026-12-05",
    description:
      "Vertex Bank is modernizing its internet banking portal. We need a mid-level Angular developer to rebuild core account-management screens with a focus on security and accessibility.",
    responsibilities: [
      "Rebuild banking portal screens in Angular 19",
      "Implement NgRx state management",
      "Ensure WCAG 2.2 AA compliance",
    ],
    requirements: [
      "3+ years with Angular (v15+)",
      "Experience with RxJS and NgRx",
      "Knowledge of accessibility standards",
    ],
    benefits: ["On-site in São Paulo", "Meal allowance", "Health plan", "Profit sharing"],
    aboutCompany:
      "Vertex Bank is a digital bank with 2M+ customers and a 400-person engineering org in São Paulo.",
  },
  {
    id: "mobile-mid-react-native-drift",
    title: "React Native Developer",
    company: "Drift Fitness",
    location: "Remote — Europe",
    workType: "remote",
    level: "mid",
    stack: ["React Native", "TypeScript", "Node.js", "Firebase"],
    salaryMin: 60000,
    salaryMax: 80000,
    postedAt: "2026-12-06",
    description:
      "Drift Fitness is a workout-tracking app with 500k monthly users. We're hiring a React Native developer to ship our new social features — challenges, leaderboards and activity feeds.",
    responsibilities: [
      "Ship React Native features for iOS and Android",
      "Improve app startup time and animation smoothness",
      "Work with Firebase and push notifications",
    ],
    requirements: [
      "2+ years with React Native in production",
      "Experience publishing apps to both stores",
      "Familiarity with native modules",
    ],
    benefits: ["Fully remote", "Free premium membership", "Equipment budget"],
    aboutCompany:
      "Drift Fitness is a 35-person health-tech startup headquartered in Amsterdam, remote-first across Europe.",
  },
  {
    id: "frontend-junior-wordpress-bloom",
    title: "Junior WordPress Developer",
    company: "Bloom Studio",
    location: "Lisbon, Portugal",
    workType: "hybrid",
    level: "junior",
    stack: ["WordPress", "PHP", "JavaScript", "WooCommerce"],
    salaryMin: 28000,
    salaryMax: 38000,
    postedAt: "2026-12-07",
    description:
      "Bloom Studio is a design agency building WordPress sites for hospitality clients. We're looking for a junior developer to build custom themes, maintain WooCommerce stores and learn modern WordPress development.",
    responsibilities: [
      "Build custom WordPress themes from Figma designs",
      "Maintain and update client WooCommerce stores",
      "Fix bugs and improve site speed",
    ],
    requirements: [
      "Basic PHP and WordPress knowledge",
      "HTML, CSS and JavaScript fundamentals",
      "Eye for design details",
    ],
    benefits: ["Hybrid (Lisbon office)", "Design training", "Flexible hours"],
    aboutCompany:
      "Bloom Studio is a 15-person design and development agency in Lisbon, focused on hospitality brands.",
  },
  {
    id: "devops-mid-rust-forge",
    title: "Platform Engineer (Rust)",
    company: "Forge Systems",
    location: "Remote — Worldwide",
    workType: "remote",
    level: "mid",
    stack: ["Rust", "Kubernetes", "Terraform", "AWS", "Docker"],
    salaryMin: 100000,
    salaryMax: 135000,
    postedAt: "2026-12-04",
    description:
      "Forge Systems builds developer tooling for CI pipelines. We're hiring a platform engineer to work on our Rust-based build cache and the Kubernetes infrastructure that runs it.",
    responsibilities: [
      "Develop Rust services for the build cache",
      "Maintain Terraform-managed AWS infrastructure",
      "Improve CI pipeline reliability and speed",
    ],
    requirements: [
      "Experience with Rust in production (or strong systems background)",
      "Hands-on Kubernetes and Terraform experience",
      "Understanding of CI/CD systems",
    ],
    benefits: ["Fully remote", "Equity", "Conference budget", "Async-first culture"],
    aboutCompany:
      "Forge Systems is a 50-person dev-tools company, fully remote since day one.",
  },
];

export const ALL_STACKS: string[] = Array.from(
  new Set(JOBS.flatMap((job) => job.stack)),
).sort();

export interface JobFilters {
  query?: string;
  workType?: WorkType | "all";
  level?: Level | "all";
  stack?: string | "all";
  minSalary?: number;
}

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  const q = (filters.query ?? "").trim().toLowerCase();
  return jobs.filter((job) => {
    if (filters.workType && filters.workType !== "all" && job.workType !== filters.workType) {
      return false;
    }
    if (filters.level && filters.level !== "all" && job.level !== filters.level) {
      return false;
    }
    if (filters.stack && filters.stack !== "all" && !job.stack.includes(filters.stack)) {
      return false;
    }
    if (filters.minSalary && job.salaryMax < filters.minSalary) {
      return false;
    }
    if (q) {
      const haystack = [job.title, job.company, job.location, job.description, ...job.stack]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function getJobById(id: string): Job | undefined {
  return JOBS.find((job) => job.id === id);
}

export function formatSalary(job: Job): string {
  const fmt = (n: number) => `$${(n / 1000).toFixed(0)}k`;
  return `${fmt(job.salaryMin)} – ${fmt(job.salaryMax)} / yr`;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export const WORK_TYPE_LABELS: Record<WorkType, string> = {
  remote: "Remote",
  onsite: "On-site",
  hybrid: "Hybrid",
};

export const LEVEL_LABELS: Record<Level, string> = {
  junior: "Junior",
  mid: "Mid-level",
  senior: "Senior",
};
