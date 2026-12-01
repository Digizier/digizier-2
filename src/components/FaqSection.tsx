import React from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
}

export default function FaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Clear, direct answers in plain language — no hidden fees or vague promises.",
  faqs,
}: FaqSectionProps) {
  return (
    <section className="rounded-3xl bg-white border border-gray-200/80 shadow-card p-6 sm:p-10 space-y-6">
      <div className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 text-orange-800 text-xs font-semibold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Questions & Answers</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-neutral-600">{subtitle}</p>
      </div>

      <div className="divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
        {faqs.map((faq, idx) => (
          <details key={faq.question} open={idx === 0} className="group py-4">
            <summary className="list-none cursor-pointer w-full flex items-start justify-between gap-4 text-left font-bold text-sm sm:text-base text-neutral-900 hover:text-orange-700 transition-colors">
              <span>{faq.question}</span>
              <ChevronDown className="w-5 h-5 text-neutral-600 group-open:rotate-180 group-open:text-orange-700 flex-shrink-0 mt-0.5 transition-transform duration-200" />
            </summary>
            <p className="mt-2.5 text-xs sm:text-sm text-neutral-700 leading-relaxed">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
