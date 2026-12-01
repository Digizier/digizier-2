import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  Workflow,
  Cpu,
  Code2,
  TrendingUp,
  Compass,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  ChevronRight,
  Send,
  Users,
  MapPin,
  Calendar,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CapabilitiesInteractive from "@/components/CapabilitiesInteractive";
import FaqSection from "@/components/FaqSection";
import {
  SERVICES,
  PROJECTS,
  BLOG_POSTS,
  FOUNDER_STORY,
} from "@/data/siteData";
import {
  FOUNDER_NAME,
  FOUNDER_LOCATION,
  BRAND_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
  KARACHI_AREAS,
  getWhatsAppUrl,
} from "@/lib/utils";

const HOME_FAQS = [
  {
    question: "How much does a WhatsApp AI chatbot cost in Pakistan?",
    answer:
      "At Digizier, a starter bilingual (English, Urdu & Roman Urdu) WhatsApp AI chatbot built on the official Meta Cloud API starts at PKR 25,000 one-time setup plus PKR 5,000/month optional support. Multi-workflow COD and CRM bots start at PKR 55,000.",
  },
  {
    question: "How much does digital marketing cost in Karachi?",
    answer:
      "Our Meta Ads (Facebook & Instagram) management starts at PKR 20,000/month and Google Ads management starts at PKR 22,000/month. Your actual ad budget is paid directly to Meta or Google from your own ad account.",
  },
  {
    question: "How much does a business website cost in Karachi?",
    answer:
      "A sub-second Next.js landing page starts at PKR 25,000, full 6–10 page SEO-ready business websites start at PKR 45,000, and custom COD e-commerce storefronts start at PKR 45,000.",
  },
  {
    question: "Where does Digizier operate in Karachi?",
    answer:
      "We are a Karachi-based Service-Area Agency led by Nadir Habib, serving clients across DHA, Clifton, Gulshan-e-Iqbal, PECHS, Shahrah-e-Faisal, Bahadurabad, North Nazimabad, Korangi, and SITE—as well as remote clients in the UAE, UK, US, and Canada.",
  },
  {
    question: "How can I contact or book a strategy call with Digizier?",
    answer:
      "You can book a free 30-minute discovery call directly on our booking portal or message Nadir Habib on WhatsApp at +92 322 2685868. Inquiries are answered within 1 working day (Mon–Sat, 9 AM – 9 PM PKT).",
  },
];

