import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  CheckCircle2,
  MessageCircle,
  Calendar,
  ArrowRight,
  MapPin,
  Layers,
  BookOpen,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { KARACHI_SERVICE_PAGES } from "@/data/seoPagesData";
import { PROJECTS, BLOG_POSTS } from "@/data/siteData";
import {
  SITE_URL,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
  buildPageMetadata,
} from "@/lib/utils";

export function generateStaticParams() {
  return KARACHI_SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = KARACHI_SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function KarachiServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = KARACHI_SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedProject = PROJECTS.find((p) => p.id === service.relatedProjectId) || PROJECTS[0];
  const relatedBlogs = BLOG_POSTS.filter((b) => service.relatedBlogSlugs.includes(b.slug));
  const pageUrl = `${SITE_URL}/services/${service.slug}/`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
      { "@type": "ListItem", position: 3, name: service.shortName, item: pageUrl },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.shortName,
    description: service.metaDescription,
    url: pageUrl,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "City",
      name: "Karachi",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: service.startingPrice.replace(/[^0-9]/g, "") || "25000",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-neutral-600 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-orange-700">
          Home
        </Link>
        <span>/</span>
        <Link href="/services/" className="hover:text-orange-700">
          Services
        </Link>
        <span>/</span>
        <span className="font-semibold text-neutral-900">{service.shortName}</span>
      </nav>

      {/* Hero */}
      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 lg:p-12 space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>{service.badge}</span>
          </span>
          <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Starting from {service.startingPrice}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight leading-[1.12] max-w-4xl">
          {service.h1}
        </h1>

        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
          {service.intro}
        </p>

        <p className="text-xs sm:text-sm font-semibold text-neutral-700 bg-orange-50/70 border border-orange-200/60 px-4 py-2.5 rounded-xl inline-block">
          {service.priceNote}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href={`/appointment-booking/?service=${encodeURIComponent(service.shortName)}`}
            className="px-6 py-3.5 rounded-full bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Free 30-Min Call</span>
          </Link>
          <a
            href={getWhatsAppUrl(`👋 *Hi Nadir!* I want to discuss *${service.shortName}* (starting ${service.startingPrice}) for my business in Karachi.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </section>

      {/* PKR Pricing Tiers */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
            Transparent PKR Pricing for {service.shortName}
          </h2>
          <p className="text-sm text-neutral-600">
            Clear scope upfront. Replies within 1 working day (Mon–Sat).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.tiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-neutral-900">{tier.name}</h3>
                <div>
                  <span className="text-2xl sm:text-3xl font-black text-neutral-900">
                    {tier.price}
                  </span>
                  <span className="block text-xs text-neutral-600 mt-0.5">
                    {tier.billing}
                  </span>
                </div>
                <ul className="space-y-2 pt-3 border-t border-gray-100 text-xs sm:text-sm text-neutral-700">
                  {tier.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(`👋 *Hi Nadir!* I'd like to start with *${tier.name}* (${tier.price}) under ${service.shortName}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-xs sm:text-sm font-bold text-center transition-colors"
              >
                Get Started on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Why Karachi & Deliverables */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900">
            {service.whyKarachi.heading}
          </h2>
          <ul className="space-y-3 text-sm text-neutral-700">
            {service.whyKarachi.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-700 flex-shrink-0 mt-1" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-orange-50/70 border border-orange-200/70 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-800 uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Core Deliverables</span>
          </div>
          <ul className="space-y-2.5 text-sm text-neutral-800">
            {service.deliverables.map((del) => (
              <li key={del} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-700 flex-shrink-0 mt-2" />
                <span>{del}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4-Step Execution */}
      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-10 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
          How We Deliver in 4 Steps
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.processSteps.map((st) => (
            <div
              key={st.step}
              className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70 space-y-2"
            >
              <span className="font-mono text-xl font-black text-orange-700 block">
                {st.step}
              </span>
              <h3 className="text-sm font-bold text-neutral-900">{st.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study + Related Guides */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl bg-neutral-900 text-white p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase text-orange-300">
              Related Case Study • {relatedProject.location}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">{relatedProject.title}</h2>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {relatedProject.description}
            </p>
            <div className="p-3 rounded-xl bg-white/10 text-xs text-emerald-300 font-medium">
              Outcome: {relatedProject.results}
            </div>
          </div>
          <Link
            href={`/portfolio/${relatedProject.id}/`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-300 hover:underline"
          >
            Read Full Case Study <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-800 uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Related Karachi Cost & Implementation Guides</span>
          </div>
          <div className="space-y-3">
            {relatedBlogs.map((blog) => (
              <Link
                key={blog.slug}
                href={`/blog/${blog.slug}/`}
                className="block p-4 rounded-2xl bg-gray-50 hover:bg-orange-50/60 border border-gray-200/70 transition-colors"
              >
                <h3 className="text-sm font-bold text-neutral-900 hover:text-orange-700">
                  {blog.title}
                </h3>
                <p className="text-xs text-neutral-600 mt-1 line-clamp-2">{blog.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FaqSection
        title={`${service.shortName} — Frequently Asked Questions`}
        faqs={service.faqs}
      />

      {/* Cross-link back to Karachi Hub */}
      <div className="text-center text-xs text-neutral-600">
        Explore all{" "}
        <Link href="/digital-marketing-agency-karachi/" className="font-bold text-orange-700 hover:underline">
          Karachi Digital Marketing & AI Services
        </Link>{" "}
        or compare{" "}
        <Link href="/pricing/" className="font-bold text-orange-700 hover:underline">
          all PKR pricing packages
        </Link>
        .
      </div>
    </div>
  );
}
