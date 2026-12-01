import React from "react";
import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
  MessageCircle,
  Calendar,
  ArrowRight,
  Phone,
  Clock,
  Sparkles,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import {
  KARACHI_SERVICE_PAGES,
  INDUSTRY_PAGES,
} from "@/data/seoPagesData";
import { PROJECTS } from "@/data/siteData";
import {
  BRAND_NAME,
  FOUNDER_NAME,
  KARACHI_AREAS,
  SITE_URL,
  WHATSAPP_DISPLAY,
  PHONE_TEL,
  getWhatsAppUrl,
  buildPageMetadata,
} from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Digital Marketing Agency in Karachi",
  description:
    "Karachi digital marketing & AI automation agency. Meta & Google Ads (PKR 20k/mo), WhatsApp AI bots (PKR 25k) & Next.js sites across Karachi.",
  path: "/digital-marketing-agency-karachi/",
});

const KARACHI_FAQS = [
  {
    question: "Where is Digizier located in Karachi and do you meet clients?",
    answer:
      "Digizier operates as a Karachi-based Service-Area Agency led by founder Nadir Habib, serving businesses across DHA, Clifton, Gulshan-e-Iqbal, PECHS, Shahrah-e-Faisal, Bahadurabad, North Nazimabad, Korangi, and SITE—with fast WhatsApp support, Google Meet strategy calls, and scheduled in-person meetings for local projects.",
  },
  {
    question: "How much does digital marketing cost in Karachi with Digizier?",
    answer:
      "Our Meta Ads management starts at PKR 20,000/month and Google Ads management starts at PKR 22,000/month. Your actual ad budget goes directly to Meta or Google from your own account.",
  },
  {
    question: "How much does a WhatsApp AI chatbot cost in Karachi?",
    answer:
      "A starter bilingual (English, Urdu & Roman Urdu) WhatsApp AI chatbot on the official Meta Cloud API starts at PKR 25,000 one-time setup plus PKR 5,000/month optional maintenance.",
  },
  {
    question: "What makes Digizier different from traditional Karachi marketing agencies?",
    answer:
      "Traditional agencies stop at running ads or sending screenshots. Digizier connects your Meta & Google Ads directly to 24/7 WhatsApp AI sales assistants, n8n CRM/courier pipelines, and sub-second Next.js landing pages so leads convert instead of slipping away.",
  },
  {
    question: "How fast do you reply to Karachi inquiries?",
    answer:
      "We reply within 1 working day (Monday to Saturday, 9:00 AM – 9:00 PM PKT), and direct WhatsApp messages at +92 322 2685868 are typically answered much faster.",
  },
];

