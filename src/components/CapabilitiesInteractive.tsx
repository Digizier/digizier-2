"use client";

import React, { useState } from "react";
import { CAPABILITIES } from "@/data/siteData";

export default function CapabilitiesInteractive() {
  const [activeCapability, setActiveCapability] = useState<string>("01");

  return (
    <div className="lg:col-span-7 space-y-3">
      {CAPABILITIES.map((cap) => {
        const isSelected = activeCapability === cap.number;
        return (
          <button
            type="button"
            key={cap.number}
            onClick={() => setActiveCapability(cap.number)}
            className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
              isSelected
                ? "bg-orange-50/70 border-orange-400 shadow-sm"
                : "bg-white hover:bg-gray-50 border-gray-200/70"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-orange-700 pt-0.5">
                  {cap.number}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-neutral-800 flex-shrink-0">
                {cap.badge}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
