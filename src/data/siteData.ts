export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  startingPrice: string;
  description: string;
  iconName: string;
  useCases: string[];
  deliverables: string[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  badge: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  location: string;
  category: "Digital Marketing" | "AI Automation" | "Web Development" | "E-Commerce";
  description: string;
  challenge: string;
  solution: string;
  techStack: string[];
  results: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  timeline: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  updatedDate: string;
  isoPublishedDate: string;
  isoUpdatedDate: string;
  readTime: string;
  tags: string[];
  quickAnswer: string;
  content: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    title: "Autonomous AI Agents & WhatsApp Bots",
    description:
      "24/7 bilingual (English & Urdu/Roman Urdu) WhatsApp and web AI assistants that qualify leads, check catalogs, and confirm COD orders automatically.",
    badge: "From PKR 25,000",
  },
  {
    number: "02",
    title: "Performance Meta & Google Ads",
    description:
      "Data-driven Facebook, Instagram, and Google Search campaigns with server-side Meta CAPI and call/WhatsApp conversion tracking.",
    badge: "From PKR 20,000/mo",
  },
  {
    number: "03",
    title: "n8n Workflow Automation",
    description:
      "Self-hosted or cloud n8n pipelines connecting your website, CRM, Google Sheets, couriers (TCS/Leopards/Trax), and payment alerts without per-task Zapier fees.",
    badge: "From PKR 15,000",
  },
  {
    number: "04",
    title: "Sub-Second Next.js Web & E-Commerce",
    description:
      "Custom mobile-first websites and COD e-commerce stores built on Next.js static architecture for fast 4G loading in Karachi and $0 serverless compute bills.",
    badge: "From PKR 25,000",
  },
  {
    number: "05",
    title: "Business Process & Conversion Audits",
    description:
      "Mapping operational bottlenecks, manual reconciliation, and checkout friction to deploy practical automation that saves daily team hours.",
    badge: "From PKR 35,000",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-agents",
    slug: "ai-automation-karachi",
    title: "AI Agent & WhatsApp Bot Development",
    tagline: "Autonomous bilingual assistants that qualify leads and confirm orders 24/7.",
    startingPrice: "From PKR 25,000 setup",
    description:
      "We engineer dedicated AI agents powered by modern LLMs, tool-calling schemas, and WhatsApp Cloud API. From Urdu/English WhatsApp sales bots to internal knowledge assistants, our systems handle concrete operational tasks with strict business guardrails.",
    iconName: "Bot",
    useCases: [
      "24/7 WhatsApp sales and customer support in English, Urdu & Roman Urdu",
      "Automated lead qualification, booking, and instant CRM/Google Sheets logging",
      "Product catalog lookup and Cash on Delivery (COD) order confirmation",
    ],
    deliverables: [
      "Custom system prompt with business guardrails & verified knowledge base",
      "Official WhatsApp Cloud API / Webhook & n8n integration",
      "Conversation logging and instant human-agent escalation trigger",
    ],
  },
  {
    id: "digital-marketing",
    slug: "meta-ads-karachi",
    title: "Performance Meta & Google Ads",
    tagline: "Targeted advertising funnels built for measurable leads and ROAS in Karachi.",
    startingPrice: "From PKR 20,000/mo",
    description:
      "We plan, launch, and manage Meta (Facebook & Instagram) and Google Ads campaigns tailored for Karachi and international markets. Every campaign is backed by server-side Meta Conversions API (CAPI) and Google Tag Manager tracking — ad spend goes directly to Meta/Google.",
    iconName: "TrendingUp",
    useCases: [
      "E-commerce product scaling with Click-to-WhatsApp & website purchase funnels",
      "Local Karachi B2B & service lead generation (clinics, real estate, B2B)",
      "Dynamic retargeting campaigns for abandoned carts and unconfirmed leads",
    ],
    deliverables: [
      "Ad account audit, Karachi audience targeting, and competitor creative research",
      "Server-side Meta CAPI and Google Ads call/WhatsApp conversion tracking",
      "Ad copy, creative testing briefs, and transparent weekly performance reports",
    ],
  },
  {
    id: "n8n-automation",
    slug: "n8n-automation-karachi",
    title: "n8n Workflow Automation",
    tagline: "Connect your tools into reliable pipelines without per-task SaaS bloat.",
    startingPrice: "From PKR 15,000",
    description:
      "We build and manage production-grade n8n automation pipelines on self-hosted VPS or cloud infrastructure. Connect your forms, WhatsApp, CRM, Google Sheets, couriers, and email alerts into automated triggers with error handling.",
    iconName: "Workflow",
    useCases: [
      "E-commerce order sync to courier APIs (TCS, Leopards, Trax) & Google Sheets",
      "Instant PDF invoice generation and automated WhatsApp status notifications",
      "Real-time Meta/Google lead alerts sent directly to sales teams on WhatsApp",
    ],
    deliverables: [
      "Production n8n JSON workflow architecture on your own server or cloud",
      "Webhook security, data deduplication, and automatic retry error handlers",
      "Full documentation and recorded team walkthrough with 100% workflow ownership",
    ],
  },
  {
    id: "web-development",
    slug: "web-development-karachi",
    title: "Next.js Web & E-Commerce Development",
    tagline: "Sub-second, mobile-first websites and COD stores built for ad conversions.",
    startingPrice: "From PKR 25,000",
    description:
      "We custom-build ultra-fast websites and e-commerce storefronts using Next.js, TypeScript, and Tailwind CSS (as well as WooCommerce where preferred). Engineered to load fast on local Pakistani 4G connections with zero monthly serverless fees.",
    iconName: "Code2",
    useCases: [
      "Fast company websites and high-converting landing pages for paid ads",
      "Custom e-commerce stores with Cash on Delivery (COD) & JazzCash/EasyPaisa",
      "Searchable B2B product catalogs with instant WhatsApp quote requests",
    ],
    deliverables: [
      "Mobile-first responsive UI tuned for Core Web Vitals and SEO schema",
      "Supabase database integration with Row-Level Security (RLS) if needed",
      "Zero-compute static deployment on Cloudflare Pages or Vercel",
    ],
  },
  {
    id: "process-automation",
    slug: "business-process-automation-karachi",
    title: "Business Process Automation (BPA)",
    tagline: "Eliminate manual data entry, spreadsheet bottlenecks, and human errors.",
    startingPrice: "From PKR 35,000",
    description:
      "We map your day-to-day Karachi operations step by step, pinpoint where staff spend hours copy-pasting between WhatsApp, Excel, couriers, and accounts, and replace repetitive steps with reliable automated pipelines.",
    iconName: "Cpu",
    useCases: [
      "Automated daily COD sales reconciliation and courier status tracking",
      "Payment verification workflows (Raast, JazzCash, EasyPaisa, bank transfer alerts)",
      "Automated client onboarding, appointment reminders, and invoice dispatch",
    ],
    deliverables: [
      "Operational workflow audit and system architecture diagram",
      "Custom API/webhook integrations and automated reporting dashboards",
      "Failure alerts and uptime monitoring safeguards",
    ],
  },
  {
    id: "growth-consulting",
    slug: "google-ads-karachi",
    title: "Google Ads & Growth Consulting",
    tagline: "Capture high-intent search buyers and get a clear 90-day roadmap.",
    startingPrice: "From PKR 22,000/mo",
    description:
      "Capture customers actively searching on Google in Karachi with Search and Performance Max campaigns, or book a focused strategy audit to decide whether paid ads, a WhatsApp AI bot, or workflow automation will move your revenue fastest.",
    iconName: "Compass",
    useCases: [
      "High-intent Google Search & Call-Only ads for Karachi service businesses",
      "Marketing funnel audit and ad spend waste reduction review",
      "Technology stack decision: n8n vs Make vs Zapier & AI feasibility",
    ],
    deliverables: [
      "Keyword intent mapping, negative keyword lists, and conversion tracking",
      "Actionable 90-day growth and automation roadmap with honest PKR estimates",
      "Direct 1-on-1 strategy session with founder Nadir Habib",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dana-groups",
    title: "Dana Groups",
    client: "Dana Groups Dubai",
    location: "Dubai, UAE",
    category: "AI Automation",
    description:
      "Architected digital web infrastructure and automated inquiry triage pipelines for a commercial business group operating across the UAE.",
    challenge:
      "Handling high volumes of international commercial inquiries across time zones without staffing a 24/7 manual intake desk.",
    solution:
      "Built an automated n8n inquiry qualification pipeline that validates commercial intent, logs structured records, and alerts senior managers immediately.",
    techStack: ["Next.js", "n8n Automation", "REST APIs", "Tailwind CSS"],
    results: "First-response routing cut to under 3 minutes with structured CRM logging.",
    metrics: [
      { label: "Inquiry Routing", value: "< 3 mins" },
      { label: "Availability", value: "24/7 Auto" },
      { label: "Manual Triage", value: "Eliminated" },
    ],
    deliverables: [
      "Custom Next.js commercial portal",
      "Automated n8n inquiry qualification & Slack/WhatsApp routing",
      "Structured CRM lead capture schema",
    ],
    timeline: "3 Weeks",
  },
  {
    id: "nivasa-builds",
    title: "Nivasa Builds",
    client: "Nivasa Builds",
    location: "Canada",
    category: "Digital Marketing",
    description:
      "Engineered a high-conversion property development portal and digital lead-capture funnel with server-side tracking.",
    challenge:
      "Presenting high-resolution residential architectural projects cleanly on mobile without slowing page loads or losing ad attribution.",
    solution:
      "Deployed a mobile-first static web platform paired with Meta CAPI event tracking, structured inquiry forms, and instant email alerts.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Meta CAPI Tracking"],
    results: "Sub-second mobile page loads and reliable lead attribution across Meta campaigns.",
    metrics: [
      { label: "Mobile Load", value: "< 1.0 sec" },
      { label: "Tracking", value: "Meta CAPI" },
      { label: "Compute Cost", value: "$0/mo" },
    ],
    deliverables: [
      "Mobile-first architectural showcase",
      "Server-side Meta Conversions API integration",
      "Automated lead confirmation pipeline",
    ],
    timeline: "2 Weeks",
  },
  {
    id: "ekglobal-capital",
    title: "Ehtesham / ekglobal Capital",
    client: "ekglobal Capital",
    location: "Pakistan",
    category: "Digital Marketing",
    description:
      "Developed advisory landing infrastructure and automated consultation booking workflows for private capital advisory.",
    challenge:
      "Advisory clients needed a discrete, friction-free slot booking experience without calendar clashes or manual WhatsApp back-and-forth.",
    solution:
      "Built a structured booking portal backed by Supabase and n8n to sync time slots, send WhatsApp confirmations, and tag CRM leads.",
    techStack: ["React", "Supabase", "n8n", "Tailwind CSS"],
    results: "Eliminated double-booked advisory slots and automated pre-call client confirmations.",
    metrics: [
      { label: "Slot Conflicts", value: "0" },
      { label: "Confirmations", value: "Automated" },
      { label: "Lead Capture", value: "CRM Synced" },
    ],
    deliverables: [
      "Private advisory landing page",
      "Time-zone aware consultation scheduler",
      "Automated WhatsApp & CRM notification flow",
    ],
    timeline: "2 Weeks",
  },
  {
    id: "imanis-collection",
    title: "Imani's Collection",
    client: "Imani's Fashion",
    location: "Pakistan",
    category: "E-Commerce",
    description:
      "Custom-coded, fast fashion e-commerce storefront with Cash on Delivery (COD) checkout and automated WhatsApp order confirmations.",
    challenge:
      "Previous slow store was taking 5+ seconds to load on Pakistani 4G mobile networks, causing Meta ad visitors to bounce before checkout.",
    solution:
      "Rebuilt the storefront on static Next.js architecture with Supabase cart persistence and direct WhatsApp COD order confirmation.",
    techStack: ["Next.js", "Tailwind CSS", "Supabase RLS", "WhatsApp API"],
    results: "Page load improved to ~0.6s on mobile with smoother WhatsApp COD order confirmation.",
    metrics: [
      { label: "Page Load", value: "~0.6 sec" },
      { label: "Checkout Flow", value: "COD + WA" },
      { label: "Hosting Bill", value: "$0 Compute" },
    ],
    deliverables: [
      "Custom Next.js fashion e-commerce storefront",
      "One-step COD checkout + WhatsApp confirmation",
      "Mobile-first product gallery optimization",
    ],
    timeline: "3 Weeks",
  },
  {
    id: "electricpartsonline",
    title: "ElectricPartsOnline.com",
    client: "ElectricPartsOnline",
    location: "Pakistan & Middle East",
    category: "Web Development",
    description:
      "Industrial B2B electrical components catalog with instant SKU search, technical spec sheets, and fast request-for-quote engine.",
    challenge:
      "Hosting and searching 2,000+ industrial SKUs without paying expensive monthly database query bills.",
    solution:
      "Engineered a pre-indexed static catalog with instant client-side SKU filtering and direct RFQ submission.",
    techStack: ["Next.js", "TypeScript", "Indexed Search", "Cloudflare Pages"],
    results: "Instant SKU search across 2,000+ industrial parts with zero monthly database egress fees.",
    metrics: [
      { label: "Catalog Size", value: "2,000+ SKUs" },
      { label: "Search Speed", value: "Instant" },
      { label: "DB Egress", value: "$0/mo" },
    ],
    deliverables: [
      "Static indexed catalog architecture",
      "Instant SKU & spec sheet filtering",
      "B2B Request-for-Quote (RFQ) workflow",
    ],
    timeline: "4 Weeks",
  },
  {
    id: "new-taj-palace",
    title: "New Taj Palace",
    client: "New Taj Palace",
    location: "Pakistan",
    category: "Digital Marketing",
    description:
      "Hospitality and banquet venue showcase with an interactive guest & menu estimator connected directly to venue managers on WhatsApp.",
    challenge:
      "Prospective event hosts needed transparent hall views, per-head package estimates, and quick date checks before visiting.",
    solution:
      "Created an interactive event quote calculator that formats guest count, menu tier, and event date straight into a WhatsApp inquiry.",
    techStack: ["React", "Tailwind CSS", "Interactive Estimator", "Vercel"],
    results: "Pre-qualified banquet inquiries arriving on WhatsApp with guest count and budget upfront.",
    metrics: [
      { label: "Lead Quality", value: "Pre-Qualified" },
      { label: "Quote Time", value: "Instant" },
      { label: "Booking Flow", value: "WhatsApp" },
    ],
    deliverables: [
      "Venue showcase & gallery",
      "Interactive per-head banquet estimator",
      "Direct WhatsApp manager routing",
    ],
    timeline: "2 Weeks",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "whatsapp-chatbot-cost-pakistan",
    title: "How Much Does a WhatsApp AI Chatbot Cost in Pakistan? (2026 PKR Guide)",
    metaTitle: "WhatsApp AI Chatbot Cost Pakistan (2026)",
    metaDescription:
      "Breakdown of WhatsApp AI chatbot prices in Pakistan: setup from PKR 25,000, monthly support & official Meta Cloud API conversation charges.",
    excerpt:
      "Complete PKR cost breakdown for a WhatsApp AI chatbot in Pakistan: setup fees, monthly maintenance, LLM API usage, and official Meta Cloud API conversation charges.",
    category: "AI Automation",
    publishedDate: "November 28, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-28",
    isoUpdatedDate: "2026-12-01",
    readTime: "7 min read",
    tags: ["WhatsApp Chatbot", "PKR Pricing", "Pakistan", "AI Agent"],
    quickAnswer:
      "In Pakistan, a reliable custom WhatsApp AI chatbot starts around PKR 25,000 one-time setup plus PKR 5,000/month for hosting and updates. Multi-workflow CRM/order bots cost PKR 55,000–120,000. Meta's official WhatsApp Cloud API per-message fees are paid separately directly to Meta.",
    content: [
      "Businesses across Karachi and Pakistan frequently ask why one agency quotes PKR 6,000 for a WhatsApp bot while another quotes PKR 350,000. The difference comes down to template auto-responders versus true LLM-powered AI agents connected to your inventory, CRM, and official WhatsApp Cloud API.",
      "Understanding the three separate cost layers—development setup, AI/server maintenance, and Meta's official per-message rates—prevents surprise monthly bills.",
    ],
    sections: [
      {
        heading: "1. PKR Pricing Tiers in Pakistan (2026 Market Breakdown)",
        paragraphs: [
          "Depending on whether you need a simple FAQ assistant or a full Cash-on-Delivery (COD) sales and CRM agent, pricing falls into three clear tiers:",
        ],
        table: {
          headers: ["Tier", "Typical PKR Setup", "Monthly Support", "What You Get"],
          rows: [
            [
              "Starter AI FAQ & Lead Bot",
              "PKR 25,000 – 35,000",
              "PKR 5,000/mo",
              "Bilingual (English + Urdu/Roman Urdu) answers, lead capture to Google Sheets, human handover",
            ],
            [
              "Sales, Booking & COD Order Bot",
              "PKR 55,000 – 95,000",
              "PKR 8,000 – 12,000/mo",
              "Product catalog lookup, COD order confirmation, n8n CRM/courier sync, appointment booking",
            ],
            [
              "Enterprise Multi-Agent + ERP",
              "PKR 120,000 – 250,000+",
              "PKR 15,000 – 25,000/mo",
              "Custom RAG over internal PDFs/ERP, multi-branch routing, automated invoicing & dashboards",
            ],
          ],
        },
      },
      {
        heading: "2. Meta WhatsApp Cloud API & LLM Costs (Paid Directly)",
        paragraphs: [
          "To avoid bans that happen with unofficial WhatsApp Web scripts, production bots run on the official Meta WhatsApp Cloud API. Customer-initiated service replies within a 24-hour window are free under Meta's service conversation rules, while business-initiated templates (marketing broadcasts or utility order alerts) are billed directly by Meta per message (~$0.0473 for marketing templates and ~$0.015 for utility in Pakistan, subject to Meta rate cards).",
          "LLM token usage (OpenAI / Claude / Gemini API) for a typical Karachi SME handling 50–150 chats/day generally costs PKR 1,500–4,500 per month when prompts and context caching are engineered cleanly.",
        ],
      },
      {
        heading: "3. Why Cheap PKR 6,000 Bots Usually Fail",
        paragraphs: [
          "Ultra-cheap bots typically rely on rigid keyword menus ('Reply 1 for Price') or unofficial QR-code browser tools that risk getting your business WhatsApp number banned. A properly engineered n8n + WhatsApp Cloud API agent understands Roman Urdu ('rate kya hai bhai?', 'DHA delivery kitne din me hogi?'), handles voice-note transcription if needed, and escalates seamlessly to your sales rep.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a basic WhatsApp AI chatbot cost in Karachi?",
        answer:
          "At Digizier, a starter custom WhatsApp AI chatbot built on the official Cloud API starts at PKR 25,000 one-time setup with PKR 5,000/month optional maintenance.",
      },
      {
        question: "Can the WhatsApp bot reply in Roman Urdu and English?",
        answer:
          "Yes. Our AI agents understand and respond naturally in English, Urdu script, and Roman Urdu tailored to Pakistani customer tone.",
      },
      {
        question: "Will my WhatsApp number get banned?",
        answer:
          "No, because we integrate via the official Meta WhatsApp Cloud API rather than unauthorized bulk-spam browser scripts.",
      },
    ],
    relatedServiceSlug: "whatsapp-ai-chatbot-karachi",
    relatedServiceLabel: "Explore WhatsApp AI Chatbot Karachi Service",
  },
  {
    slug: "website-cost-karachi",
    title: "How Much Does a Website Cost in Karachi? (2026 Transparent PKR Guide)",
    metaTitle: "Website Cost in Karachi (2026 PKR Guide)",
    metaDescription:
      "Realistic website prices in Karachi: landing pages from PKR 25,000, business sites PKR 45,000–75,000 & custom COD e-commerce builds.",
    excerpt:
      "Compare realistic website costs in Karachi across landing pages, corporate Next.js sites, and custom e-commerce stores—plus domain, hosting, and hidden cost traps.",
    category: "Web Architecture",
    publishedDate: "November 26, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-26",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["Website Cost", "Karachi", "Next.js", "Web Development"],
    quickAnswer:
      "A clean, mobile-first business landing page in Karachi starts at PKR 25,000. Full multi-page corporate websites built with Next.js range from PKR 45,000 to PKR 75,000, and custom e-commerce stores with COD and local payment gateways start from PKR 45,000–85,000.",
    content: [
      "If you ask five agencies in Karachi for a website quote, you'll hear numbers anywhere from PKR 15,000 to PKR 400,000. Knowing what you actually get at each price level helps you avoid slow template sites that burn your Meta and Google ad budget.",
    ],
    sections: [
      {
        heading: "1. Karachi Website Cost Table by Project Type",
        paragraphs: [
          "Here is what businesses in Karachi realistically pay for custom, fast-loading websites in 2026:",
        ],
        table: {
          headers: ["Website Type", "PKR Price Range", "Delivery", "Best For"],
          rows: [
            [
              "High-Converting Landing Page",
              "PKR 25,000 – 35,000",
              "5–7 days",
              "Meta/Google ad campaigns, single-service clinics, consultants",
            ],
            [
              "Business / Agency Website (6–10 Pages)",
              "PKR 45,000 – 75,000",
              "2–3 weeks",
              "Karachi SMEs, service providers, B2B firms needing Google SEO",
            ],
            [
              "Custom COD E-Commerce Store",
              "PKR 45,000 – 85,000",
              "2–4 weeks",
              "D2C brands selling in Pakistan with COD + JazzCash/EasyPaisa",
            ],
            [
              "Custom Web App / Portal (Next.js + Supabase)",
              "PKR 95,000+",
              "4–6 weeks",
              "Booking portals, B2B catalogs, client dashboards",
            ],
          ],
        },
      },
      {
        heading: "2. Domain & Hosting Costs in Pakistan",
        paragraphs: [
          "A .com domain costs roughly PKR 3,500–4,500/year, while a .pk domain is paid biennially (~PKR 3,500–4,200 for 2 years). With Digizier's static Next.js + Cloudflare/Vercel architecture, monthly serverless hosting bills are $0 for standard business traffic—saving you PKR 30,000–60,000/year in VPS costs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Website banwane ka Karachi me minimum rate kya hai?",
        answer:
          "Ek fast, mobile-first Next.js landing page PKR 25,000 se start hota hai, aur complete 6–10 page SEO-ready business website PKR 45,000–55,000 se shuru hoti hai.",
      },
      {
        question: "Do I own the website code and domain?",
        answer:
          "Yes. Domain, GitHub repository, and hosting accounts remain 100% under your ownership.",
      },
    ],
    relatedServiceSlug: "web-development-karachi",
    relatedServiceLabel: "See Web Development Karachi Packages",
  },
  {
    slug: "digital-marketing-cost-karachi",
    title: "How Much Does Digital Marketing Cost in Karachi? (Fee vs Ad Spend)",
    metaTitle: "Digital Marketing Cost in Karachi (PKR)",
    metaDescription:
      "Digital marketing agency retainers in Karachi: Meta Ads from PKR 20,000/mo, Google Ads from PKR 22,000/mo & how direct ad spend works.",
    excerpt:
      "Understand how digital marketing pricing works in Karachi: separating agency management fees from your direct Meta/Google ad budget.",
    category: "Digital Marketing",
    publishedDate: "November 25, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-25",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["Digital Marketing", "Karachi", "PKR Retainer", "ROAS"],
    quickAnswer:
      "Agency management retainers in Karachi typically start at PKR 20,000–35,000/month for Meta Ads and PKR 22,000–38,000/month for Google Ads. Your actual ad budget (PKR 30,000–150,000+/month) is paid directly to Meta or Google on your own card.",
    content: [
      "The biggest mistake Karachi businesses make when hiring a marketer is accepting a bundled quote where 'ad spend is included' without transparency. Always separate management fees from media spend so every rupee of ad spend is visible in your own Ad Manager.",
    ],
    sections: [
      {
        heading: "1. Management Fee vs Direct Ad Budget",
        paragraphs: [
          "You pay two separate components when running paid acquisition:",
        ],
        bullets: [
          "Agency Management Fee (PKR 20,000 – 55,000/mo): Covers strategy, Meta CAPI / Google Tag Manager tracking, ad copy, creative testing briefs, daily optimization, and reporting.",
          "Direct Ad Spend (Paid directly to Meta/Google): For Karachi local services or D2C testing, we recommend a minimum daily ad spend of PKR 1,000–2,000/day (PKR 30,000–60,000/month) so algorithms have enough conversion data.",
        ],
      },
      {
        heading: "2. Why Combining Paid Ads + WhatsApp AI Beats Ads Alone",
        paragraphs: [
          "Running ads without instant lead follow-up wastes 30–50% of clicks when prospects message at 11 PM and get no reply until noon the next day. Pairing Meta/Google Ads with a 24/7 WhatsApp AI bot maximizes ROI on the exact same ad budget.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is ad spend included in Digizier's PKR 20,000/mo retainer?",
        answer:
          "No. Ad spend is paid directly by you to Meta or Google from your own ad account for 100% transparency.",
      },
      {
        question: "What is the minimum recommended ad budget in Karachi?",
        answer:
          "We recommend starting with at least PKR 30,000–50,000/month in ad spend so Meta or Google has enough data to optimize leads or purchases.",
      },
    ],
    relatedServiceSlug: "meta-ads-karachi",
    relatedServiceLabel: "View Meta Ads Karachi Service",
  },
  {
    slug: "meta-ads-management-cost-pakistan",
    title: "Meta Ads Management Cost in Pakistan + Why CAPI Tracking Matters",
    metaTitle: "Meta Ads Management Cost Pakistan (2026)",
    metaDescription:
      "Meta (Facebook & Instagram) Ads management fees in Pakistan (from PKR 20,000/mo), minimum ad spend, and why server-side CAPI boosts ROAS.",
    excerpt:
      "Realistic Meta Ads management fees in Pakistan (from PKR 20,000/mo), recommended ad budgets, and why server-side Conversions API improves ROAS.",
    category: "Digital Marketing",
    publishedDate: "November 22, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-22",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["Meta Ads", "Facebook Ads", "CAPI", "Pakistan"],
    quickAnswer:
      "Professional Meta (Facebook & Instagram) Ads management in Pakistan starts around PKR 20,000–35,000/month, excluding ad spend. Server-side Meta Conversions API (CAPI) setup should be included to prevent iOS/browser tracking loss.",
    content: [
      "Meta Ads remain the highest-volume customer acquisition channel for Karachi e-commerce brands, clinics, restaurants, and service businesses. However, rising CPMs mean poor tracking and weak creatives quickly drain budgets.",
    ],
    sections: [
      {
        heading: "1. Typical Meta Ads Packages in Pakistan",
        paragraphs: [
          "Here is how Digizier structures transparent Meta Ads retainers:",
        ],
        table: {
          headers: ["Package", "Monthly Fee", "Recommended Ad Spend", "Includes"],
          rows: [
            [
              "Starter Lead / Click-to-WhatsApp",
              "PKR 20,000/mo",
              "PKR 30,000 – 75,000/mo",
              "Pixel + CAPI check, 2 campaign structures, weekly optimization, Karachi area targeting",
            ],
            [
              "E-Commerce Growth & Retargeting",
              "PKR 35,000/mo",
              "PKR 80,000 – 300,000+/mo",
              "Full-funnel prospecting + dynamic retargeting, creative hook testing, ROAS reporting",
            ],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "Do you handle Click-to-WhatsApp Meta Ads?",
        answer:
          "Yes—and we can connect them directly to an automated WhatsApp AI sales bot to qualify buyers instantly.",
      },
      {
        question: "Do I keep access to my Meta Business Manager and Pixel?",
        answer:
          "Always. Campaigns run inside your own Meta Business Manager so you retain 100% of your pixel data and audience history.",
      },
    ],
    relatedServiceSlug: "meta-ads-karachi",
    relatedServiceLabel: "See Meta Ads Karachi Details",
  },
  {
    slug: "google-ads-management-cost-pakistan",
    title: "Google Ads Management Cost in Pakistan: Search vs Performance Max",
    metaTitle: "Google Ads Management Cost Pakistan (PKR)",
    metaDescription:
      "Breakdown of Google Ads management fees in Pakistan (from PKR 22,000/mo), Search vs PMax campaigns & conversion tracking for Karachi.",
    excerpt:
      "Learn what Google Ads management costs in Pakistan, when to choose Search vs Performance Max, and how proper negative keywords cut wasted clicks.",
    category: "Digital Marketing",
    publishedDate: "November 20, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-20",
    isoUpdatedDate: "2026-12-01",
    readTime: "5 min read",
    tags: ["Google Ads", "PPC Karachi", "Search Ads", "Pakistan"],
    quickAnswer:
      "Google Ads management in Pakistan typically costs PKR 22,000–38,000/month (plus your direct Google ad spend). High-intent Search campaigns targeting Karachi areas like DHA, Clifton, and Gulshan usually outperform broad Performance Max for B2B and local services.",
    content: [
      "Unlike social ads where you interrupt someone's feed, Google Search Ads capture buyers at the exact moment they search for your service in Karachi. Without strict negative keywords and location settings, however, Google spends your budget on irrelevant clicks across the country.",
    ],
    sections: [
      {
        heading: "1. Search Ads vs Performance Max in Karachi",
        paragraphs: [
          "For service businesses (clinics, B2B, agencies, real estate), exact and phrase-match Search campaigns with call and WhatsApp conversion tracking deliver the cleanest lead quality. Performance Max works best once your account already has verified conversion history.",
          "At Digizier, we separate branded searches from non-branded service intent so you never overpay for clicks from people already searching your business name, and we lock geo-targeting to 'Presence: People in or regularly in Karachi' instead of broad worldwide interest.",
        ],
      },
      {
        heading: "2. Management Fee vs Google Ad Budget",
        paragraphs: [
          "Starter Search & Call management starts at PKR 22,000/month, while multi-campaign Search + Performance Max is PKR 38,000/month. Recommended minimum direct Google spend starts around PKR 35,000/month depending on CPCs in your niche.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does Google Ads management cost at Digizier?",
        answer:
          "Our Google Ads Search & Lead Management starts at PKR 22,000/month, with multi-campaign Search + PMax scaling at PKR 38,000/month (ad spend paid directly to Google).",
      },
    ],
    relatedServiceSlug: "google-ads-karachi",
    relatedServiceLabel: "View Google Ads Karachi Service",
  },
  {
    slug: "ai-agent-development-cost-pakistan",
    title: "AI Agent Development Cost in Pakistan: Starter Workflows to Custom RAG",
    metaTitle: "AI Agent Development Cost Pakistan (PKR)",
    metaDescription:
      "AI agent development cost in Pakistan: single workflow agents from PKR 25,000, CRM agents PKR 55,000+ & enterprise RAG automation.",
    excerpt:
      "Explore realistic PKR pricing for building tool-calling AI agents in Pakistan—and how to distinguish real automation agents from basic chat widgets.",
    category: "AI Automation",
    publishedDate: "November 18, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-18",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["AI Agents", "Pakistan", "n8n", "RAG"],
    quickAnswer:
      "In Pakistan, single-channel AI agent setups start from PKR 25,000–45,000, multi-workflow CRM and booking AI agents run PKR 55,000–120,000, and full enterprise RAG + ERP agents start from PKR 120,000+.",
    content: [
      "An AI agent is not just a prompt wrapped around ChatGPT. A production AI agent reads your live inventory or pricing database, checks appointment availability, writes qualified leads to your CRM, and triggers automated notifications—all with strict rules so it never invents discounts or policies.",
    ],
    sections: [
      {
        heading: "1. Cost Factors in Building a Business AI Agent",
        paragraphs: [
          "Pricing depends on three engineering factors: number of tool integrations (CRM, Google Sheets, couriers, calendar), knowledge base complexity (structured database vs unstructured PDFs), and channels (WhatsApp, web chat, Instagram DM).",
          "By running orchestration in self-hosted n8n and billing LLM API tokens directly to your OpenAI/Claude/Gemini key, Karachi companies avoid expensive per-seat SaaS markups while retaining 100% ownership of prompts and logs.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between a chatbot and an AI agent?",
        answer:
          "A basic chatbot only replies with text. An AI agent uses tool-calling (via n8n or APIs) to perform real actions—booking slots, checking stock, logging orders, and escalating edge cases.",
      },
    ],
    relatedServiceSlug: "ai-automation-karachi",
    relatedServiceLabel: "Explore AI Automation Karachi",
  },
  {
    slug: "whatsapp-automation-karachi-guide",
    title: "How to Automate Your Business with WhatsApp in Karachi (Step-by-Step)",
    metaTitle: "WhatsApp Automation Guide Karachi (2026)",
    metaDescription:
      "Step-by-step guide to automating WhatsApp sales, COD order confirmation & CRM lead logging in Karachi via WhatsApp Cloud API + n8n.",
    excerpt:
      "Practical architecture for Karachi businesses: connecting Click-to-WhatsApp Meta ads to an AI bot, COD confirmation, and dispatch Google Sheets.",
    category: "AI Automation",
    publishedDate: "November 15, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-15",
    isoUpdatedDate: "2026-12-01",
    readTime: "7 min read",
    tags: ["WhatsApp Automation", "Karachi", "COD", "n8n"],
    quickAnswer:
      "To automate WhatsApp in Karachi reliably: (1) Set up official WhatsApp Cloud API on a dedicated business number, (2) connect incoming webhooks to n8n + an LLM agent trained on your catalog/FAQs, and (3) auto-log confirmed leads or COD orders into Google Sheets, CRM, or courier APIs.",
    content: [
      "In Karachi, over 80% of local D2C and service buyers prefer messaging on WhatsApp before placing an order or booking a visit. Manual replies mean lost evening leads and delayed COD confirmations.",
    ],
    sections: [
      {
        heading: "1. The 4-Step Karachi WhatsApp Automation Stack",
        paragraphs: [
          "Here is the exact pipeline we deploy for e-commerce brands and clinics in Karachi:",
        ],
        bullets: [
          "Step 1 — Traffic Trigger: Meta Click-to-WhatsApp Ad or website WhatsApp CTA.",
          "Step 2 — Instant Bilingual AI Triage: Replies within 3 seconds in Urdu, Roman Urdu, or English.",
          "Step 3 — Data Capture & Verification: Collects name, Karachi area/address, product/service choice, and confirms intent.",
          "Step 4 — Dispatch & CRM Sync: n8n pushes verified records to Google Sheets, courier portal, or notifies your human closer.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I still jump into the chat manually whenever I want?",
        answer:
          "Yes. Our workflows support instant human takeover triggers so your team can step in anytime for high-ticket or custom negotiations.",
      },
    ],
    relatedServiceSlug: "whatsapp-ai-chatbot-karachi",
    relatedServiceLabel: "Get WhatsApp Automation Setup",
  },
  {
    slug: "n8n-vs-zapier-pakistan",
    title: "n8n vs Zapier in Pakistan: Cost Comparison & Self-Hosted Automation Guide",
    metaTitle: "n8n vs Zapier Cost Comparison Pakistan",
    metaDescription:
      "Why Pakistani companies switch from Zapier to self-hosted n8n: unlimited executions, PKR savings & local WhatsApp/courier integrations.",
    excerpt:
      "Compare Zapier per-task pricing in USD against self-hosted n8n on a low-cost VPS—see how growing Pakistani teams save 70–90% on automation.",
    category: "Business Automation",
    publishedDate: "September 24, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-09-24",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["n8n", "Zapier Alternative", "Pakistan", "Automation"],
    quickAnswer:
      "For Pakistani businesses processing thousands of WhatsApp messages, leads, or COD orders monthly, Zapier costs $70–$300+/month (PKR 20,000–85,000+) due to per-task billing. Self-hosted n8n runs unlimited workflows on a ~PKR 2,000–3,500/month VPS with full data privacy.",
    content: [
      "Per-task pricing models in USD punish businesses as they scale. Every WhatsApp reply, order check, and CRM update counts as separate Zapier tasks, causing monthly bills to jump unpredictably.",
    ],
    sections: [
      {
        heading: "1. Monthly Cost Comparison (USD vs PKR Reality)",
        paragraphs: [
          "See how 50,000 automated tasks per month compare between Zapier, Make, and self-hosted n8n:",
        ],
        table: {
          headers: ["Platform", "Approx. Cost at 50k Ops/Mo", "Data Ownership", "AI & Custom Code"],
          rows: [
            ["Zapier", "$299+/mo (~PKR 83,000+)", "Third-party cloud", "Limited / Paid add-ons"],
            ["Make.com", "$59–$99/mo (~PKR 16,500–27,500)", "Third-party cloud", "Moderate"],
            ["Self-Hosted n8n", "$5–$12 VPS (~PKR 1,500–3,500)", "100% Your Server", "Full JS/Python, native AI Agent nodes"],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "How much does Digizier charge to set up n8n workflows?",
        answer:
          "Single production n8n workflows start from PKR 15,000 one-time, and full self-hosted multi-pipeline setups start from PKR 45,000.",
      },
    ],
    relatedServiceSlug: "n8n-automation-karachi",
    relatedServiceLabel: "View n8n Automation Karachi Service",
  },
  {
    slug: "scale-ecommerce-meta-ads-whatsapp-pakistan",
    title: "How to Scale E-Commerce Sales in Pakistan with Meta Ads & WhatsApp AI Bots",
    metaTitle: "Scale E-Commerce: Meta Ads & WhatsApp AI",
    metaDescription:
      "How Pakistani D2C brands combine Meta Click-to-WhatsApp ads with 24/7 AI bots to lower CPA, verify COD addresses & cut courier returns.",
    excerpt:
      "Why sending Meta ad traffic into a slow checkout loses sales—and how a hybrid Web + WhatsApp AI funnel improves COD confirmation in Pakistan.",
    category: "Digital Marketing",
    publishedDate: "October 20, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-10-20",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["Meta Ads", "WhatsApp AI", "E-Commerce", "COD Pakistan"],
    quickAnswer:
      "Pairing Meta Ads (with server-side CAPI) and a 24/7 WhatsApp AI confirmation bot cuts Cash-on-Delivery (COD) fake orders and captures hesitant mobile buyers who prefer chatting before paying.",
    content: [
      "In Pakistan's e-commerce market, sending paid traffic to a slow store creates high bounce rates and unconfirmed Cash on Delivery (COD) orders. Buyers want quick answers on sizing, fabric, delivery charges, and Karachi same-day/next-day shipping.",
      "Connecting Meta Click-to-WhatsApp ads and fast Next.js landing pages to an automated AI agent resolves questions in seconds and verifies phone numbers and addresses before dispatch.",
    ],
    sections: [
      {
        heading: "1. Cutting RTO (Return-to-Origin) with Automated WhatsApp Confirmation",
        paragraphs: [
          "When an order is placed on your storefront, an n8n workflow can automatically send a polite WhatsApp confirmation message asking the buyer to tap 'Confirm Order'. Confirmed orders move to TCS/Leopards/Trax dispatch automatically, while unconfirmed orders are flagged before you waste courier charges.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can this work alongside my existing WooCommerce or custom store?",
        answer:
          "Yes. n8n connects via webhooks to custom Next.js storefronts, WooCommerce, and Pakistani courier APIs seamlessly.",
      },
    ],
    relatedServiceSlug: "ecommerce-website-karachi",
    relatedServiceLabel: "Explore Custom E-Commerce Solutions",
  },
  {
    slug: "ecommerce-website-cost-pakistan",
    title: "Custom E-Commerce Website Cost in Pakistan: Next.js vs WooCommerce (COD Guide)",
    metaTitle: "E-Commerce Website Cost Pakistan (PKR)",
    metaDescription:
      "Compare custom Next.js vs WooCommerce store prices in Pakistan (PKR 45,000–85,000+), including COD, JazzCash, EasyPaisa & couriers.",
    excerpt:
      "Honest PKR pricing and speed comparison for Pakistani online stores—without Shopify's monthly USD subscription overhead.",
    category: "E-Commerce",
    publishedDate: "November 12, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-11-12",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["E-Commerce Cost", "Pakistan", "Next.js", "WooCommerce"],
    quickAnswer:
      "A custom-built e-commerce store in Pakistan with Cash on Delivery (COD) and local payment gateways costs PKR 45,000–85,000 one-time with Digizier—avoiding recurring USD platform fees while loading in under 1 second on mobile 4G.",
    content: [
      "Many Pakistani store owners start on heavy platforms with recurring USD fees and dozens of slow plugins that hurt mobile ad conversion rates. Choosing between custom Next.js static storefronts and optimized WooCommerce depends on your SKU count and marketing budget.",
    ],
    sections: [
      {
        heading: "1. Custom Next.js Storefront vs WooCommerce in Pakistan",
        paragraphs: [
          "We build custom Next.js + Supabase storefronts and clean WooCommerce setups tailored for Pakistani COD workflows (no Shopify dependency):",
        ],
        table: {
          headers: ["Feature", "Custom Next.js Store (Digizier)", "Standard WooCommerce"],
          rows: [
            ["Setup Cost", "PKR 45,000 – 85,000", "PKR 35,000 – 65,000"],
            ["4G Mobile Speed", "Sub-second (100/100 Lighthouse)", "2–4 seconds (needs tuning)"],
            ["Monthly Platform Fee", "$0 serverless compute", "Shared/VPS hosting cost"],
            ["COD + WhatsApp Confirm", "Native n8n + Cloud API", "Via plugins / webhooks"],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "Do you integrate JazzCash, EasyPaisa, or Safepay alongside COD?",
        answer:
          "Yes, we support Cash on Delivery (COD) as well as local Pakistani gateways like Safepay, PayFast, JazzCash, and EasyPaisa.",
      },
    ],
    relatedServiceSlug: "ecommerce-website-karachi",
    relatedServiceLabel: "View E-Commerce Website Service",
  },
  {
    slug: "zero-cost-web-architecture-guide",
    title: "Zero-Load Web Architecture: Running Fast Production Sites at $0 Hosting Compute",
    metaTitle: "Zero-Load Next.js Web Architecture Guide",
    metaDescription:
      "How Digizier configures Next.js static exports, Cloudflare/Vercel edge CDN & Supabase RLS for sub-second speed with $0 serverless bills.",
    excerpt:
      "Engineering blueprint behind Digizier's 100/100 PageSpeed score: Next.js static export, edge caching, and client-side Supabase RLS.",
    category: "Web Architecture",
    publishedDate: "October 14, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-10-14",
    isoUpdatedDate: "2026-12-01",
    readTime: "6 min read",
    tags: ["Next.js", "Cloudflare", "Supabase", "PageSpeed"],
    quickAnswer:
      "Configuring Next.js with pure static export (`output: 'export'`) and deploying to edge CDNs serves pre-built HTML globally in milliseconds with $0 monthly serverless compute overhead.",
    content: [
      "When running paid ad campaigns in Karachi, slow Time-to-First-Byte (TTFB) on overloaded shared hosting silently kills conversion rates. Static edge delivery puts your HTML directly on regional edge nodes.",
      "Interactive forms and bookings connect straight to Supabase with Row-Level Security (RLS) and n8n webhooks—giving you enterprise speed and resilience at zero compute cost.",
    ],
    sections: [
      {
        heading: "1. Why Speed Matters for Meta & Google Ads",
        paragraphs: [
          "Every extra second on mobile 4G increases bounce rate before your Meta Pixel or Google Tag even fires. Sub-second static pages ensure paid clicks turn into real page views and leads.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can static Next.js sites still have contact forms and booking portals?",
        answer:
          "Yes. Client-side submissions connect securely to Supabase, webhooks, and WhatsApp without needing an always-on Node server.",
      },
    ],
    relatedServiceSlug: "web-development-karachi",
    relatedServiceLabel: "See High-Speed Web Development",
  },
  {
    slug: "building-practical-ai-agents-with-n8n",
    title: "Building Practical AI Customer Agents with n8n and Tool-Calling LLMs",
    metaTitle: "Building Practical AI Agents with n8n",
    metaDescription:
      "Step-by-step architecture for reliable business AI agents using n8n, structured tool-calling schemas, inventory lookups & human handover.",
    excerpt:
      "How to build grounded AI agents that query real inventory, calculate delivery fees, and log orders instead of hallucinating answers.",
    category: "AI Automation",
    publishedDate: "October 05, 2026",
    updatedDate: "December 1, 2026",
    isoPublishedDate: "2026-10-05",
    isoUpdatedDate: "2026-12-01",
    readTime: "7 min read",
    tags: ["AI Agents", "n8n", "Workflow Design", "Tool Calling"],
    quickAnswer:
      "Reliable AI agents separate reasoning from facts: n8n handles incoming webhooks, forces the LLM to call verified database/inventory tools, validates outputs with strict JSON schemas, and triggers human handover on low confidence.",
    content: [
      "Generic chatbots frustrate customers when they guess prices or make up policies. Production AI agents must only state prices retrieved from verified tools and escalate complex edge cases immediately.",
    ],
    sections: [
      {
        heading: "1. Three Guardrails Every Production Agent Needs",
        paragraphs: [
          "Before deploying any WhatsApp or web AI agent for a Karachi business, we implement three mandatory safeguards:",
        ],
        bullets: [
          "Verified Tool Lookups: Prices and stock always come from a live sheet or database query, never from LLM memory.",
          "Strict Output Schemas: Order payloads validate phone numbers, Karachi areas, and total amounts before saving.",
          "Human Escalation Trigger: Complaints, refunds, or custom bulk orders alert a human manager on WhatsApp instantly.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which AI models do you use inside n8n agents?",
        answer:
          "We choose the best model for latency and cost—typically OpenAI GPT, Anthropic Claude, or Google Gemini models—with clean API key ownership under your account.",
      },
    ],
    relatedServiceSlug: "ai-automation-karachi",
    relatedServiceLabel: "Build an AI Agent with Digizier",
  },
];

export const FOUNDER_STORY = {
  quote:
    "We don't build tech for the sake of hype. We build systems that generate revenue and save hours.",
  paragraph1:
    "I am Nadir Habib, CEO & Founder of Digizier. Based in Karachi, Pakistan, I work with businesses locally and internationally to solve two fundamental problems: acquiring customers profitably through Meta & Google Ads, and automating repetitive operations with WhatsApp AI bots and n8n workflows.",
  paragraph2:
    "Over years of managing ad funnels and engineering web systems, I saw Karachi businesses lose half their paid traffic to slow websites, or lose evening leads because nobody answered WhatsApp after 7 PM. Digizier brings performance marketing and practical AI engineering under one roof.",
  paragraph3:
    "Whether we are launching high-intent ad campaigns, deploying a bilingual 24/7 WhatsApp sales assistant, or building a sub-second Next.js storefront, our commitment is transparent PKR pricing, clean code ownership, and measurable business growth.",
};
