"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function StudioStatement() {
  const [mouseShift, setMouseShift] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const shift = (e.clientX / window.innerWidth - 0.5) * 24; // -12 to 12
      setMouseShift(shift);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative py-24 md:py-40 px-4 md:px-8 bg-[#111111] text-white border-b border-[#2E3440] overflow-hidden select-none">
      {/* Top Coordinate Ticks */}
      <div className="max-w-7xl mx-auto flex justify-between items-center pb-8 border-b border-white/10 font-mono text-[10px] text-white/50">
        <span className="text-[#FF4D00] font-bold">MANIFESTO // 01</span>
        <span>HYDERABAD • LONDON • SINGAPORE</span>
        <span>PHILOSOPHY OF PERMANENCE</span>
      </div>

      {/* Main Kinetic Typography Grid */}
      <div className="max-w-7xl mx-auto py-12 md:py-20 relative">
        <div className="space-y-4 md:space-y-6">
          <div
            className="transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${mouseShift * 0.5}px)` }}
          >
            <span className="font-display font-black text-4xl sm:text-7xl lg:text-[7.5rem] tracking-tighter leading-none text-white block">
              WE BELIEVE
            </span>
          </div>

          <div
            className="flex flex-col lg:flex-row lg:items-center gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${mouseShift * -0.8}px)` }}
          >
            <span className="font-display font-black text-4xl sm:text-7xl lg:text-[6.5rem] tracking-tighter leading-none text-transparent [-webkit-text-stroke:1.5px_#FFFFFF] lg:[-webkit-text-stroke:2px_#FFFFFF] hover:text-white transition-colors">
              A SPACE SHOULD NOT
            </span>
            <div className="hidden lg:block w-48 h-20 relative overflow-hidden border border-white/30 shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
                alt="Architectural detail"
                fill
                className="object-cover filter grayscale contrast-125"
              />
            </div>
          </div>

          <div
            className="transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${mouseShift * 0.7}px)` }}
          >
            <span className="font-display font-black text-4xl sm:text-7xl lg:text-[7.5rem] tracking-tighter leading-none text-white block">
              ONLY LOOK GOOD.
            </span>
          </div>

          <div
            className="flex items-center gap-4 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${mouseShift * -1.2}px)` }}
          >
            <span className="w-12 sm:w-20 h-1 bg-[#FF4D00] inline-block" />
            <span className="font-display font-black text-4xl sm:text-7xl lg:text-[7.5rem] tracking-tighter leading-none text-[#FF4D00] block">
              IT SHOULD FEEL RIGHT.
            </span>
          </div>
        </div>

        {/* Floating Annotations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 mt-8 border-t border-white/10 font-sans text-sm text-white/70">
          <div className="space-y-2">
            <span className="font-mono text-xs text-[#FF4D00] uppercase block font-bold">01 / PERCEPTION</span>
            <p className="leading-relaxed">
              We engineer spaces around acoustic dampening, tactile surfaces, and subtle light gradients rather than superficial trends.
            </p>
          </div>
          <div className="space-y-2">
            <span className="font-mono text-xs text-[#FF4D00] uppercase block font-bold">02 / TIMELESSNESS</span>
            <p className="leading-relaxed">
              True luxury does not clamor for attention. It exists in the weight of a solid brass handle, the coolness of travertine, and the silence of a well-proportioned room.
            </p>
          </div>
          <div className="space-y-2">
            <span className="font-mono text-xs text-[#FF4D00] uppercase block font-bold">03 / CONTEXT</span>
            <p className="leading-relaxed">
              Every design responds directly to the local solar path, indigenous masonry crafts, and the specific daily rituals of its inhabitants.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
