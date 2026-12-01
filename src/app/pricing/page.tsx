import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MessageCircle,
  Calendar,
  ArrowRight,
  Info,
  Tag,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { PRICING_PACKAGES } from "@/data/seoPagesData";
import {
  SITE_URL,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
  buildPageMetadata,
} from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "PKR Pricing — Ads, AI & Web Karachi",
  description:
    "Transparent PKR pricing in Karachi: Meta Ads from PKR 20k/mo, Google Ads from PKR 22k/mo, WhatsApp AI from PKR 25k & Next.js sites from PKR 25k.",
  path: "/pricing/",
});

const PRICING_FAQS = [
  {
    question: "Is Meta or Google ad spend included in the monthly management fee?",
    answer:
      "No. Our monthly fees (from PKR 20,000/mo for Meta Ads and PKR 22,000/mo for Google Ads) cover strategy, tracking, campaign setup, and ongoing optimization. Your actual ad budget goes directly to Meta or Google from your own card/account so you see every rupee spent.",
  },
  {
    question: "Are there recurring monthly charges for WhatsApp AI chatbots or websites?",
    answer:
      "Websites and single n8n workflows are one-time builds with full ownership handover (and $0 monthly serverless hosting on Cloudflare/Vercel for static sites). WhatsApp AI chatbots have a one-time setup fee (from PKR 25,000) plus an optional PKR 5,000/month maintenance & prompt-tuning plan, while Meta Cloud API / LLM tokens are billed directly at cost.",
  },
  {
    question: "Can I start with a small package and scale later?",
    answer:
      "Yes. Many Karachi clients start with one n8n workflow (PKR 15,000) or a Starter WhatsApp Bot (PKR 25,000) or a single Meta Ads campaign, prove ROI first, and then expand.",
  },
  {
    question: "Do you offer a free discovery call before I commit?",
    answer:
      "Yes—your first 30-minute discovery call with Nadir Habib is free, with zero pressure and clear PKR estimates tailored to your goals.",
  },
];

export default function PricingPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing/` },
    ],
  };

  const categories = ["AI & Automation", "Digital Marketing", "Web & E-Commerce"] as const;

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold">
          <Tag className="w-3.5 h-3.5" />
          <span>Transparent Karachi PKR Pricing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
          Reasonable, Transparent PKR Pricing.
        </h1>
        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
          No hidden agency markups or vague &quot;contact for quote&quot; mystery. Know your exact starting investment upfront—ad spend always stays 100% separate and transparent in your own account.
        </p>
      </div>

      {/* Transparency Note */}
      <div className="rounded-2xl bg-orange-50 border border-orange-200/80 p-5 flex items-start gap-3 max-w-4xl mx-auto">
        <Info className="w-5 h-5 text-orange-700 flex-shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
          <strong>100% Transparent Billing:</strong> Management fees cover Digizier&apos;s engineering, campaign strategy, and optimization. Meta/Google ad spend, domain renewals, and WhatsApp Cloud API conversation fees are paid directly by you to the platform with full ownership.
        </p>
      </div>

      {/* Pricing Grouped by Category */}
      {categories.map((cat) => {
        const items = PRICING_PACKAGES.filter((p) => p.category === cat);
        return (
          <section key={cat} className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 border-b border-gray-200 pb-3">
              {cat}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`rounded-3xl bg-white p-6 sm:p-7 flex flex-col justify-between transition-all ${
                    pkg.popular
                      ? "border-2 border-orange-600 shadow-card"
                      : "border border-gray-200/80 shadow-soft"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange-800 bg-orange-50 px-2.5 py-0.5 rounded-full">
                        {pkg.category}
                      </span>
                      {pkg.popular && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-neutral-900 text-white px-2.5 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-900">
                        {pkg.name}
                      </h3>
                      <div className="mt-2">
                        <span className="text-2xl sm:text-3xl font-black text-neutral-900">
                          {pkg.price}
                        </span>
                        <span className="block text-xs text-neutral-600 mt-0.5 font-medium">
                          {pkg.billing}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {pkg.summary}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-gray-100 text-xs sm:text-sm text-neutral-700">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {pkg.note && (
                      <p className="text-[11px] text-neutral-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                        Note: {pkg.note}
                      </p>
                    )}
                  </div>

                  <div className="pt-6 mt-5 border-t border-gray-100 space-y-2.5">
                    <a
                      href={getWhatsAppUrl(
                        `👋 *Hi Nadir!* I'm interested in the *${pkg.name}* (${pkg.price}) package. Let's discuss.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Start on WhatsApp</span>
                    </a>
                    <Link
                      href={`/services/${pkg.serviceSlug}/`}
                      className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-neutral-800 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Service Specs & FAQs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* Consulting Note */}
      <section className="rounded-3xl bg-neutral-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
            Not sure where to start?
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Book a Free 30-Min Discovery Call (or Deep Audit for PKR 10,000)
          </h2>
          <p className="text-sm text-neutral-300">
            Start with a free 30-minute strategy call at {WHATSAPP_DISPLAY}. Want a written 90-day ad + automation blueprint? Our PKR 10,000 deep audit is 100% credited toward your project if you proceed.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <Link
            href="/appointment-booking/"
            className="px-6 py-3.5 rounded-full bg-orange-700 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Free Call</span>
          </Link>
        </div>
      </section>

      <FaqSection
        title="Pricing & Billing Questions"
        subtitle="Everything you need to know about PKR retainers, ad spend, and ownership."
        faqs={PRICING_FAQS}
      />
    </div>
  );
}
