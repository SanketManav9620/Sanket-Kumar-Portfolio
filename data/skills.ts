/**
 * Skills grouped by area. Rendered by components/sections/TechStack.tsx.
 *
 * - highlight: marks the skills used most, shown with a check icon
 * - usedIn: where the area is actually applied, so a reviewer can verify it
 */

export type SkillIconName = "Code2" | "Layout" | "Server" | "Database" | "Sparkles" | "Wrench";

export interface SkillCategory {
  id: string;
  title: string;
  iconName: SkillIconName;
  accentColor: string;
  spotlightColor: string;
  description: string;
  skills: { name: string; highlight?: boolean }[];
  usedIn: string[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages & CS Fundamentals",
    iconName: "Code2",
    accentColor: "#B23A5B",
    spotlightColor: "rgba(178, 58, 91, 0.25)",
    description:
      "C++ for problem solving, TypeScript and JavaScript for products, Python for ML, and the fundamentals underneath.",
    skills: [
      { name: "TypeScript", highlight: true },
      { name: "JavaScript (ES6+)", highlight: true },
      { name: "C++", highlight: true },
      { name: "Python", highlight: true },
      { name: "SQL" },
      { name: "DSA (400+ solved)", highlight: true },
      { name: "OOP" },
      { name: "DBMS" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
    ],
    usedIn: ["LeetCode & GFG", "All projects"],
  },
  {
    id: "frontend",
    title: "Frontend",
    iconName: "Layout",
    accentColor: "#F5EBE0",
    spotlightColor: "rgba(245, 235, 224, 0.2)",
    description:
      "Responsive, accessible interfaces that stay fast, with route-level code splitting, lazy loading, and smooth animation.",
    skills: [
      { name: "React", highlight: true },
      { name: "Next.js (App Router)", highlight: true },
      { name: "Tailwind CSS", highlight: true },
      { name: "Vite" },
      { name: "React Router" },
      { name: "Framer Motion" },
      { name: "SWR" },
      { name: "Shadcn UI" },
    ],
    usedIn: ["NK Enterprises", "ProResume AI", "Reel Food", "This site"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    iconName: "Server",
    accentColor: "#D45476",
    spotlightColor: "rgba(212, 84, 118, 0.25)",
    description:
      "REST APIs, background workers, auth and payments, built with retries, timeouts and fallbacks from the first version.",
    skills: [
      { name: "Node.js", highlight: true },
      { name: "Express", highlight: true },
      { name: "REST API design", highlight: true },
      { name: "BullMQ job queues", highlight: true },
      { name: "JWT & HTTP-only cookies" },
      { name: "OAuth 2.0 (Google, Slack)" },
      { name: "Zod validation" },
      { name: "Razorpay payments" },
    ],
    usedIn: ["OutSkill", "NK Enterprises", "Reel Food", "ProResume AI"],
  },
  {
    id: "databases",
    title: "Databases & Search",
    iconName: "Database",
    accentColor: "#B23A5B",
    spotlightColor: "rgba(178, 58, 91, 0.25)",
    description:
      "Relational and document data models, Redis for queues and rate limits, and Elasticsearch for full-text search.",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "MongoDB", highlight: true },
      { name: "Redis", highlight: true },
      { name: "Prisma ORM", highlight: true },
      { name: "Mongoose" },
      { name: "Elasticsearch" },
      { name: "Indexing & query design" },
    ],
    usedIn: ["OutSkill", "NK Enterprises", "Reel Food"],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    iconName: "Sparkles",
    accentColor: "#F5EBE0",
    spotlightColor: "rgba(245, 235, 224, 0.2)",
    description:
      "LLMs behind deterministic logic for reliable product features, plus classical ML for regression and forecasting.",
    skills: [
      { name: "LLM APIs (Gemini, OpenAI)", highlight: true },
      { name: "Structured JSON prompting", highlight: true },
      { name: "Scikit-learn", highlight: true },
      { name: "XGBoost" },
      { name: "Optuna" },
      { name: "Pandas & NumPy" },
      { name: "Matplotlib" },
    ],
    usedIn: ["ProResume AI", "YES Bank Forecasting"],
  },
  {
    id: "tools",
    title: "Testing, DevOps & Tools",
    iconName: "Wrench",
    accentColor: "#D45476",
    spotlightColor: "rgba(212, 84, 118, 0.25)",
    description:
      "Automated tests that run in CI, containerised local infrastructure, and managed cloud deployments.",
    skills: [
      { name: "Jest", highlight: true },
      { name: "Vitest", highlight: true },
      { name: "GitHub Actions CI", highlight: true },
      { name: "Docker & Compose", highlight: true },
      { name: "Supertest" },
      { name: "Git & GitHub" },
      { name: "Vercel & Render" },
      { name: "Cloudinary & ImageKit" },
      { name: "Postman" },
    ],
    usedIn: ["NK Enterprises", "OutSkill"],
  },
];
