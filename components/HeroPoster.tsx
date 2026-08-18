"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { STUDIO_CONFIG } from "@/config/studio-config";
import { ArrowDown, Compass, Eye } from "lucide-react";

export default function HeroPoster() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { innerWidth, innerHeight } = window;
      const normalizedX = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const normalizedY = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x: normalizedX, y: normalizedY });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full pt-28 pb-16 md:pt-32 md:pb-24 px-4 md:px-8 flex flex-col justify-between overflow-hidden border-b border-[#C8C6C0] bg-drafting-grid select-none"
    >
      {/* Top Technical Metadata Bar */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-[#C8C6C0] font-mono text-[10px] md:text-[11px] text-[#777777]">
        <div className="flex flex-col">
          <span className="text-[#111111] font-bold">PROJECT CODE</span>
          <span className="text-[#FF4D00]">ST-XYZ // ARCH-2026</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[#111111] font-bold">SPATIAL SCALE</span>
          <span>1:50 DRAFTING MATRIX</span>
        </div>
        <div className="hidden md:flex flex-col">
          <span className="text-[#111111] font-bold">COORDINATES</span>
          <span>{STUDIO_CONFIG.coordinates}</span>
        </div>
        <div className="flex flex-col items-end md:items-start">
          <span className="text-[#111111] font-bold">CURATED ARCHIVE</span>
          <span className="font-semibold text-[#111111]">06 BUILT TYPOLOGIES</span>
        </div>
      </div>

      {/* Main Architectural Composition Area */}
      <div className="max-w-7xl mx-auto w-full my-auto py-8 md:py-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Giant Typographic Choreography (Left & Behind) */}
          <div className="lg:col-span-8 z-10 space-y-2 md:space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs text-[#FF4D00] tracking-widest uppercase">
              <span className="w-6 h-[1.5px] bg-[#FF4D00]" />
              <span>SPATIAL MANIFESTO / 01</span>
            </div>

            <h1
              className="font-display font-black text-5xl sm:text-7xl lg:text-[6.2rem] xl:text-[7rem] leading-[0.88] tracking-tighter text-[#111111] transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${mousePos.x * -12}px, ${mousePos.y * -8}px, 0)`,
              }}
            >
              <span className="block overflow-hidden">
                <span
                  className={`block transition-transform duration-1000 delay-100 ${
                    isLoaded ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  SPACES
                </span>
              </span>
              <span className="block overflow-hidden text-transparent [-webkit-text-stroke:1.5px_#111111] md:[-webkit-text-stroke:2px_#111111] hover:text-[#111111] transition-colors">
                <span
                  className={`block transition-transform duration-1000 delay-200 ${
                    isLoaded ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  DESIGNED
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className={`block transition-transform duration-1000 delay-300 ${
                    isLoaded ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  AROUND YOU.
                </span>
              </span>
            </h1>

            <p className="max-w-xl font-sans text-sm md:text-base text-[#555555] leading-relaxed pt-3">
              A contemporary interior architecture practice exploring material honesty, monolithic massing, and solar choreography. Rejecting conventional luxury clichés in pursuit of pure spatial resonance.
            </p>
          </div>

          {/* Intersecting Architectural Hero Visual (Right & Depth Layer) */}
          <div className="lg:col-span-4 relative mt-6 lg:mt-0">
            <div
              className="relative w-full aspect-[4/5] max-w-md mx-auto bg-[#111111] overflow-hidden border border-[#C8C6C0] shadow-2xl transition-transform duration-700 ease-out group"
              style={{
                transform: `translate3d(${mousePos.x * 14}px, ${mousePos.y * 10}px, 0)`,
              }}
              data-cursor="EXPLORE"
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
                alt="Architectural monolithic interior space"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105 filter saturate-[0.85] contrast-[1.08]"
              />

              {/* Architectural Framing Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent pointer-events-none" />

              {/* Technical CAD Crosshairs on corners */}
              <div className="absolute top-3 left-3 font-mono text-[9px] text-white/80 bg-black/60 px-1.5 py-0.5 tracking-wider border border-white/20">
                + ELEV 0.00
              </div>
              <div className="absolute top-3 right-3 font-mono text-[9px] text-[#FF4D00] bg-black/60 px-1.5 py-0.5 tracking-wider border border-white/20">
                FIG. 01A
              </div>

              {/* Bottom Caption inside Image */}
              <div className="absolute bottom-4 left-4 right-4 text-white font-mono flex items-end justify-between">
                <div>
                  <span className="text-[10px] text-[#FF4D00] uppercase block font-bold">
                    THE MONOLITH HOUSE
                  </span>
                  <span className="text-xs text-white/90 font-sans font-medium">
                    Jubilee Hills, Hyderabad
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FF4D00] flex items-center justify-center text-white">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Dimensional Callout Tag */}
            <div className="hidden sm:flex items-center gap-2 absolute -bottom-5 right-2 bg-[#F2F0EA] border border-[#C8C6C0] px-3 py-1 font-mono text-[10px] text-[#111111] shadow-xs">
              <Compass className="w-3.5 h-3.5 text-[#FF4D00]" />
              <span>ORIENTATION: 32° TRUE NORTH</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scene Transition Bar */}
      <div className="max-w-7xl mx-auto w-full pt-6 border-t border-[#C8C6C0] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#777777]">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 text-[#111111]">
            <span className="w-2 h-2 bg-[#FF4D00]" />
            <strong className="font-semibold">EST. 2018</strong>
          </span>
          <span className="hidden sm:inline text-[#C8C6C0]">|</span>
          <span className="hidden sm:inline">160+ BUILT RESIDENCES & HEADQUARTERS</span>
        </div>

        <a
          href="#projects"
          data-cursor="SCROLL"
          className="group flex items-center gap-2 text-[#111111] hover:text-[#FF4D00] transition-colors"
        >
          <span className="text-[11px] tracking-wider uppercase font-semibold">
            SCROLL TO EXPLORE ARCHIVE
          </span>
          <div className="w-6 h-6 border border-[#C8C6C0] group-hover:border-[#FF4D00] flex items-center justify-center transition-colors">
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </div>
        </a>
      </div>
    </section>
  );
}
