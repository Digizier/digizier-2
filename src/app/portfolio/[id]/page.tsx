import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Calendar,
  Clock,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { PROJECTS } from "@/data/siteData";
import { SITE_URL, getWhatsAppUrl, buildPageMetadata } from "@/lib/utils";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return {};

  const desc = `${project.title} (${project.category}, ${project.location}): ${project.results}`.slice(0, 155);
  return buildPageMetadata({
    title: `${project.title} Case Study`,
    description: desc,
    path: `/portfolio/${project.id}/`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  const pageUrl = `${SITE_URL}/portfolio/${project.id}/`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio/` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbSchema} />

      <Link
        href="/portfolio/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Selected Work</span>
      </Link>

      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-800">
            {project.category}
          </span>
          <span className="flex items-center gap-1 text-neutral-600 font-medium">
            <MapPin className="w-3.5 h-3.5 text-orange-700" />
            <span>{project.location}</span>
          </span>
          <span className="flex items-center gap-1 text-neutral-600 font-medium">
            <Clock className="w-3.5 h-3.5 text-orange-700" />
            <span>Timeline: {project.timeline}</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
          {project.description}
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-center"
            >
              <span className="text-xl sm:text-2xl font-black text-emerald-900 block">
                {m.value}
              </span>
              <span className="text-xs font-semibold text-emerald-800">{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-3">
          <h2 className="text-xl font-extrabold text-neutral-900">The Challenge</h2>
          <p className="text-sm text-neutral-700 leading-relaxed">{project.challenge}</p>
        </div>
        <div className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-3">
          <h2 className="text-xl font-extrabold text-neutral-900">Engineered Solution</h2>
          <p className="text-sm text-neutral-700 leading-relaxed">{project.solution}</p>
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-gray-200/80 shadow-soft p-6 sm:p-8 space-y-5">
        <h2 className="text-xl font-extrabold text-neutral-900">Deliverables & Tech Stack</h2>
        <ul className="space-y-2.5 text-sm text-neutral-700">
          {project.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-full bg-gray-100 text-neutral-800 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-orange-50 border border-orange-200/80 p-8 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
          Want a Similar System Built for Your Business?
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/appointment-booking/"
            className="px-7 py-3 rounded-full bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book 30-Min Call</span>
          </Link>
          <a
            href={getWhatsAppUrl(`👋 *Hi Nadir!* I saw your *${project.title}* case study and want to build something similar.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Discuss on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
