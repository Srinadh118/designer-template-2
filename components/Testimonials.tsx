"use client";

import React, { useState } from "react";
import { STUDIO_CONFIG } from "@/config/studio-config";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = STUDIO_CONFIG.testimonials;
  const current = items[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 bg-[#EAE8E1] border-b border-[#C8C6C0] select-none">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Tag */}
        <div className="flex justify-between items-center pb-6 border-b border-[#C8C6C0] font-mono text-xs text-[#777777]">
          <div className="flex items-center gap-2">
            <span className="text-[#FF4D00] font-bold">COMMISSIONED PERSPECTIVES</span>
            <span>•</span>
            <span>CLIENT APPRAISALS</span>
          </div>
          <span>
            {String(currentIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>

        {/* Big Editorial Quote */}
        <div className="min-h-[220px] flex flex-col justify-between space-y-8 animate-in fade-in duration-300">
          <blockquote className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-[#111111] leading-tight tracking-tight">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          {/* Client Metadata */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 border-t border-[#C8C6C0]">
            <div className="space-y-1">
              <span className="font-mono text-sm font-bold text-[#111111] uppercase block">
                {current.client}
              </span>
              <span className="font-sans text-xs text-[#555555] block">
                {current.role} • <strong className="text-[#FF4D00] font-mono">{current.project}</strong> ({current.location})
              </span>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                onClick={handlePrev}
                data-cursor="PREV"
                aria-label="Previous Testimonial"
                className="w-10 h-10 bg-[#F2F0EA] border border-[#C8C6C0] hover:border-[#111111] flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                data-cursor="NEXT"
                aria-label="Next Testimonial"
                className="w-10 h-10 bg-[#111111] text-white border border-[#111111] hover:bg-[#FF4D00] hover:border-[#FF4D00] flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
