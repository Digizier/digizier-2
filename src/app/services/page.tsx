import React from "react";
import Link from "next/link";
import {
  Bot,
  Workflow,
  Cpu,
  Code2,
  TrendingUp,
  Compass,
  CheckCircle2,
  Sparkles,
  Calendar,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { SERVICES } from "@/data/siteData";
import { KARACHI_SERVICE_PAGES } from "@/data/seoPagesData";
import { SITE_URL, WHATSAPP_DISPLAY, getWhatsAppUrl, buildPageMetadata } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Marketing & AI Services in Karachi",
  description:
    "Karachi services with transparent PKR pricing: Meta Ads (PKR 20k/mo), Google Ads (PKR 22k/mo), WhatsApp AI bots (PKR 25k) & n8n (PKR 15k).",
  path: "/services/",
});

const SERVICES_FAQS = [
  {
    question: "Can I hire Digizier for just one service like WhatsApp AI or n8n?",
    answer:
      "Yes. You can start with a standalone WhatsApp AI bot (PKR 25,000), a single n8n workflow (PKR 15,000), Meta Ads management (PKR 20,000/mo), or a full connected growth system.",
  },
  {
    question: "Are your Meta & Google Ads fees inclusive of ad spend?",
    answer:
      "No—management fees are separate from your Meta/Google ad budget so you always have 100% visibility and ownership inside your own ad account.",
  },
  {
    question: "Do you offer dedicated Karachi service pages with detailed pricing?",
    answer:
      "Yes! Every core service above links to its dedicated Karachi page with tiered PKR pricing, timelines, deliverables, and FAQs.",
  },
];

export default function ServicesPage() {
  const iconMap: Record<string, React.ReactNode> = {
    Bot: <Bot className="w-6 h-6 text-orange-700" />,
    TrendingUp: <TrendingUp className="w-6 h-6 text-orange-700" />,
    Workflow: <Workflow className="w-6 h-6 text-orange-700" />,
    Code2: <Code2 className="w-6 h-6 text-orange-700" />,
    Cpu: <Cpu className="w-6 h-6 text-orange-700" />,
    Compass: <Compass className="w-6 h-6 text-orange-700" />,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
    ],
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />

      {/* Services Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 text-orange-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Full-Spectrum Karachi Solutions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
          Digital Marketing & AI Automation Services in Karachi.
        </h1>
        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
          We combine customer acquisition engines with automated backend workflows—backed by transparent PKR pricing and full client ownership.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
          {KARACHI_SERVICE_PAGES.map((sp) => (
            <Link
              key={sp.slug}
              href={`/services/${sp.slug}/`}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-orange-400 text-neutral-800 hover:text-orange-800 transition-colors"
            >
              {sp.shortName} ({sp.startingPrice})
            </Link>
          ))}
        </div>
      </div>

      {/* Services Detailed List */}
      <div className="space-y-10">
        {SERVICES.map((service, index) => (
          <div
            key={service.id}
            id={service.id}
            className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-10 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-orange-100/70 border border-orange-200/50 flex items-center justify-center">
                      {iconMap[service.iconName] || <Bot className="w-6 h-6 text-orange-700" />}
                    </div>
                    <span className="font-mono text-xs font-bold text-orange-700">
                      SERVICE #{index + 1}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {service.startingPrice}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
                  {service.title}
                </h2>

                <p className="text-xs sm:text-sm font-semibold text-orange-700">
                  {service.tagline}
                </p>

                <p className="text-sm text-neutral-700 leading-relaxed">
                  {service.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <Link
                    href={`/services/${service.slug}/`}
                    prefetch={false}
                    className="px-5 py-2.5 rounded-full bg-orange-700 hover:bg-orange-800 text-white font-semibold text-xs shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <span>Full Specs & PKR Tiers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/appointment-booking/?service=${encodeURIComponent(service.title)}`}
                    prefetch={false}
                    className="px-4 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-neutral-800 font-semibold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Call</span>
                  </Link>

                  <a
                    href={getWhatsAppUrl(`👋 *Hi Nadir!* I'm interested in discussing your *${service.title}* service (${service.startingPrice}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-50/70 p-6 rounded-2xl border border-gray-100">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wide">
                    Real-World Applications
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                    {service.useCases.map((uc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                        <span>{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wide">
                    What You Receive
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                    {service.deliverables.map((deliv, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-700 flex-shrink-0 mt-2" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4-Step Engineering Process */}
      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 space-y-8">
        <SectionHeading
          badge="Execution Framework"
          title="How We Execute &"
          highlight="Deliver."
          description="A clear, predictable roadmap from initial audit to launch and scaling."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-4">
          {[
            {
              step: "01",
              title: "Audit & Strategy",
              desc: "We analyze your customer funnel, ad account numbers, and manual bottlenecks to determine the highest-ROI actions.",
            },
            {
              step: "02",
              title: "Architecture & Setup",
              desc: "We configure server-side CAPI tracking, build n8n webhook schemas, and design custom conversion funnels.",
            },
            {
              step: "03",
              title: "Launch & Optimization",
              desc: "We launch targeted Karachi/global campaigns and train AI bots with strict guardrails.",
            },
            {
              step: "04",
              title: "Scale & Handover",
              desc: "We scale winning creatives and maintain reliable automated pipelines with full client ownership.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-2xl bg-orange-50/50 border border-orange-100 flex flex-col justify-between space-y-3"
            >
              <div>
                <span className="font-mono text-xl font-black text-orange-700 block mb-1">
                  {item.step}
                </span>
                <h3 className="text-sm font-bold text-neutral-900">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-700 leading-relaxed mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqSection faqs={SERVICES_FAQS} />

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-neutral-900 text-white p-8 sm:p-12 text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
          Ready to review your digital marketing and automation stack?
        </h2>
        <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
          Schedule a free 30-minute discovery session with Nadir Habib or message {WHATSAPP_DISPLAY} on WhatsApp.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/appointment-booking/"
            prefetch={false}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-orange-700 hover:bg-orange-600 text-white font-bold text-sm shadow-md transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule Discovery Session</span>
          </Link>
          <Link
            href="/pricing/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all"
          >
            <span>Compare PKR Pricing</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
