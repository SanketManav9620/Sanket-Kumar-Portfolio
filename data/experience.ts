/**
 * Career timeline, newest first. The Experience section renders these in order.
 *
 * emphasis:
 * - "featured": full card with bullets, metric counters, skills and links
 * - "standard": medium card (summary, a few bullets, small metrics, skills),
 *   about half the height of a featured card; used for training
 * - "compact": short card with a one-paragraph summary (used for education
 *   and the "now" status)
 */

export type TimelineKind = "now" | "role" | "training" | "education";

export interface TimelineMetric {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface TimelineLink {
  label: string;
  href: string;
  kind: "live" | "github";
}

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  emphasis: "featured" | "standard" | "compact";
  period: string;
  title: string;
  org: string;
  /** Short context line, e.g. "Internship · Retail e-commerce". */
  orgNote?: string;
  summary: string;
  bullets?: string[];
  metrics?: TimelineMetric[];
  skills?: string[];
  links?: TimelineLink[];
}

export const experienceData: TimelineEntry[] = [
  {
    id: "now",
    kind: "now",
    emphasis: "compact",
    period: "Now · 2026 – 27",
    title: "Final-year B.Tech CSE",
    org: "Bhagwan Parshuram Institute of Technology",
    orgNote: "Open to SDE & full-stack roles · 2027",
    summary:
      "Finishing my degree while taking my projects further: a dead-letter queue and Prometheus metrics for OutSkill, schema-validated AI output for ProResume AI, and cart and checkout for Reel Food.",
  },
  {
    id: "nk-enterprises",
    kind: "role",
    emphasis: "featured",
    period: "Jun – Aug 2026",
    title: "Full-Stack Developer Intern",
    org: "NK Enterprises",
    orgNote: "Internship · Retail e-commerce · Delhi",
    summary:
      "Took a local baby-care shop online. I designed, built and shipped nkenterprises.store, which now takes the store's online orders and payments.",
    bullets: [
      "Built the MERN storefront end to end: catalogue with search and filters, cart, wishlist, coupons and order history.",
      "Integrated Razorpay with server-side signature verification, a cash-on-delivery fallback and a stock check on every order.",
      "Built the admin dashboard with a placed → shipped → delivered order pipeline, improving order-processing efficiency by 40%.",
      "Cut initial load to 1.5s with code splitting and lazy-loaded images, and wrote API and UI tests (90%+ coverage on checkout and auth) that run in GitHub Actions.",
    ],
    metrics: [
      { value: 40, prefix: "+", suffix: "%", label: "Order-processing efficiency" },
      { value: 1.5, decimals: 1, suffix: "s", label: "Initial page load" },
      { value: 90, suffix: "%+", label: "Coverage on checkout & auth" },
    ],
    skills: [
      "React 19",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay",
      "Cloudinary",
      "Jest",
      "Vitest",
      "GitHub Actions",
    ],
    links: [
      { label: "Live store", href: "https://nkenterprises.store", kind: "live" },
      {
        label: "Repository",
        href: "https://github.com/SanketManav9620/NK-Enterprises",
        kind: "github",
      },
    ],
  },
  {
    id: "winovation-services",
    kind: "training",
    emphasis: "standard",
    period: "May – Jul 2025",
    title: "AI/ML Industry Training",
    org: "Winovation Services Pvt. Ltd.",
    orgNote: "Training programme",
    summary:
      "Where my Python and machine-learning foundations come from: a hands-on programme covering the full workflow from raw data to a tuned model.",
    bullets: [
      "Practised the full ML workflow in Python: cleaning, EDA, feature selection, regression models and clustering.",
      "Final project: forecast YES Bank's monthly closing price, benchmarking Linear, Ridge, SVR and XGBoost tuned with Optuna.",
    ],
    metrics: [
      { value: 41.7, decimals: 1, prefix: "+", suffix: "%", label: "R² vs linear baseline" },
      { value: 35.4, decimals: 1, prefix: "−", suffix: "%", label: "RMSE vs linear baseline" },
    ],
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Optuna"],
    links: [
      {
        label: "Final project",
        href: "https://github.com/SanketManav9620/YESBANK_project",
        kind: "github",
      },
    ],
  },
  {
    id: "bpit-start",
    kind: "education",
    emphasis: "compact",
    period: "2023",
    title: "Started B.Tech in Computer Science",
    org: "Bhagwan Parshuram Institute of Technology",
    orgNote: "Delhi",
    summary:
      "Started with C++ and data structures. Since then: 400+ DSA problems solved on LeetCode and GeeksforGeeks and a 9.05 CGPA, alongside building full-stack projects.",
  },
];

/** Short, evidence-backed strengths shown under the timeline. */
export const strengthsData: { title: string; detail: string }[] = [
  {
    title: "Ships to production",
    detail: "A live client store with real payments, not just local demos.",
  },
  {
    title: "Designs for failure",
    detail: "Retries, fallbacks, timeouts and crash recovery are built into my projects.",
  },
  {
    title: "Tests and automates",
    detail: "API and UI test suites that run in CI on every push.",
  },
];
