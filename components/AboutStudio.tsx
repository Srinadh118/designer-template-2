"use client";

import React from "react";
import Image from "next/image";
import { STUDIO_CONFIG } from "@/config/studio-config";
import { Compass, Award, Shield, ArrowUpRight } from "lucide-react";

export default function AboutStudio() {
  return (
    <section
      id="studio"
      className="relative py-20 md:py-32 px-4 md:px-8 bg-[#F2F0EA] border-b border-[#C8C6C0] select-none"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#C8C6C0]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold">
              <span>SECTION / 05</span>
              <span>•</span>
              <span>STUDIO PROFILE</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-[#111111] uppercase">
              ABOUT THE PRACTICE <span className="text-[#FF4D00]">/ XYZ</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#777777] max-w-xs">
            FOUNDED IN 2018 IN HYDERABAD. OPERATING INTERNATIONALLY ACROSS ASIA AND EUROPE.
          </span>
        </div>

        {/* Split Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Studio Photography & Origin Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative w-full aspect-[4/3] bg-[#111111] overflow-hidden border border-[#C8C6C0] shadow-xl group">
              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop"
                alt="Studio XYZ Architectural Atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105 filter saturate-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4 bg-black/70 text-white font-mono text-[10px] px-2.5 py-1 border border-white/20">
                <span>ATELIER HQ // JUBILEE HILLS, HYD</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white font-mono flex justify-between items-end">
                <span className="text-xs font-bold uppercase">PHYSICAL DRAFTING ROOM & MODEL ARCHIVE</span>
                <span className="text-[10px] text-[#FF4D00]">EST. {STUDIO_CONFIG.estYear}</span>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <p className="font-sans text-base md:text-lg text-[#222222] leading-relaxed">
                STUDIO XYZ is a multidisciplinary architecture and spatial design studio founded on the conviction that interior environments should be treated as permanent architectural sculptures rather than temporary decorative stages.
              </p>
              <p className="font-sans text-sm md:text-base text-[#555555] leading-relaxed">
                Our practice bridges brutalist massing with delicate Swiss graphic discipline. Working closely with structural engineers, master stone masons, and computational joiners, we deliver turnkey projects that endure for generations.
              </p>
            </div>
          </div>

          {/* Right: Typography Statistics & Metrics Matrix */}
          <div className="lg:col-span-6 space-y-10">
            {/* Statistics Matrix (No Cards, Pure Typography) */}
            <div className="grid grid-cols-2 gap-8 border-b border-[#C8C6C0] pb-10">
              {STUDIO_CONFIG.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="font-display font-black text-5xl sm:text-6xl text-[#111111] block tracking-tighter">
                    {stat.value}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#FF4D00] uppercase block">
                    {stat.label}
                  </span>
                  <span className="font-sans text-xs text-[#777777] block">
                    {stat.sublabel}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Architectural Principles */}
            <div className="space-y-6">
              <div className="font-mono text-xs text-[#111111] font-bold uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#FF4D00]" />
                <span>PRACTICE PRINCIPLES</span>
              </div>

              <div className="space-y-4">
                {STUDIO_CONFIG.principles.map((pr) => (
                  <div
                    key={pr.number}
                    className="p-4 bg-white border border-[#C8C6C0] space-y-1.5 transition-all hover:border-[#111111]"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF4D00]">
                      <span>{pr.number}</span>
                      <span>/</span>
                      <span className="text-[#111111]">{pr.title}</span>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {pr.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
