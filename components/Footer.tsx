"use client";

import React from "react";
import { STUDIO_CONFIG } from "@/config/studio-config";
import { ArrowUp, Compass } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#111111] text-white border-t border-[#2E3440] pt-16 pb-12 px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top 12-Column Blueprint Grid Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/15">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-2xl tracking-tighter text-white">
                {STUDIO_CONFIG.name}
              </span>
              <span className="font-mono text-[9px] px-1.5 py-0.5 bg-[#FF4D00] text-white font-bold">
                {STUDIO_CONFIG.code}
              </span>
            </div>
            <p className="font-sans text-xs text-[#888888] max-w-sm leading-relaxed">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <span className="text-[#FF4D00] font-bold block uppercase">ATELIER LOCATION</span>
            <p className="text-[#AAAAAA] leading-relaxed text-[11px]">
              {STUDIO_CONFIG.contact.address}
            </p>
            <span className="text-[#666666] text-[10px] block">{STUDIO_CONFIG.coordinates}</span>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <span className="text-[#FF4D00] font-bold block uppercase">ARCHITECTURE ARCHIVE</span>
            <ul className="space-y-1.5 text-[#AAAAAA] text-[11px]">
              <li>
                <a href={STUDIO_CONFIG.contact.socials.archDaily} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  ARCHDAILY MONOGRAPHS →
                </a>
              </li>
              <li>
                <a href={STUDIO_CONFIG.contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  INSTAGRAM PHOTO LOGS →
                </a>
              </li>
              <li>
                <a href={STUDIO_CONFIG.contact.socials.behance} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  BEHANCE 3D MODELS →
                </a>
              </li>
              <li>
                <a href={STUDIO_CONFIG.contact.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LINKEDIN PRACTICE →
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end font-mono text-xs">
            <button
              onClick={scrollToTop}
              data-cursor="TOP"
              className="p-3 bg-white/10 hover:bg-[#FF4D00] text-white border border-white/20 transition-colors flex items-center gap-1.5"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] text-[#666666] mt-4 md:mt-0">SCALE 1:1 FINAL</span>
          </div>
        </div>

        {/* Bottom System Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] text-[#777777]">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {STUDIO_CONFIG.name}. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">ISO 9001 / PASSIVE HOUSE CERTIFIED</span>
          </div>

          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#FF4D00]" />
            <span className="text-white/80">DESIGNED AS AN ARCHITECTURAL OBJECT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
