import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { BLOG_POSTS } from "@/data/siteData";
import {
  BRAND_NAME,
  FOUNDER_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
  buildPageMetadata,
} from "@/lib/utils";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}/`,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const pageUrl = `${SITE_URL}/blog/${post.slug}/`;
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
      { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}/images/nadir-habib.jpg`,
    datePublished: post.isoPublishedDate,
    dateModified: post.isoUpdatedDate,
    url: pageUrl,
    author: { "@id": `${SITE_URL}/#founder` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: pageUrl,
    keywords: post.tags.join(", "),
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />

      {/* Back + Breadcrumb */}
      <div className="space-y-3">
        <Link
          href="/blog/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Guides & Articles</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-600">
          <span className="font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800">
            {post.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Updated: {post.updatedDate}</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTime}</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-sm text-neutral-600">
          By <Link href="/about/" className="font-semibold text-neutral-900 hover:text-orange-700">{FOUNDER_NAME}</Link> • {BRAND_NAME} Karachi
        </p>
      </div>

      {/* Quick Direct Answer Box (AEO / AI Overview friendly) */}
      <div className="rounded-2xl bg-orange-50 border border-orange-200/80 p-5 sm:p-6 space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-800">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Quick Answer</span>
        </div>
        <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-medium">
          {post.quickAnswer}
        </p>
      </div>

      {/* Article Body */}
      <article className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-10 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
        <div className="space-y-4">
          {post.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {post.sections.map((sec) => (
          <section key={sec.heading} className="space-y-4 pt-4 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {sec.bullets && (
              <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {sec.table && (
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead className="bg-gray-50 text-neutral-900 font-bold">
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h} className="p-3 border-b border-gray-200">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-orange-50/30">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`p-3 ${cIdx === 0 ? "font-semibold text-neutral-900" : ""}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {/* Related Service Link */}
        <div className="p-5 rounded-2xl bg-neutral-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
              Need help implementing this in Karachi?
            </span>
            <p className="text-sm font-bold">{post.relatedServiceLabel}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`/services/${post.relatedServiceSlug}/`}
              className="px-4 py-2.5 rounded-full bg-orange-700 hover:bg-orange-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>View Service & Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={getWhatsAppUrl(`👋 *Hi Nadir!* I read "${post.title}" and want to discuss this for my business.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </article>

      {/* FAQs */}
      {post.faqs.length > 0 && (
        <FaqSection
          title="Common Questions About This Topic"
          faqs={post.faqs}
        />
      )}

      {/* Related Articles */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-neutral-900">More Karachi Guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherPosts.map((op) => (
            <Link
              key={op.slug}
              href={`/blog/${op.slug}/`}
              className="p-5 rounded-2xl bg-white border border-gray-200/80 hover:border-orange-300 shadow-soft transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase text-orange-800 bg-orange-50 px-2 py-0.5 rounded-full">
                  {op.category}
                </span>
                <h3 className="text-sm font-bold text-neutral-900 line-clamp-2">
                  {op.title}
                </h3>
              </div>
              <span className="text-xs font-semibold text-orange-700 inline-flex items-center gap-1">
                Read Guide <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
