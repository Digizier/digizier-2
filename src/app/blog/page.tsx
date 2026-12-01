import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { BLOG_POSTS } from "@/data/siteData";
import { SITE_URL, getWhatsAppUrl } from "@/lib/utils";

export default function BlogPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog & Cost Guides", item: `${SITE_URL}/blog/` },
    ],
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />

      {/* Blog Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 text-orange-800 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Karachi Cost Guides & Technical Playbooks</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
          Digital Marketing & AI Automation Guides.
        </h1>
        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
          Honest PKR cost breakdowns, WhatsApp Cloud API walkthroughs, Meta/Google Ads strategies, and n8n automation guides written by Nadir Habib.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="rounded-3xl bg-white border border-gray-200/80 shadow-soft hover:shadow-card hover:border-orange-300 transition-all p-6 sm:p-7 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800">
                  {post.category}
                </span>
                <div className="flex items-center gap-3 text-neutral-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.updatedDate}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </span>
                </div>
              </div>

              <Link href={`/blog/${post.slug}/`} className="block group">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-orange-700 transition-colors leading-snug">
                  {post.title}
                </h2>
              </Link>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-gray-100 text-neutral-700 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <Link
                href={`/blog/${post.slug}/`}
                className="text-xs sm:text-sm font-bold text-orange-700 hover:text-orange-800 inline-flex items-center gap-1.5"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/services/${post.relatedServiceSlug}/`}
                className="text-xs font-medium text-neutral-600 hover:text-neutral-900"
              >
                Related Service →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Consultation Banner */}
      <div className="rounded-3xl bg-neutral-900 text-white p-8 sm:p-12 text-center space-y-4">
        <h2 className="text-xl sm:text-3xl font-extrabold text-white">
          Want a Custom Marketing & Automation Audit?
        </h2>
        <p className="text-sm text-neutral-300 max-w-lg mx-auto">
          We review your existing Meta/Google ad accounts, website speed, and manual WhatsApp workflows to show you exact quick wins.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/appointment-booking/"
            prefetch={false}
            className="px-6 py-3 rounded-full bg-orange-700 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
          >
            Schedule 30-Min Discovery Call
          </Link>
          <a
            href={getWhatsAppUrl("👋 *Hi Nadir!* I want to request a digital marketing & automation audit for my business.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
