"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STUDIO_CONFIG, ServiceItem } from "@/config/studio-config";
import { ArrowUpRight, CheckCircle2, Clock, Maximize2, Shield } from "lucide-react";

export default function ServicesArchive() {
  const [activeService, setActiveService] = useState<ServiceItem>(STUDIO_CONFIG.services[0]);

  return (
    <section
      id="services"
      className="relative py-20 md:py-32 px-4 md:px-8 bg-[#F2F0EA] border-b border-[#C8C6C0] select-none"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#C8C6C0]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold">
              <span>SECTION / 03</span>
              <span>•</span>
              <span>PRACTICE TYPOLOGIES</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-[#111111] uppercase">
              SERVICES ARCHIVE <span className="text-[#FF4D00]">/ 05</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#777777] max-w-xs">
            COMPREHENSIVE ARCHITECTURAL EXECUTION FROM CONCEPT TO 5-YEAR COMMISSION GUARANTEE.
          </span>
        </div>

        {/* Dynamic Interactive Layout: Left Massive Numbered List / Right Visual Realization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Massive Numbered Interactive Typology List */}
          <div className="lg:col-span-7 divide-y divide-[#C8C6C0] border-y border-[#C8C6C0]">
            {STUDIO_CONFIG.services.map((service) => {
              const isActive = activeService.number === service.number;
              return (
                <div
                  key={service.number}
                  onMouseEnter={() => setActiveService(service)}
                  onClick={() => setActiveService(service)}
                  data-cursor="SERVICE"
                  className={`group py-6 md:py-8 px-4 cursor-pointer transition-all duration-300 ${
                    isActive ? "bg-[#EAE8E1] border-l-4 border-l-[#FF4D00]" : "hover:bg-white/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-base font-bold transition-colors ${
                          isActive ? "text-[#FF4D00]" : "text-[#777777] group-hover:text-[#111111]"
                        }`}>
                          {service.number}
                        </span>
                        <span className="font-mono text-[10px] text-[#777777] uppercase tracking-wider">
                          {service.category}
                        </span>
                      </div>

                      <h3 className={`font-display font-black text-2xl sm:text-3xl md:text-4xl tracking-tight transition-all duration-300 ${
                        isActive ? "text-[#111111] translate-x-1" : "text-[#555555] group-hover:text-[#111111]"
                      }`}>
                        {service.title}
                      </h3>

                      {isActive && (
                        <p className="font-sans text-sm text-[#444444] pt-2 leading-relaxed max-w-xl animate-in fade-in duration-300">
                          {service.description}
                        </p>
                      )}
                    </div>

                    <div className={`w-9 h-9 border flex items-center justify-center transition-all shrink-0 ${
                      isActive ? "bg-[#FF4D00] border-[#FF4D00] text-white" : "border-[#C8C6C0] text-[#777777]"
                    }`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Visual Portal with Photography & Deliverables Sheet */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="relative w-full aspect-[4/3] bg-[#111111] overflow-hidden border border-[#C8C6C0] shadow-xl group">
              <Image
                src={activeService.image}
                alt={activeService.title}
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-all duration-700 filter saturate-[0.9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3 bg-[#111111]/80 text-white font-mono text-[10px] px-2.5 py-1 border border-white/20">
                <span>TYPOLOGY SPEC // {activeService.number}</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white font-mono flex justify-between items-end">
                <span className="text-xs font-bold uppercase">{activeService.title}</span>
                <span className="text-[10px] text-[#FF4D00] bg-black/60 px-2 py-0.5">{activeService.timeline}</span>
              </div>
            </div>

            {/* Deliverables Data Sheet */}
            <div className="p-6 bg-white border border-[#C8C6C0] space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#C8C6C0] font-mono text-xs">
                <span className="font-bold text-[#111111] uppercase flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#FF4D00]" />
                  <span>KEY DELIVERABLES</span>
                </span>
                <span className="text-[#777777]">SCALE: {activeService.scale}</span>
              </div>

              <div className="space-y-2 font-mono text-xs">
                {activeService.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[#333333]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#C8C6C0] flex items-center justify-between font-mono text-xs text-[#777777]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#111111]" />
                  <span>EXECUTION TIMELINE:</span>
                </span>
                <span className="font-bold text-[#111111]">{activeService.timeline}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
