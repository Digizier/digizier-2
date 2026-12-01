import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Compass, MessageCircle } from "lucide-react";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description:
    "The page you requested on Digizier could not be found. Explore our Karachi digital marketing, WhatsApp AI chatbot, and n8n automation services.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
      <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold">
        404 — Page Not Found
      </span>
      <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-xl mx-auto">
        The link may have moved or been removed. Use the links below to explore our Karachi digital marketing and AI automation services or message us directly.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>
        <Link
          href="/digital-marketing-agency-karachi/"
          className="px-6 py-3 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-neutral-900 font-semibold text-xs sm:text-sm inline-flex items-center gap-2"
        >
          <Compass className="w-4 h-4 text-orange-700" />
          <span>Karachi Services</span>
        </Link>
        <a
          href={getWhatsAppUrl("👋 *Hi Nadir!* I couldn't find a page on digizier.com and need assistance.")}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
        </a>
      </div>
    </div>
  );
}
