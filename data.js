/* Content model for the portfolio. Grounded in github.com/romotosho10 repositories. */
window.PORTFOLIO = {
  profile: {
    name: "Raphael Omotosho",
    handle: "romotosho10",
    email: "romotosho10@gmail.com",
    github: "https://github.com/romotosho10",
    roles: ["software engineer", "systems designer", "solutions architect"],
    tagline: "I design and build systems so nobody gets paged at 3 AM."
  },

  /* ---------------- Stack ---------------- */
  stack: [
    {
      dir: "languages/",
      title: "Languages",
      note: "Used across repos, not just listed.",
      items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"]
    },
    {
      dir: "frontend/",
      title: "Frontend",
      note: "Interfaces that stay fast and readable.",
      items: ["React", "Vite", "Next.js", "Tailwind CSS", "Responsive UI", "Accessible markup"]
    },
    {
      dir: "backend/",
      title: "Backend & APIs",
      note: "Services, auth and money paths.",
      items: ["FastAPI", "REST APIs", "Prisma ORM", "Multi-tenant API keys", "Webhooks (Paystack)", "Background jobs (RQ)"]
    },
    {
      dir: "data/",
      title: "Data & messaging",
      note: "Where state lives and how events move.",
      items: ["PostgreSQL", "Redis", "Kafka / Redpanda", "Knowledge graphs", "Rule mining", "Versioned fingerprints"]
    },
    {
      dir: "infra/",
      title: "Infrastructure & delivery",
      note: "Packaged, shipped and observable.",
      items: ["Docker", "Docker Compose", "Kubernetes API", "GitOps / ArgoCD manifests", "Vercel", "Load testing"]
    },
    {
      dir: "architecture/",
      title: "Systems & architecture",
      note: "The lens I bring to every repo.",
      items: ["Event-driven design", "Multi-region & sharding", "Failure isolation", "Cost-aware scaling", "Privacy by design", "Trade-off analysis"]
    }
  ],

  /* ---------------- Repositories ---------------- */
  repos: [
    {
      id: "lid",
      name: "LID",
      title: "Learned Invariant Drift Detection",
      year: 2026,
      lang: "Python",
      langColor: "#6ea8fe",
      visibility: "public",
      category: "systems",
      featured: true,
      repo: "https://github.com/romotosho10/LID",
      live: null,
      tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "Docker", "Symbolic reasoning"],
      blurb: "Mines hidden business rules from historical data — like net = gross − refunds − discounts — then catches the moment they silently break. No machine learning required.",
      metrics: [
        ["100%", "rule support found on demo data"],
        ["O(k)", "online check cost per batch"],
        ["4", "stage drift pipeline"]
      ],
      detail: {
        overview: [
          "Monitors usually watch numbers. LID watches logic: it learns the arithmetic relationships between columns from historical batches, stores them as a versioned fingerprint, and checks every new batch with cheap vectorized math.",
          "Re-derivation is expensive, so it only runs when a rule actually fails — and only around the broken relationship. The result is a human-readable diff: 'net_revenue now needs − chargebacks'."
        ],
        highlights: [
          "Invariant classes: linear arithmetic, ratio bounds, functional dependency, monotonicity, sum-to-total.",
          "Mining is offline and periodic (sampled to 20k rows, correlation-pruned candidates); checking is online and O(k).",
          "SaaS architecture: API gateway with per-tenant X-API-Key auth → Redis job queue → worker pool → Postgres fingerprint store → alerting on violation.",
          "Fingerprints are versioned rows, so you can ask when a relationship started drifting, not just whether it is broken now.",
          "Ships with a FastAPI wrapper, docker-compose stack, synthetic demo data and a pytest suite."
        ],
        stack: ["Python", "FastAPI", "Redis + RQ", "PostgreSQL", "Docker Compose", "pytest"]
      }
    },
    {
      id: "geodetic",
      name: "geodetic-store",
      title: "Geodetic Store",
      year: 2026,
      lang: "TypeScript",
      langColor: "#5aa9e6",
      visibility: "private",
      category: "web",
      featured: true,
      repo: null,
      live: "https://geodetic-store.vercel.app",
      tags: ["Next.js", "TypeScript", "Prisma", "Tailwind", "Paystack", "Admin panel"],
      blurb: "A full e-commerce storefront for surveying instruments — real product photography, dark and cream themes, customer accounts, an admin panel and live Paystack checkout.",
      metrics: [
        ["3", "themes & storefront areas"],
        ["2", "signed payment paths"],
        ["1", "deploy on Vercel"]
      ],
      detail: {
        overview: [
          "Geodetic Store is a production-shaped shop for surveying instruments: total stations, GNSS receivers, drones, levels and accessories. The private repo holds the full Next.js App Router application, Prisma schema and seed data.",
          "Money is handled on the server. The cart total is re-priced by an API route, checkout creates a Paystack transaction, and a signed webhook moves the order into its paid state."
        ],
        highlights: [
          "Storefront: category and brand pages, product search, compare, quote requests, cart and checkout.",
          "Accounts: register, sign in, sign out, saved address; sessions handled in API routes.",
          "Payments: server-side /api/cart/price, /api/checkout and a signature-checked Paystack webhook.",
          "Admin panel behind its own login for products and orders.",
          "Real instrument catalogue with seeded photos, prices and specs; light 'cream' and dark themes."
        ],
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Paystack", "Vercel"]
      }
    },
    {
      id: "earlai",
      name: "earlai-adtc-2026",
      title: "EARL AI — team collaboration",
      year: 2026,
      lang: "Python",
      langColor: "#6ea8fe",
      visibility: "collaboration",
      owner: "OOfae",
      category: "health",
      featured: true,
      repo: "https://github.com/OOfae/earlai-adtc-2026",
      live: null,
      tags: ["Python", "Knowledge graph", "Clinical DSS", "Pidgin NLP", "Offline", "ADTC 2026"],
      blurb: "Offline clinical decision support for Nigerian health workers. It understands Pidgin, answers from official NSTG 2022 guidelines and runs on a 2 GB machine with zero network.",
      metrics: [
        ["270", "clinical conditions"],
        ["890", "drugs indexed"],
        ["1ms", "average graph query"],
        ["18MB", "RAM for the graph"]
      ],
      detail: {
        overview: [
          "Built with a team for ADTC 2026. In rural Nigeria one doctor serves about 2,500 people, and community health extension workers often work without instant access to current guidelines — while 75 million+ Nigerians speak Pidgin.",
          "EARL AI closes that gap with a deterministic clinical reasoning engine: every answer cites the Nigerian Standard Treatment Guidelines, and the LLM is only a fallback for complex cases."
        ],
        highlights: [
          "Pipeline: Pidgin normalizer → knowledge graph → clinical reasoner → Pidgin reformulator.",
          "Routing by query type: graph answers in ~1 ms, DocReader (Go) drug interactions in < 5 ms, LLM fallback 2–5 s.",
          "Zero hallucination by construction — doses and treatments come from the guideline graph, with red-flag detection and referral alerts.",
          "Shaped for the real world: offline, 18 MB graph, works on a 2 GB machine."
        ],
        stack: ["Python", "Go DocReader", "Knowledge graph", "Pidgin NLP", "LLM fallback"]
      }
    },
    {
      id: "nexa",
      name: "nexa-core-engine",
      title: "NEXA Core Engine",
      year: 2026,
      lang: "JavaScript · Python",
      langColor: "#f7df1e",
      visibility: "public",
      category: "health",
      featured: false,
      repo: "https://github.com/romotosho10/nexa-core-engine",
      live: "https://nexa-core-engine.vercel.app",
      tags: ["React", "Vite", "FastAPI", "Docker", "Privacy", "SDK"],
      blurb: "Decoupled clinical-intelligence engine, privacy-scrubbing gateway and stakeholder sandbox for NEX-Health.",
      detail: {
        overview: [
          "NEXA splits the clinical brain from the product surface. A React + Vite stakeholder sandbox drives a standalone engine (nexaCore.js), while a Python FastAPI cloud engine handles the privacy-critical path.",
          "The Python service scrubs personal data before anything else happens: Nigerian phone numbers, emails, government IDs and names are redacted and tagged with a zero-data-retention session marker."
        ],
        highlights: [
          "Stakeholder sandbox — an interactive React sandbox that makes the engine tangible for non-technical reviewers.",
          "Decoupled engine — clinical logic ships as an importable SDK instead of being tangled into UI code.",
          "Privacy gateway — regex-based PII scrubbing in FastAPI with typed vitals payloads (Pydantic) and CORS for the sandbox.",
          "Container-ready: Dockerfile for the cloud API; live preview on Vercel."
        ],
        stack: ["JavaScript", "React", "Vite", "Python", "FastAPI", "Pydantic", "Docker"]
      }
    },
    {
      id: "platform",
      name: "Developer-platform-control-plane",
      title: "Developer Platform Control Plane",
      year: 2026,
      lang: "TypeScript",
      langColor: "#5aa9e6",
      visibility: "public",
      category: "systems",
      featured: false,
      repo: "https://github.com/romotosho10/Developer-platform-control-plane",
      live: null,
      tags: ["TypeScript", "Kubernetes", "GitOps", "ArgoCD", "REST API", "Dashboard"],
      blurb: "An internal developer platform that turns a service request into GitOps manifests, promotes it from dev to prod and tracks the rollout — no ops ticket needed.",
      detail: {
        overview: [
          "An internal developer platform (IDP) for GitOps-driven microservice deployments. Developers register a service, the control plane generates the Kubernetes and ArgoCD manifests, and every change is tracked in git.",
          "A small TypeScript API layer sits in front of a Kubernetes client, with a real-time dashboard for deployment status."
        ],
        highlights: [
          "Service catalog: register and manage microservices from one place.",
          "GitOps generator: emits ArgoCD application manifests automatically.",
          "Environment promotion: dev → staging → prod with rolling updates (zero-downtime by design).",
          "Self-service dashboard for live deployment status; the README reports an 80% cut in deployment time and 100% GitOps compliance for the workflow it targets.",
          "API examples documented in TESTING.md."
        ],
        stack: ["TypeScript", "Node.js", "Kubernetes client", "ArgoCD manifests", "REST API", "HTML dashboard"]
      }
    },
    {
      id: "mrp",
      name: "Multi-Region-Payment-Simulator",
      title: "PayStream — Multi-Region Lab",
      year: 2026,
      lang: "HTML · Docker",
      langColor: "#ff7a59",
      visibility: "public",
      category: "systems",
      featured: false,
      repo: "https://github.com/romotosho10/Multi-Region-Payment-Simulator",
      live: null,
      tags: ["Kafka / Redpanda", "PostgreSQL", "Sharding", "Load testing", "Observability"],
      blurb: "Simulates payment traffic across three regional Postgres clusters fed by a Kafka cluster — and measures throughput and latency instead of guessing.",
      metrics: [
        ["8,450", "events/sec measured"],
        ["12ms", "p50 latency"],
        ["45ms", "p99 latency"],
        ["0.00%", "error rate"]
      ],
      detail: {
        overview: [
          "A distributed-systems lab in the shape of a payment processor. The design targets 100K events/sec; the local benchmark drives 10,000 events through it and records the result.",
          "Read the numbers as a lab measurement, not a production claim: 8,450 evt/s sustained, 12 ms p50, 45 ms p99, zero errors over a 12.4 s run."
        ],
        highlights: [
          "Three regional clusters (US-EAST-1, EU-WEST-1, APAC-SOUTH) with a primary + replica PostgreSQL shard per region.",
          "Kafka (Redpanda) cluster with 3 brokers, 9 partitions and replication factor 3.",
          "Load generator for sustained TPS plus live metrics for throughput and latency tracking.",
          "Documented benchmark table comparing results with targets."
        ],
        stack: ["Redpanda / Kafka", "PostgreSQL", "Docker Compose", "Load generator", "Observability"]
      }
    },
    {
      id: "paystream",
      name: "paystream-simulator",
      title: "PayStream Simulator",
      year: 2026,
      lang: "HTML",
      langColor: "#ff7a59",
      visibility: "public",
      category: "systems",
      featured: false,
      repo: "https://github.com/romotosho10/paystream-simulator",
      live: null,
      tags: ["Kafka", "PostgreSQL", "Docker Compose", "Browser demo"],
      blurb: "The browser demo and docker-compose lab for the Kafka + PostgreSQL payment stream. Tested with 10K events at 8,450 evt/s and 12 ms p50.",
      detail: {
        overview: [
          "A compact companion to the multi-region lab: open index.html for the in-browser stream demo, or bring up the full stack with docker-compose.",
          "It is the quickest way to see the payment event flow without provisioning a cluster."
        ],
        highlights: [
          "Zero-install demo: open index.html and watch the stream.",
          "Full local infrastructure from one docker-compose command.",
          "Reported benchmark: 10K events, 8,450 evt/s throughput, 12 ms p50."
        ],
        stack: ["HTML", "JavaScript", "Docker Compose", "Kafka", "PostgreSQL"]
      }
    },
    {
      id: "otaku",
      name: "otaku-vault",
      title: "Otaku Vault",
      year: 2026,
      lang: "Next.js · TypeScript",
      langColor: "#4df0a5",
      visibility: "public",
      category: "web",
      featured: false,
      repo: "https://github.com/romotosho10/otaku-vault",
      live: "https://otaku-vault-phi.vercel.app",
      tags: ["Next.js", "React", "Tailwind", "Live voting", "Community", "Events"],
      blurb: "Anime and fandom society platform for Benin City, Edo State — live voting, events, a fiction hub and an executive console.",
      detail: {
        overview: [
          "A community product with a real audience: a Next.js MVP for an anime and fandom society in Benin City. Members vote live, follow events, read and post fiction, and organisers run the society from an exec console.",
          "It is my most complete public web app — real pages, real data model and a live Vercel deployment."
        ],
        highlights: [
          "Live voting flow for society polls and awards.",
          "Events hub and a fiction library.",
          "Executive console for admins.",
          "App Router structure with a db layer, components and a deployment guide (DEPLOY.md)."
        ],
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"]
      }
    },
    {
      id: "nexhealth",
      name: "NEX-HEALTH",
      title: "NEX-Health Preview",
      year: 2026,
      lang: "JavaScript",
      langColor: "#f7df1e",
      visibility: "public",
      category: "health",
      featured: false,
      repo: "https://github.com/romotosho10/NEX-HEALTH",
      live: "https://nex-health-delta.vercel.app",
      tags: ["React", "Vite", "Drug interaction checks", "UI", "Medication safety"],
      blurb: "Interactive front-end preview for NEX-Health: a medication-safety checker that flags drug interactions — for example a QT alert for Lonart DS + Ciprofloxacin.",
      detail: {
        overview: [
          "The user-facing arm of the NEX-Health work. It holds a drug catalogue and an interaction checker; pick two medicines and it surfaces the alert level with context.",
          "It is a preview build (React + Vite), live on Vercel, and the interface the NEXA engine was built to power."
        ],
        highlights: [
          "Drug catalogue with interaction rules.",
          "Alert output with severity context, including QT prolongation warnings.",
          "Fast Vite build with a clean component structure and a custom shield logo."
        ],
        stack: ["React", "Vite", "JavaScript", "Oxlint", "Vercel"]
      }
    },
    {
      id: "ely",
      name: "teaching-Ely-config",
      title: "teaching-Ely-config",
      year: 2026,
      lang: "Config",
      langColor: "#8195a0",
      visibility: "public",
      category: "sandbox",
      featured: false,
      repo: "https://github.com/romotosho10/teaching-Ely-config",
      live: null,
      tags: ["Scratchpad", "Config", "Experiment"],
      blurb: "A tiny scratchpad repo kept for configuration experiments. Included here because I promised to show every repo — not every repo is a product.",
      detail: {
        overview: [
          "An honest one: this is a small experimental config repo. It has no README and no big story.",
          "I keep it public and listed here because a real portfolio should reflect the real account — products next to scratchpads."
        ],
        highlights: [
          "Small config experiment.",
          "No production dependencies."
        ],
        stack: ["Config"]
      }
    },
    {
      id: "portfolio",
      name: "raphaelomotosho.github.io-",
      title: "This site",
      year: 2026,
      lang: "HTML · CSS · JS",
      langColor: "#ff5a4f",
      visibility: "public",
      category: "web",
      featured: false,
      repo: "https://github.com/romotosho10/raphaelomotosho.github.io-",
      live: null,
      tags: ["Static site", "Canvas", "SVG animation", "Accessibility", "Vercel"],
      blurb: "The page you are reading. A CLI-style portfolio with live architecture diagrams, a working terminal and a repo explorer — built with zero frameworks.",
      detail: {
        overview: [
          "The second life of this repo: the old static portfolio was replaced by an interactive operator console. Everything is plain HTML, CSS and JavaScript — no build step, no framework, instant deploys.",
          "All repo content is data-driven from data.js, so adding a new project is one object."
        ],
        highlights: [
          "Typing terminal with a command interpreter (help, ls, cd, open, cat, theme, sudo hire-me).",
          "Animated system graph and live feed in the hero; animated flow diagrams in the case studies.",
          "Respects prefers-reduced-motion and keyboard navigation; command palette on ⌘K or /.",
          "Deployed as a static site on Vercel."
        ],
        stack: ["HTML", "CSS", "JavaScript", "Canvas", "SVG", "Vercel"]
      }
    }
  ],

  /* ---------------- Case studies ---------------- */
  cases: [
    {
      id: "lid",
      repo: "lid",
      label: "LID",
      title: "Catch logic drift without slowing the pipeline",
      problem: "Dashboards and statistical monitors notice when a number moves. They stay silent when a business rule quietly changes — like chargebacks being added to a payout formula. LID needed to detect that on every batch, at scale, cheaply.",
      flow: [
        { label: "Historical batches", sub: "training data", tag: "offline" },
        { label: "Invariant miner", sub: "finds arithmetic rules", tag: "offline" },
        { label: "Fingerprint", sub: "versioned JSON → Postgres", tag: "state" },
        { label: "Violation checker", sub: "O(k) vectorized math", tag: "online" },
        { label: "Symbolic re-deriver", sub: "runs only on failure", tag: "on failure" },
        { label: "Diff explainer", sub: "human-readable alert", tag: "output" }
      ],
      decisions: [
        ["Split expensive from cheap", "Mining is periodic and sampled; checking is a pure-arithmetic pass that can run on thousands of tables per batch."],
        ["Re-derive only what broke", "The symbolic search runs around the specific failed relationship, not the whole table."],
        ["Queue instead of inline work", "An API gateway puts jobs on Redis; a worker pool scales independently and retries without asking the client to re-upload."],
        ["Version the truth", "Fingerprints and violations are rows in Postgres, so drift history survives a re-mine."]
      ],
      tradeoff: "More moving parts than a single script — gateway, queue, worker, database — but each part now fails, retries and scales on its own.",
      stack: ["Python", "FastAPI", "Redis + RQ", "PostgreSQL", "Docker"]
    },
    {
      id: "earlai",
      repo: "earlai",
      label: "EARL AI",
      title: "1 ms clinical answers, offline, in Pidgin",
      problem: "Rural Nigerian health workers need guideline-correct treatment advice fast, often without internet. A general-purpose LLM is too slow, needs the network and can invent a drug dose. The system had to be right, fast and local.",
      flow: [
        { label: "Pidgin input", sub: "\"my pikin get hot body\"", tag: "input" },
        { label: "Normalizer", sub: "Pidgin → clean English", tag: "nlp" },
        { label: "Knowledge graph", sub: "270 conditions · 890 drugs", tag: "18 MB" },
        { label: "Router", sub: "graph 1 ms · DocReader <5 ms · LLM 2–5 s", tag: "dispatch" },
        { label: "Clinical reasoner", sub: "severity · red flags · referral", tag: "logic" },
        { label: "Pidgin answer", sub: "dose + NSTG 2022 source", tag: "output" }
      ],
      decisions: [
        ["Answers come from guidelines, not guesses", "Every treatment and dose is read from a graph built from NSTG 2022 — zero hallucination by construction."],
        ["Route by query type", "Common conditions hit the 1 ms graph, drug interactions go to a Go DocReader, and the LLM is only a fallback for complex cases."],
        ["Optimise for the hardware that exists", "An 18 MB graph runs offline on a 2 GB machine — no GPU, no internet."],
        ["Speak the user's language", "The normalizer and reformulator keep the whole exchange in Pidgin, matching how patients actually describe symptoms."]
      ],
      tradeoff: "A curated graph covers fewer edge cases than a general model — but for the 90% of routine queries it is faster, deterministic and auditable.",
      stack: ["Python", "Knowledge graph", "Go DocReader", "Pidgin NLP", "LLM fallback"]
    },
    {
      id: "geodetic",
      repo: "geodetic",
      label: "Geodetic Store",
      title: "A storefront where the server owns the money",
      problem: "Selling surveying instruments online means real prices, real stock and real payments. The browser cannot be trusted with totals, and a payment webhook can arrive twice. The store had to be simple to browse and strict underneath.",
      flow: [
        { label: "Next.js storefront", sub: "catalogue · search · compare", tag: "client" },
        { label: "API routes", sub: "auth · cart · quote · search", tag: "server" },
        { label: "Prisma → PostgreSQL", sub: "products · users · orders", tag: "state" },
        { label: "Paystack checkout", sub: "transaction initialised", tag: "payments" },
        { label: "Signed webhook", sub: "verifies and updates order", tag: "callback" },
        { label: "Admin panel", sub: "catalogue & orders", tag: "ops" }
      ],
      decisions: [
        ["Server-side pricing", "/api/cart/price recomputes totals on the server so a tampered client price never reaches checkout."],
        ["Webhook as the source of truth", "Payment state changes through a signature-checked Paystack webhook, not a browser redirect."],
        ["One codebase, clear areas", "Storefront, account and admin live in one Next.js app with App Router boundaries and shared Prisma models."],
        ["Real catalogue, real photos", "The store ships with seeded instrument data and photography, so the UI is tested against real content."]
      ],
      tradeoff: "A single Next.js app is easy to deploy and reason about; if traffic grows, the catalogue and checkout routes are already separated by area and can scale independently.",
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Paystack", "Tailwind CSS"]
    }
  ]
};
