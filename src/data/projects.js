/** @import { ProjectItem } from '../types/projects.js' */

/** @type {ProjectItem[]} */

const projects = [
  {
    id: "ezluga",
    name: "EZLuga",
    description:
      "Peer-to-peer equipment rental marketplace for Portugal — tools, machinery and event gear — built end to end as a side project: Go API, React storefront, staff admin panel and documentation site.",
    brief:
      "Peer-to-peer equipment rental marketplace for Portugal, built end to end and in pre-launch: Go API on Fly.io, React storefront on Cloudflare Pages and a staff admin panel. Developed with Claude Code.",
    repoUrl: null,
    demoUrl: "https://ezluga.pt",
    technologies: ["Go", "PostgreSQL", "Redis", "React", "TypeScript", "Tailwind CSS", "Docker", "Fly.io", "Cloudflare", "Claude Code"],
    responsibilities: [
      "Built a Go (Echo + pgx) REST API with RS256 JWT authentication, TOTP multi-factor auth, listings and search, contact requests and notifications, plus a separate admin database for staff tooling.",
      "Built the React + TypeScript + Tailwind storefront and a separate staff admin panel, covered by Vitest unit tests and automated accessibility checks.",
      "Containerised the API and deploy it to Fly.io from tagged releases, with database migrations run as part of the release and an API → admin → site release order that keeps already-deployed clients working.",
      "Host the storefront on Cloudflare Pages, deployed by a GitHub Actions workflow gated on published releases, with Pages Functions for dynamic sitemaps, a Cloudflare Worker that serves correct Open Graph tags to social-media crawlers, and R2 for snapshots of the legal documents.",
      "Instrumented the API with Prometheus metrics and Sentry, and documented architecture, endpoints and decisions in a Docusaurus site.",
      "Develop with Claude Code: a CLAUDE.md in each of the three application repos plus 61 path-scoped rule files encode architecture, release and testing rules, so every session starts with the same conventions.",
      "Wrote guardrails for AI-assisted work: production releases need explicit approval, production SQL is read-only, and integration tests refuse to run against a database that isn't clearly a test one.",
    ],
    outcomes: [
      "Delivered a multi-service platform (API, public site, admin panel, docs) deployed to production and currently in pre-launch.",
      "Shipped a Claude-powered rental assistant on top of it — see the ZE dos Alugueres project below.",
    ],
  },
  {
    id: "ezluga-ze-assistant",
    name: "ZE dos Alugueres — AI Rental Assistant",
    description:
      "Conversational assistant for the EZLuga marketplace, powered by Claude. It asks a few guided questions, recommends the kind of equipment a job needs, finds real listings and drafts the enquiry email — it never sends anything on the visitor's behalf.",
    brief:
      "Claude-powered rental assistant for EZLuga, in preview: Claude Haiku (Anthropic Go SDK) in a tool-use loop over a knowledge base, the live listing search and an email drafter, streamed over SSE, with a hard daily spend cap.",
    repoUrl: null,
    demoUrl: "https://atdatahub.pt",
    technologies: ["Claude API", "Anthropic SDK", "Go", "Server-Sent Events", "React", "TypeScript"],
    responsibilities: [
      "Integrated Claude Haiku through the Anthropic Go SDK with a tool-use loop over three tools: an equipment knowledge base, the marketplace's existing listing search, and an email drafter.",
      "Streamed answers to a React chat widget over Server-Sent Events; scripted the opening questions in the browser so the model is first called only after the last answer.",
      "Built cost and abuse controls: a hard daily spend cap, a bounded number of model calls and searches per request, per-client rate limits and a per-user daily message limit.",
      "Designed for privacy and safety: conversation state stays in the browser (the server stores no message text), the assistant only sees listings a visitor could see, and it degrades cleanly — without an API key the endpoint answers 503 and the rest of the API is unaffected.",
      "Generated the equipment knowledge base with Claude and web search, behind a human-approval step: only entries a person has marked as approved are ever shown to the assistant.",
      "Added usage and interaction analytics with an admin report, and a preview mode that limits access to a list of accounts before a wider rollout.",
    ],
    outcomes: [
      "Running in preview with a restricted audience ahead of a public launch.",
      "Gave visitors a guided path from \"what do I need for this job?\" to a drafted enquiry, built on listings that already exist rather than invented ones.",
    ],
  },
  {
    id: "at-data-hub",
    name: "AT Data Hub",
    description:
      "Full-stack web portal that automates the retrieval and aggregation of tax data from Portugal's AT Portal for accounting professionals — eliminating hours of repetitive manual work per client per month.",
    brief:
      "Automates tax-data retrieval from Portugal's AT Portal for accounting firms (est. 3–4 hours saved per client per month): Go + Playwright backend, React front end, Next.js back office on Cloudflare Workers; cloud or on-prem.",
    repoUrl: null,
    demoUrl: null,
    technologies: ["React", "Next.js", "Go", "Postgres", "Playwright", "Tailwind CSS", "Docker", "Cloudflare Workers"],
    responsibilities: [
      "Designed and implemented a Go backend with a Playwright-based headless browser to automate secure, authenticated AT Portal data retrieval.",
      "Built a React + Tailwind CSS frontend with role-based access, clean data tables, and export capabilities.",
      "Designed the Postgres schema with automated nightly sync jobs to keep data fresh without manual intervention.",
      "Containerised the full stack with Docker Compose for portable, reproducible local and production deployments.",
      "Built a Next.js 16 (App Router) back office for platform administrators, deployed to Cloudflare Workers with the OpenNext adapter: server-side data fetching, a minimal backend-for-frontend that keeps tokens in httpOnly cookies, and Zod-validated API contracts.",
      "Designed two delivery models from the same codebase: a cloud edition (front ends on Cloudflare Workers; Go API and workers prepared for Fly.io with Supabase Postgres) and an on-prem edition (Docker images, nginx and an installer with a setup wizard).",
    ],
    outcomes: [
      "Reduced per-client manual data-entry time by an estimated 3–4 hours per month for accounting professionals.",
      "Delivered a multi-user SaaS-ready portal with audit logging and secure credential handling.",
      "Built a fully automated data pipeline replacing error-prone copy-paste workflows.",
      "Packaged the platform to run either as a cloud service or as a self-hosted on-prem installation.",
    ],
  },
  {
    id: "portfolio-website",
    name: "Personal Portfolio Website",
    description:
      "This site — a performant, accessible single-page application built with React and Vite, featuring a print-ready CV export, dynamic project filtering, and a responsive design optimised for recruiters and clients.",
    repoUrl: "https://github.com/kabenz/portfolio",
    demoUrl: null,
    technologies: ["React", "Vite", "JavaScript", "CSS"],
    responsibilities: [
      "Architected a component-driven React SPA with client-side routing and data-driven content (no CMS needed).",
      "Built a print-optimised /cv page that the deploy renders into a downloadable PDF with headless Chrome, failing the build if the CV runs past two A4 pages.",
      "Built a dynamic project filter and responsive card grid that adapts from mobile to widescreen.",
      "Optimised the Vite build pipeline for fast Time to Interactive and minimal bundle size.",
    ],
    outcomes: [
      "Achieved a publicly accessible, SEO-friendly portfolio that doubles as a printable CV.",
      "Zero external runtime dependencies — pure React + CSS, resulting in a lightweight and fast experience.",
    ],
  },
];

export default projects;
