export type ProjectCategory = "All" | "Full-Stack" | "AI" | "Backend";

/**
 * Roadmap items are features being added to a project.
 * "building" items show in a low-key "Next Up" list at the end of the
 * project modal; flip one to "shipped" when it is done and it moves into
 * the "Engineering Details" list.
 */
export type RoadmapStatus = "building" | "shipped";

export interface RoadmapItem {
  text: string;
  status: RoadmapStatus;
}

export interface KeyHighlight {
  /** Short headline, 2–5 words. */
  title: string;
  /** One or two sentences: what was built and why it matters. */
  detail: string;
}

export interface GalleryImage {
  src: string;
  label: string;
  /** "contain" for tall or phone-sized shots that must not be cropped. */
  fit?: "cover" | "contain";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  /** Where the project came from, e.g. "Client project · Internship". */
  context: string;
  oneLiner: string;
  /** The problem the project solves, in plain language. */
  problem: string;
  description: string;
  category: "Full-Stack" | "AI" | "Backend";
  filterCategories: ("Full-Stack" | "AI" | "Backend")[];
  metric: string;
  metricLabel: string;
  /** The top 2–3 implemented achievements, shown first and most prominently. */
  keyHighlights: KeyHighlight[];
  /** Further implemented engineering details, shown after the highlights. */
  bullets: string[];
  techStack: string[];
  roadmap?: RoadmapItem[];
  image: string;
  /** Screenshots for the modal's image switcher; the first should match `image`. */
  gallery?: GalleryImage[];
  imageFit?: "cover" | "contain";
  links: {
    live?: string;
    github?: string;
  };
  featured: boolean;
  accentColor: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "outskill",
    title: "OutSkill Mailer",
    subtitle: "Scheduled Bulk Email Platform with a Background Job Queue",
    context: "Personal project",
    oneLiner:
      "Schedules bulk email campaigns and sends them from a separate BullMQ worker, with retries, per-sender hourly limits, crash recovery, and Slack alerts.",
    problem:
      "Sending thousands of scheduled emails straight from a web server is fragile. Slow mail servers block requests, providers throttle senders who send too fast, and a single crash can silently lose emails or send them twice.",
    description:
      "OutSkill moves all sending into the background. A Next.js dashboard lets users upload a recipient list and schedule a campaign. An Express API stores each email in PostgreSQL and queues it in Redis, and a standalone BullMQ worker delivers it. Because the API never sends mail itself, it stays fast, and the API and worker can be scaled separately.",
    category: "Backend",
    filterCategories: ["Backend", "Full-Stack"],
    metric: "1,000 Jobs",
    metricLabel: "Load-tested at 15 concurrency",
    keyHighlights: [
      {
        title: "Crash-safe job queue",
        detail:
          "Every job gets a deterministic ID tied to its database row, and on startup the worker re-queues anything missing from Redis. A Redis restart loses no emails and sends none twice.",
      },
      {
        title: "Rate limits that delay, not fail",
        detail:
          "Each sender is capped at 100 emails an hour with an atomic Redis counter. Over-limit jobs are pushed to the next hour instead of failing, and the team gets a Slack alert.",
      },
      {
        title: "Search with a fallback",
        detail:
          "Email logs are searchable through Elasticsearch, and if the cluster goes down the API switches to an indexed PostgreSQL query, so search keeps working.",
      },
    ],
    bullets: [
      "Load-tested 1,000 queued emails across 3 senders at a concurrency of 15, with 3 retry attempts and exponential backoff (1s → 2s → 4s) for temporary failures.",
      "Pluggable delivery layer (Gmail API over OAuth 2.0, Resend, or Nodemailer SMTP), so the mail provider can change without touching the worker.",
      "Slack OAuth v2 workspace connection, Zod-validated environment config, a centralized Express error handler, and a Bull Board admin view of the queue.",
      "Next.js 14 dashboard with Google sign-in (NextAuth), CSV/TXT recipient upload with staggered send times, and scheduled/sent/failed tables that refresh every 5 seconds.",
    ],
    roadmap: [
      {
        text: "Sliding-window rate limiter as an atomic Redis Lua script, enforced per sender and per recipient domain.",
        status: "building",
      },
      {
        text: "Dead-letter queue for emails that exhaust every retry, with failure reasons and one-click replay from the dashboard.",
        status: "building",
      },
      {
        text: "Prometheus metrics (queue depth, throughput, failure rate, job latency) with a Grafana dashboard.",
        status: "building",
      },
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "BullMQ",
      "Redis",
      "PostgreSQL",
      "Prisma ORM",
      "Elasticsearch",
      "Next.js 14",
      "NextAuth",
      "Slack OAuth 2.0",
      "Zod",
      "Docker Compose",
    ],
    image: "/projects/outskill-landing.png",
    gallery: [
      { src: "/projects/outskill-landing.png", label: "Landing & live queue" },
      { src: "/projects/outskill-workflow.png", label: "Draft to delivered" },
      { src: "/projects/outskill-rate-limits.png", label: "Per-sender rate limits" },
    ],
    imageFit: "cover",
    links: {
      live: "https://outskill-app-frontend.vercel.app/",
      github: "https://github.com/SanketManav9620/Outskill-app",
    },
    featured: true,
    accentColor: "#B23A5B",
  },
  {
    id: "proresume-ai",
    title: "ProResume AI",
    subtitle: "LLM-Powered Resume Scorer & Job Matcher",
    context: "Personal project",
    oneLiner:
      "Upload a PDF resume and get a 100-point score, skill gaps, an ATS readability check, a salary band, and live LinkedIn openings matched to your profile.",
    problem:
      "Job seekers can't tell how their resume reads to screening software or what to fix first. LLMs can read a resume well, but they're inconsistent at scoring it: the same file can get different numbers, and a slow API can stall the whole page.",
    description:
      "ProResume AI extracts the text from an uploaded PDF, has Google Gemini grade it against a fixed rubric, and returns a nine-section report: score, category breakdown, ATS checks, skill gaps, a ranked action plan, matching roles, a salary band, written feedback, and live job openings. Most of the engineering went into making AI output dependable enough to present as a score.",
    category: "AI",
    filterCategories: ["AI", "Full-Stack"],
    metric: "100-Pt Score",
    metricLabel: "5 weighted categories",
    keyHighlights: [
      {
        title: "Rubric-based scoring",
        detail:
          "Gemini rates each area; code then scales those ratings into a fixed rubric (Skills 25, Experience 25, Achievements 20, Format 15, Education 15). The headline number is computed by code, not written by the model, so scores stay comparable between resumes.",
      },
      {
        title: "Survives AI rate limits",
        detail:
          "If a model returns 429 or is unavailable, the service automatically retries across 4 Gemini models before giving up, so users rarely see an error.",
      },
      {
        title: "Never blocked by a slow dependency",
        detail:
          "Live LinkedIn job matching runs against a 5-second timeout and returns an empty list instead of holding up the resume analysis.",
      },
    ],
    bullets: [
      "Prompts Gemini to return strict, schema-shaped JSON only, with no conversational filler, so the response can be parsed reliably.",
      "Privacy by design: PDFs up to 5 MB are parsed entirely in memory (Multer memoryStorage + pdf-parse), never written to disk, and no account is needed.",
      "Job matches are filtered by the candidate's matched roles, region, and experience level.",
      "React 18 + Vite dashboard with category breakdown, ATS parse checks, a ranked action roadmap, a salary band, and a client-side report export.",
    ],
    roadmap: [
      {
        text: "Zod schema validation on every LLM response, with an automatic corrective re-prompt when the output is malformed.",
        status: "building",
      },
      {
        text: "Report streamed to the browser section by section over Server-Sent Events.",
        status: "building",
      },
    ],
    techStack: [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "pdf-parse",
      "Multer",
      "Tailwind CSS",
    ],
    image: "/projects/proresume-score.png",
    gallery: [
      { src: "/projects/proresume-score.png", label: "Score breakdown" },
      { src: "/projects/proresume-ats-salary.png", label: "ATS, salary & fixes" },
      { src: "/projects/proresume-upload.png", label: "Resume upload" },
    ],
    imageFit: "cover",
    links: {
      live: "https://proresume-ai-wine.vercel.app/",
      github: "https://github.com/SanketManav9620/Proresume-AI",
    },
    featured: true,
    accentColor: "#D45476",
  },
  {
    id: "reel-food",
    title: "Reel Food",
    subtitle: "Short-Video Food Discovery Platform for Diners & Kitchens",
    context: "Personal project",
    oneLiner:
      "A Reels-style feed of short dish videos from local kitchens, with likes, saves, store pages, and a partner dashboard where restaurants upload their own reels.",
    problem:
      "Menus are static text and stock photos, so diners can't see what they're actually ordering. Small kitchens have no simple way to show their food the way short-video apps do.",
    description:
      "Reel Food is a two-sided MERN app. Diners scroll a vertical video feed, like and save dishes, and open a kitchen's store page. Restaurant partners have their own accounts and upload dish videos linked to menu items. Visitors can browse without signing up and are asked to log in only when they like or save a dish.",
    category: "Full-Stack",
    filterCategories: ["Full-Stack"],
    metric: "17 APIs",
    metricLabel: "REST endpoints, 2 user roles",
    keyHighlights: [
      {
        title: "Smooth mobile reels feed",
        detail:
          "A full-screen vertical feed built on CSS scroll-snap, with metadata-only video preloading, so swiping stays smooth without downloading every video up front.",
      },
      {
        title: "Two-sided platform",
        detail:
          "Separate diner and restaurant-partner accounts, authenticated with JWTs in HTTP-only cookies and Bcrypt hashing, with route-level middleware for each role.",
      },
      {
        title: "Publishing tools for kitchens",
        detail:
          "Partners upload dish videos through Multer to the ImageKit CDN, and each reel is linked to a menu item with a price and description.",
      },
    ],
    bullets: [
      "17 REST endpoints on Express 5 + MongoDB (Mongoose) covering auth, the feed, partner menus, and like/save interactions.",
      "Helmet security headers, request logging, and environment-based API configuration for local and cloud deployments.",
      "Guest-first UX: the feed and store pages are public, and a contextual sign-in prompt appears only when a visitor tries to like or save.",
      "Dedicated Liked and Saved collections so diners can come back to dishes later.",
    ],
    roadmap: [
      {
        text: "Cart and checkout with Razorpay (test mode) and an order lifecycle: placed → preparing → out for delivery → delivered.",
        status: "building",
      },
      {
        text: "Infinite feed with cursor-based pagination and IntersectionObserver lazy loading.",
        status: "building",
      },
    ],
    techStack: [
      "React 19",
      "Vite",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Bcrypt",
      "ImageKit",
    ],
    image: "/projects/reel-food-home.png",
    gallery: [
      { src: "/projects/reel-food-home.png", label: "Landing page" },
      { src: "/projects/reel-food-feed.png", label: "Reels feed" },
      { src: "/projects/reel-food-store.png", label: "Kitchen menu page" },
    ],
    imageFit: "cover",
    links: {
      live: "https://reel-style-foodordering-app.vercel.app/",
      github: "https://github.com/SanketManav9620/Reel-style-foodorderingApp",
    },
    featured: true,
    accentColor: "#F5EBE0",
  },
  {
    id: "nk-enterprises",
    title: "NK Enterprises",
    subtitle: "Live Baby-Care E-Commerce Store for a Retail Client",
    context: "Client project · Internship",
    oneLiner:
      "A production MERN storefront that took an offline baby-care shop online, with Razorpay and cash-on-delivery checkout, an admin panel, and CI-run tests.",
    problem:
      "A local baby-care shop sold only over the counter. It needed online ordering and payments without adding manual work for a small team that also runs the physical store.",
    description:
      "Built during my internship and live at nkenterprises.store. Customers browse and filter products, manage a cart and wishlist, apply coupons, and pay with Razorpay or cash on delivery. The owner runs products, stock, categories, and order fulfilment from an admin dashboard. React 19 on Vercel, an Express API on Render, MongoDB Atlas, and Cloudinary for product images.",
    category: "Full-Stack",
    filterCategories: ["Full-Stack"],
    metric: "+40%",
    metricLabel: "Order-processing efficiency",
    keyHighlights: [
      {
        title: "Live for a real client",
        detail:
          "Shipped to production at nkenterprises.store, taking the shop's first online orders, with the frontend, API, and database deployed on separate managed services.",
      },
      {
        title: "Payments verified on the server",
        detail:
          "Razorpay payments are confirmed with an HMAC-SHA256 signature check before an order is accepted, with a cash-on-delivery fallback and per-item stock checks.",
      },
      {
        title: "Admin panel: +40% efficiency",
        detail:
          "Revenue and order overview, product and category management with image upload, and a placed → packed → shipped → delivered pipeline improved order-processing efficiency by 40%.",
      },
    ],
    bullets: [
      "Customer features: debounced search, filters by category, age group and price, product reviews, wishlist, coupon codes, saved addresses, and order history.",
      "1.5s initial load through React.lazy route splitting and lazy-loaded images; per-page titles and meta tags with react-helmet-async, plus a sitemap and robots.txt.",
      "Jest + Supertest API tests against an in-memory MongoDB and Vitest + Testing Library UI tests (90%+ coverage on checkout and auth), run on every push by GitHub Actions.",
    ],
    roadmap: [
      {
        text: "Order creation and stock deduction in a single MongoDB transaction, so concurrent checkouts can never oversell the last unit.",
        status: "building",
      },
    ],
    techStack: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "Cloudinary",
      "Tailwind CSS",
      "Jest",
      "Vitest",
      "GitHub Actions",
    ],
    image: "/projects/nk-enterprises.png",
    gallery: [
      { src: "/projects/nk-enterprises.png", label: "Storefront & cart" },
      { src: "/projects/nk-enterprises-catalog.png", label: "Catalog & filters" },
      { src: "/projects/nk-enterprises-product.png", label: "Product page" },
    ],
    imageFit: "cover",
    links: {
      live: "https://nkenterprises.store",
      github: "https://github.com/SanketManav9620/NK-Enterprises",
    },
    featured: true,
    accentColor: "#E8D5C4",
  },
  {
    id: "yes-bank",
    title: "YES Bank Stock Forecasting",
    subtitle: "Regression Modelling on Monthly Stock Prices",
    context: "Training project · Winovation Services",
    oneLiner:
      "Predicts YES Bank's monthly closing price from 185 months of OHLC data, comparing linear baselines with SVR and XGBoost tuned by Optuna.",
    problem:
      "YES Bank's share price swung sharply over the years, and only 185 monthly records were available. The goal: find out how far a well-tuned model could beat a simple linear baseline at predicting the monthly close.",
    description:
      "An end-to-end regression study built during my AI/ML training at Winovation Services. It covers data cleaning, outlier analysis, and exploratory analysis, then compares models of increasing complexity against a linear-regression baseline and tunes the strongest with Bayesian hyperparameter search.",
    category: "AI",
    filterCategories: ["AI"],
    metric: "+41.7% R²",
    metricLabel: "Over linear baseline",
    keyHighlights: [
      {
        title: "+41.7% R² over the baseline",
        detail:
          "The tuned model improved R² by 41.7% and cut RMSE by 35.4% compared with plain linear regression.",
      },
      {
        title: "Fair model benchmark",
        detail:
          "Linear Regression, Ridge, SVR, and XGBoost compared on the same held-out split using MAE, RMSE, and R².",
      },
      {
        title: "Bayesian tuning with Optuna",
        detail:
          "Moved from GridSearchCV to Optuna's Bayesian search, which steers each trial using the results of earlier ones instead of trying every combination.",
      },
    ],
    bullets: [
      "EDA on 185 months of open/high/low/close prices (trend lines, distributions, box plots, and a correlation heatmap).",
      "Kept outliers that turned out to be real market events rather than bad data, so the model learns from what actually happened.",
      "Full workflow, model comparisons, and actual-vs-predicted plots documented in a reproducible Jupyter notebook.",
    ],
    roadmap: [
      {
        text: "Interactive Streamlit forecasting app, containerised with Docker and deployed with a public link.",
        status: "building",
      },
    ],
    techStack: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Optuna",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
    image: "/projects/yes-bank.png",
    gallery: [
      { src: "/projects/yes-bank.png", label: "EDA & box plots" },
      { src: "/projects/yes-bank-modeling.png", label: "Model comparison" },
    ],
    imageFit: "cover",
    links: {
      github: "https://github.com/SanketManav9620/YESBANK_project",
    },
    featured: false,
    accentColor: "#C44D6C",
  },
];