export default function KarachiAgencyPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Digital Marketing Agency Karachi",
        item: `${SITE_URL}/digital-marketing-agency-karachi/`,
      },
    ],
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-neutral-600 flex items-center gap-2">
        <Link href="/" className="hover:text-orange-700">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-neutral-900">Digital Marketing Agency Karachi</span>
      </nav>

      {/* Hero */}
      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 lg:p-12 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5" />
          <span>Karachi, Sindh • Online Marketing & AI Automation</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight leading-[1.12] max-w-4xl">
          Digital Marketing & AI Automation Agency in{" "}
          <span className="text-orange-600">Karachi, Pakistan.</span>
        </h1>

        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
          Led by <strong>{FOUNDER_NAME}</strong>, {BRAND_NAME} helps Karachi businesses turn paid clicks into confirmed revenue. We pair high-ROAS Meta & Google Ads with 24/7 bilingual WhatsApp AI bots, n8n workflow automation, and sub-second Next.js websites—with transparent PKR starting prices.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/appointment-booking/"
            className="px-6 py-3.5 rounded-full bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Free 30-Min Call</span>
          </Link>
          <a
            href={getWhatsAppUrl("👋 *Hi Nadir!* I'm looking for digital marketing or AI automation services in Karachi.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
          <Link
            href="/pricing/"
            className="px-5 py-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-neutral-900 font-semibold text-xs sm:text-sm transition-colors"
          >
            View PKR Pricing
          </Link>
        </div>

        {/* Local NAP Strip */}
        <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-700">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-700 flex-shrink-0" />
            <span>
              <strong>Service Area:</strong> All Karachi (75500) & Remote Worldwide
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-orange-700 flex-shrink-0" />
            <a href={`tel:${PHONE_TEL}`} className="hover:underline">
              <strong>Call / WhatsApp:</strong> {WHATSAPP_DISPLAY}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-700 flex-shrink-0" />
            <span>
              <strong>Hours:</strong> Mon–Sat 9 AM – 9 PM PKT
            </span>
          </div>
        </div>
      </section>

      {/* Dedicated Karachi Services */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
            Karachi Services & Transparent Starting PKR Rates
          </h2>
          <p className="text-sm text-neutral-600 max-w-2xl">
            Every service has a dedicated scope, transparent PKR pricing, and direct ownership of your ad accounts, code, and workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {KARACHI_SERVICE_PAGES.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}/`}
              className="rounded-3xl bg-white border border-gray-200/80 shadow-soft hover:shadow-card hover:border-orange-300 p-6 flex flex-col justify-between transition-all group"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200/70">
                  From {svc.startingPrice}
                </span>
                <h3 className="text-base font-bold text-neutral-900 group-hover:text-orange-700 transition-colors">
                  {svc.shortName}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                  {svc.metaDescription}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-orange-700">
                <span>View Service & FAQs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Karachi Areas Served */}
      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-10 space-y-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 text-orange-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Karachi Local Coverage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
            Serving Businesses Across Every Commercial Hub in Karachi
          </h2>
          <p className="text-sm text-neutral-600 max-w-3xl">
            Whether you run a D2C brand, medical clinic, restaurant, real estate desk, or industrial B2B supplier, we configure hyper-local Karachi ad targeting and WhatsApp automation tailored to your customers.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {KARACHI_AREAS.map((area) => (
            <div
              key={area}
              className="p-3 rounded-2xl bg-gray-50 border border-gray-200/70 text-xs sm:text-sm font-semibold text-neutral-800 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>{area}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Karachi Industries */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
          Karachi Industry Playbooks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRY_PAGES.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}/`}
              className="rounded-2xl bg-white border border-gray-200/80 p-5 hover:border-orange-300 shadow-soft transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-orange-700 uppercase tracking-wide">
                  Karachi Industry
                </span>
                <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                  {ind.h1.split("—")[0].replace("Digital Marketing & ", "")}
                </h3>
                <p className="text-xs text-neutral-600">{ind.startingPackage}</p>
              </div>
              <span className="text-xs font-bold text-orange-700 inline-flex items-center gap-1">
                Read Playbook <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Selected Work Proof */}
      <section className="rounded-3xl bg-neutral-900 text-white p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Recent Builds & Measurable Engineering
            </h2>
            <p className="text-sm text-neutral-300">
              Real production systems built by Digizier for Pakistani and international teams.
            </p>
          </div>
          <Link
            href="/portfolio/"
            className="text-xs sm:text-sm font-bold text-orange-300 hover:underline inline-flex items-center gap-1"
          >
            View All Case Studies <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS.slice(0, 3).map((proj) => (
            <Link
              key={proj.id}
              href={`/portfolio/${proj.id}/`}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-400/50 transition-colors space-y-2.5"
            >
              <span className="text-[11px] font-mono text-orange-300 uppercase">
                {proj.category} • {proj.location}
              </span>
              <h3 className="text-lg font-bold text-white">{proj.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">{proj.results}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <FaqSection
        title="Karachi Agency FAQs"
        subtitle="Answers to the most common questions Karachi business owners ask before hiring Digizier."
        faqs={KARACHI_FAQS}
      />
    </div>
  );
}
