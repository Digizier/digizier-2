import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  Calendar,
  ArrowRight,
  MapPin,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { INDUSTRY_PAGES, KARACHI_SERVICE_PAGES } from "@/data/seoPagesData";
import {
  SITE_URL,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
  buildPageMetadata,
} from "@/lib/utils";

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRY_PAGES.find((i) => i.slug === slug);
  if (!industry) return {};

  return buildPageMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}/`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRY_PAGES.find((i) => i.slug === slug);
  if (!industry) notFound();

  const relatedServices = KARACHI_SERVICE_PAGES.filter((s) =>
    industry.relatedServiceSlugs.includes(s.slug)
  );
  const pageUrl = `${SITE_URL}/industries/${industry.slug}/`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Karachi", item: `${SITE_URL}/digital-marketing-agency-karachi/` },
      { "@type": "ListItem", position: 3, name: industry.slug, item: pageUrl },
    ],
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />

      <nav aria-label="Breadcrumb" className="text-xs text-neutral-600 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-orange-700">Home</Link>
        <span>/</span>
        <Link href="/digital-marketing-agency-karachi/" className="hover:text-orange-700">Karachi Agency</Link>
        <span>/</span>
        <span className="font-semibold text-neutral-900">{industry.slug}</span>
      </nav>

      {/* Hero */}
      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5" />
          <span>{industry.badge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
          {industry.h1}
        </h1>

        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
          {industry.intro}
        </p>

        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-emerald-900 inline-block">
          {industry.startingPackage}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/appointment-booking/"
            className="px-6 py-3.5 rounded-full bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Free Strategy Call</span>
          </Link>
          <a
            href={getWhatsAppUrl(`👋 *Hi Nadir!* I'd like to discuss marketing & AI automation for my business (${industry.slug}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </section>

      {/* Challenges vs Solutions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-neutral-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-700" />
            <span>Common Bottlenecks in Karachi</span>
          </h2>
          <ul className="space-y-3 text-sm text-neutral-700">
            {industry.challenges.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-700 mt-2 flex-shrink-0" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-neutral-900">
            How Digizier Solves This Stack
          </h2>
          <div className="space-y-4">
            {industry.solutions.map((sol) => (
              <div key={sol.title} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>{sol.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600">{sol.detail}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {industry.stackUsed.map((st) => (
              <span key={st} className="text-xs font-mono px-2.5 py-1 rounded bg-orange-50 text-orange-800">
                {st}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-neutral-900">Recommended Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedServices.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}/`}
              className="p-5 rounded-2xl bg-white border border-gray-200/80 hover:border-orange-300 shadow-soft space-y-2 transition-all"
            >
              <span className="text-[11px] font-bold text-orange-800 bg-orange-50 px-2.5 py-0.5 rounded-full">
                From {svc.startingPrice}
              </span>
              <h3 className="text-base font-bold text-neutral-900">{svc.shortName}</h3>
              <p className="text-xs text-neutral-600 line-clamp-2">{svc.metaDescription}</p>
              <span className="text-xs font-bold text-orange-700 inline-flex items-center gap-1 pt-1">
                View Details <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection faqs={industry.faqs} />
    </div>
  );
}