export default function HomePage() {
  const iconMap: Record<string, React.ReactNode> = {
    Bot: <Bot className="w-5 h-5 text-orange-700" />,
    TrendingUp: <TrendingUp className="w-5 h-5 text-orange-700" />,
    Workflow: <Workflow className="w-5 h-5 text-orange-700" />,
    Code2: <Code2 className="w-5 h-5 text-orange-700" />,
    Cpu: <Cpu className="w-5 h-5 text-orange-700" />,
    Compass: <Compass className="w-5 h-5 text-orange-700" />,
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* ========================================================
          1. HERO SECTION: KARACHI DIGITAL MARKETING & AI AGENCY
          ======================================================== */}
      <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-16 hero-glow overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Text & Positioning */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200 text-orange-800 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span>Karachi Digital Marketing & AI Automation Agency</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-neutral-900 tracking-tight leading-[1.12]">
                Digital Marketing & AI Automation Agency in{" "}
                <span className="text-orange-600 underline decoration-orange-200 underline-offset-4">
                  Karachi.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                We help Karachi and global businesses acquire customers with high-ROAS Meta & Google Ads and automate sales 24/7 with bilingual WhatsApp AI bots, n8n workflows, and sub-second Next.js websites—with transparent PKR starting prices.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/appointment-booking/"
                  prefetch={false}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-orange-700 hover:bg-orange-800 active:scale-[0.98] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Free 30-Min Call</span>
                </Link>

                <Link
                  href="/pricing/"
                  prefetch={false}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-gray-50 active:scale-[0.98] text-neutral-900 font-semibold text-sm border border-gray-200/90 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>View PKR Pricing</span>
                  <ArrowRight className="w-4 h-4 text-neutral-600" />
                </Link>

                <a
                  href={getWhatsAppUrl("👋 *Hi Nadir!* I want to discuss digital marketing or AI automation for my business in Karachi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>

              {/* Mini Stats */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 text-left border-t border-gray-200/60">
                <div className="p-3 rounded-2xl bg-white/80 border border-gray-200/60 shadow-soft">
                  <span className="text-xs font-semibold text-neutral-600 block uppercase tracking-wide">
                    Starting PKR
                  </span>
                  <span className="text-sm font-bold text-neutral-900 mt-0.5 block">
                    From PKR 15,000
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-white/80 border border-gray-200/60 shadow-soft">
                  <span className="text-xs font-semibold text-neutral-600 block uppercase tracking-wide">
                    Web Speed
                  </span>
                  <span className="text-sm font-bold text-orange-700 mt-0.5 block">
                    &lt; 1s Static Edge
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-white/80 border border-gray-200/60 shadow-soft">
                  <span className="text-xs font-semibold text-neutral-600 block uppercase tracking-wide">
                    Karachi Led
                  </span>
                  <span className="text-sm font-bold text-neutral-900 mt-0.5 block">
                    {FOUNDER_NAME}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Portrait of Founder Nadir Habib */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">
                <div className="text-center mb-2.5">
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-orange-800 bg-orange-100/90 px-3.5 py-1 rounded-full border border-orange-200 shadow-sm">
                    Founder & Lead Architect • Karachi
                  </span>
                </div>

                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-orange-400/20 via-orange-200/30 to-amber-100/40 blur-2xl -z-10 transform scale-95" />

                <div className="relative rounded-3xl overflow-hidden bg-white p-2.5 sm:p-3 border border-orange-200/70 portrait-glow">
                  <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-orange-50">
                    <Image
                      src="/images/nadir-habib.jpg"
                      alt="Nadir Habib — CEO & Founder of Digizier in Karachi"
                      width={800}
                      height={1000}
                      priority
                      className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                      unoptimized
                    />

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 p-3 rounded-xl bg-neutral-900/90 backdrop-blur-md border border-white/15 text-white shadow-xl space-y-0.5">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-bold text-white flex items-center gap-1.5">
                          <span>{FOUNDER_NAME}</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-orange-700 text-white font-bold uppercase tracking-wider">
                          FOUNDER & CEO
                        </span>
                      </div>
                      <div className="text-xs text-orange-200 font-semibold leading-tight">
                        Digital Marketer & AI Automation Specialist
                      </div>
                      <div className="text-[11px] text-neutral-300">
                        CEO & Founder of Digizier • {FOUNDER_LOCATION}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. TRUST & EXPERTISE STRIP
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/70 shadow-soft">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
            <Link href="/services/meta-ads-karachi/" className="p-2.5 sm:p-3 rounded-xl bg-orange-50/50 hover:bg-orange-50 flex flex-col items-center justify-center transition-colors">
              <TrendingUp className="w-5 h-5 text-orange-700 mb-1" />
              <span className="text-xs sm:text-sm font-bold text-neutral-900">Meta & Google Ads</span>
              <span className="text-[11px] text-neutral-600">From PKR 20,000/mo</span>
            </Link>
            <Link href="/services/whatsapp-ai-chatbot-karachi/" className="p-2.5 sm:p-3 rounded-xl bg-orange-50/50 hover:bg-orange-50 flex flex-col items-center justify-center transition-colors">
              <Bot className="w-5 h-5 text-orange-700 mb-1" />
              <span className="text-xs sm:text-sm font-bold text-neutral-900">WhatsApp AI Bots</span>
              <span className="text-[11px] text-neutral-600">From PKR 25,000 setup</span>
            </Link>
            <Link href="/services/n8n-automation-karachi/" className="p-2.5 sm:p-3 rounded-xl bg-orange-50/50 hover:bg-orange-50 flex flex-col items-center justify-center transition-colors">
              <Workflow className="w-5 h-5 text-orange-700 mb-1" />
              <span className="text-xs sm:text-sm font-bold text-neutral-900">n8n Automation</span>
              <span className="text-[11px] text-neutral-600">From PKR 15,000</span>
            </Link>
            <Link href="/services/web-development-karachi/" className="p-2.5 sm:p-3 rounded-xl bg-orange-50/50 hover:bg-orange-50 flex flex-col items-center justify-center transition-colors">
              <Code2 className="w-5 h-5 text-orange-700 mb-1" />
              <span className="text-xs sm:text-sm font-bold text-neutral-900">Next.js Websites</span>
              <span className="text-[11px] text-neutral-600">From PKR 25,000</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. CORE CAPABILITIES (SERVER + CLIENT INTERACTIVE)
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 text-orange-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Core Capabilities</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                Marketing & AI Systems Built for Karachi Growth
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Combining Meta & Google Ads with bilingual WhatsApp AI agents and n8n automation so leads are captured, qualified, and converted around the clock.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/digital-marketing-agency-karachi/"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-700 hover:text-orange-800 group"
                >
                  <span>Karachi Agency Overview</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/pricing/"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-800 hover:text-orange-700"
                >
                  <span>See PKR Packages →</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <span className="text-[11px] font-bold text-neutral-600 uppercase tracking-wider block mb-2.5">
                  Production Technology Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Meta CAPI",
                    "Google Ads",
                    "WhatsApp Cloud API",
                    "Next.js 15",
                    "n8n Pipelines",
                    "Supabase RLS",
                    "OpenAI & Claude",
                    "Tailwind CSS",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 text-neutral-800 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <CapabilitiesInteractive />
          </div>
        </div>
      </section>

      {/* ========================================================
          4. SERVICES WITH DEDICATED KARACHI URLS & PKR PRICES
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            badge="Karachi Services & Solutions"
            title="Dedicated Services with"
            highlight="Transparent PKR Pricing."
            description="Every service has a clear scope, starting PKR rate, and dedicated Karachi landing page."
          />
          <Link
            href="/services/"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-700 hover:text-orange-800 self-start sm:self-auto"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-soft hover:shadow-card hover:border-orange-300 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-orange-100/70 border border-orange-200/50 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {iconMap[service.iconName] || <Bot className="w-5 h-5 text-orange-700" />}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                    {service.startingPrice}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-orange-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-600 font-medium mt-0.5">
                    {service.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                  {service.description}
                </p>

                <div className="pt-2 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-neutral-600 uppercase tracking-wide block mb-1.5">
                    Primary Use Case:
                  </span>
                  <div className="text-xs text-neutral-800 flex items-start gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <span>{service.useCases[0]}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-gray-100">
                <Link
                  href={`/services/${service.slug}/`}
                  prefetch={false}
                  className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-orange-50 hover:text-orange-800 text-neutral-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Pricing, Process & FAQs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          5. KARACHI SERVICE AREAS & LOCAL COVERAGE
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>Serving All Commercial Hubs in Karachi</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
                Built for Karachi Businesses & Worldwide Clients
              </h2>
            </div>
            <Link
              href="/digital-marketing-agency-karachi/"
              className="text-xs sm:text-sm font-bold text-orange-700 hover:underline whitespace-nowrap"
            >
              Explore Karachi Hub →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {KARACHI_AREAS.map((area) => (
              <span
                key={area}
                className="px-3 py-1.5 rounded-full bg-gray-100 text-neutral-800 text-xs font-semibold"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          6. SELECTED WORK / PORTFOLIO PREVIEW
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            badge="Selected Client Work"
            title="Real Campaigns &"
            highlight="Automated Builds."
            description="Production websites, COD storefronts, and automation pipelines engineered by Digizier."
          />
          <Link
            href="/portfolio/"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-700 hover:text-orange-800 self-start sm:self-auto"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 6).map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-white border border-gray-200/80 shadow-soft hover:shadow-card hover:border-orange-300 transition-all p-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 uppercase tracking-wide">
                    {project.category}
                  </span>
                  <span className="text-xs text-neutral-600 font-medium">
                    {project.location}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-neutral-900">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                  {project.description}
                </p>

                <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/70 text-xs text-emerald-900 font-medium flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <span>{project.results}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100">
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded bg-gray-100 text-neutral-700 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/portfolio/${project.id}/`}
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:text-orange-800 transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          7. TEAM & FOUNDER COLLABORATION
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-neutral-900 text-white p-6 sm:p-10 lg:p-12 shadow-xl border border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border border-neutral-700">
                <Image
                  src="/images/digizier-team.jpg"
                  alt="Nadir Habib and the Digizier Digital Marketing & AI Automation Team in Karachi"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-xs text-white/95 font-medium bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/10 flex items-center justify-between">
                  <span>Nadir Habib & Core Agency Team</span>
                  <span className="text-orange-300 font-mono text-[11px]">Karachi, Pakistan</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold">
                <Users className="w-3.5 h-3.5" />
                <span>The Minds Behind {BRAND_NAME}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Performance Marketers & AI Engineers Working as One.
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Every rupee of ad spend works harder when backed by sub-second landing pages and automated WhatsApp follow-up. Our Karachi team handles ads, AI bots, and workflow engineering under one roof.
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm text-neutral-200 text-left max-w-md mx-auto lg:mx-0">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Transparent Meta & Google Ads:</strong> From PKR 20,000/mo with ad spend paid directly on your card.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Official WhatsApp Cloud API Bots:</strong> Bilingual Urdu/English AI bots from PKR 25,000 setup.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Zero-Compute Static Web Systems:</strong> Fast Next.js builds with $0 monthly serverless hosting.</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/contact/"
                  prefetch={false}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-orange-700 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Start a Project With Us</span>
                </Link>

                <a
                  href={getWhatsAppUrl("👋 *Hi Nadir & Digizier Team!* I want to consult with you on scaling our ads & automation.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. KARACHI COST GUIDES (POPULAR BLOG LINKS)
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            badge="Karachi Cost & How-To Guides"
            title="Straight Answers on"
            highlight="PKR Costs & Automation."
            description="Honest breakdowns before you hire an agency in Karachi."
          />
          <Link
            href="/blog/"
            className="text-xs sm:text-sm font-bold text-orange-700 hover:underline self-start sm:self-auto"
          >
            All 12 Guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}/`}
              className="rounded-3xl bg-white border border-gray-200/80 shadow-soft hover:shadow-card hover:border-orange-300 p-6 flex flex-col justify-between space-y-3 transition-all"
            >
              <div className="space-y-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800">
                  {post.category}
                </span>
                <h3 className="text-base font-bold text-neutral-900 leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-neutral-600 line-clamp-3">{post.quickAnswer}</p>
              </div>
              <span className="text-xs font-bold text-orange-700 inline-flex items-center gap-1">
                Read PKR Breakdown <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================================
          9. ABOUT THE FOUNDER & LEADERSHIP
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/70 text-orange-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Founder Leadership</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                {FOUNDER_STORY.quote}
              </h2>

              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                {FOUNDER_STORY.paragraph1}
              </p>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {FOUNDER_STORY.paragraph2}
              </p>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {FOUNDER_STORY.paragraph3}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link
                  href="/about/"
                  prefetch={false}
                  className="px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5"
                >
                  <span>Read Full About Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={getWhatsAppUrl("👋 *Hi Nadir!* I would like to consult with you directly on a digital marketing or AI automation project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 border border-emerald-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="p-5 rounded-2xl bg-orange-50/70 border border-orange-200/70 space-y-3">
                <span className="text-xs font-bold text-orange-800 uppercase tracking-wide block">
                  Agency Leadership & Standards
                </span>

                <div className="space-y-2.5 text-xs sm:text-sm text-neutral-800">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-orange-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>CEO & Founder of Digizier</strong>
                      <div className="text-xs text-neutral-600">Leading performance marketing and autonomous AI engineering in Karachi</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-orange-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Digital Marketer & AI Specialist</strong>
                      <div className="text-xs text-neutral-600">Meta CAPI tracking, WhatsApp Cloud API bots, and automated order pipelines</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-orange-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Zero-Compute Static Web Systems</strong>
                      <div className="text-xs text-neutral-600">Next.js Static Export + Cloudflare/Vercel with $0 monthly serverless expenses</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200/80 text-center">
                  <span className="text-lg font-black text-neutral-900 block">1 Day</span>
                  <span className="text-[11px] text-neutral-600">Max Inquiry Reply</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200/80 text-center">
                  <span className="text-lg font-black text-orange-700 block">$0</span>
                  <span className="text-[11px] text-neutral-600">Static Serverless Fee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          10. CONVERSATIONAL FAQS (HOMEPAGE)
          ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FaqSection
          title="Frequently Asked Questions (Karachi & Pakistan)"
          subtitle="Clear answers on PKR pricing, timelines, WhatsApp Cloud API bots, and working with Digizier."
          faqs={HOME_FAQS}
        />
      </div>

      {/* ========================================================
          11. FINAL CALL TO ACTION
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-orange-50 border border-orange-200/80 p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-soft">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-orange-200 text-orange-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-orange-700" />
            <span>Ready to Grow Your Business in Karachi?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight max-w-2xl mx-auto leading-tight">
            Ready to Scale Digital Marketing or Deploy AI Agents?
          </h2>

          <p className="text-base sm:text-lg text-neutral-700 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute discovery call or message {FOUNDER_NAME} on WhatsApp. Replies within 1 working day.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
            <Link
              href="/contact/"
              prefetch={false}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-orange-700 hover:bg-orange-800 active:scale-[0.98] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Project Inquiry</span>
            </Link>

            <a
              href={getWhatsAppUrl("👋 *Hi Nadir!* I have a project inquiry and would like to discuss our marketing funnels & automation directly.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <p className="text-xs text-neutral-600 pt-2">
            Direct communication with {FOUNDER_NAME} ({WHATSAPP_DISPLAY}) • Serving Karachi & Worldwide ({SITE_URL.replace("https://", "")}).
          </p>
        </div>
      </section>
    </div>
  );
}
