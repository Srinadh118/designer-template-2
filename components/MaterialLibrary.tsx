"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STUDIO_CONFIG, MaterialItem } from "@/config/studio-config";
import { Sparkles, Globe2, Activity, Leaf, Check } from "lucide-react";

export default function MaterialLibrary() {
  const [activeMaterial, setActiveMaterial] = useState<MaterialItem>(STUDIO_CONFIG.materials[0]);

  return (
    <section
      id="materials"
      className="relative py-20 md:py-32 px-4 md:px-8 bg-[#EAE8E1] border-b border-[#C8C6C0] select-none"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#C8C6C0]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold">
              <span>SECTION / 04</span>
              <span>•</span>
              <span>TACTILE ARCHIVE</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-[#111111] uppercase">
              MATERIAL LIBRARY <span className="text-[#FF4D00]">/ 06</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#777777] max-w-xs">
            RAW TACTILE HONESTY SOURCED FROM CERTIFIED QUARRIES, FORGES, AND SUSTAINABLE FORESTS.
          </span>
        </div>

        {/* Horizontal Material Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STUDIO_CONFIG.materials.map((mat, i) => {
            const isSelected = activeMaterial.id === mat.id;
            return (
              <button
                key={mat.id}
                onClick={() => setActiveMaterial(mat)}
                data-cursor="TOUCH"
                className={`p-3 md:p-4 text-left border transition-all duration-300 flex flex-col justify-between h-28 relative overflow-hidden group ${
                  isSelected
                    ? "bg-[#111111] text-white border-[#111111] shadow-lg"
                    : "bg-[#F2F0EA] text-[#333333] border-[#C8C6C0] hover:border-[#111111]"
                }`}
              >
                <div className="flex justify-between items-center w-full font-mono text-[10px]">
                  <span className={isSelected ? "text-[#FF4D00]" : "text-[#777777]"}>
                    MAT {String(i + 1).padStart(2, "0")}
                  </span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />}
                </div>

                <div className="space-y-0.5">
                  <span className="font-display font-bold text-xs md:text-sm tracking-tight block uppercase">
                    {mat.name.split(" ")[0]}
                  </span>
                  <span className={`font-mono text-[9px] block truncate ${isSelected ? "text-white/70" : "text-[#777777]"}`}>
                    {mat.origin.split(",")[0]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Material Detail Inspection Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#F2F0EA] border border-[#C8C6C0] p-6 md:p-10 shadow-sm">
          {/* Macro Texture Photography Viewport */}
          <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] lg:aspect-auto min-h-[320px] bg-[#111111] overflow-hidden border border-[#C8C6C0] group">
            <Image
              src={activeMaterial.textureImage}
              alt={activeMaterial.name}
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover transition-transform duration-700 group-hover:scale-105 filter saturate-[0.95]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 bg-black/70 text-white font-mono text-[10px] px-2.5 py-1 flex items-center gap-2 border border-white/20">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeMaterial.hexTone }} />
              <span>MACRO SURFACE SCAN</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white font-mono flex justify-between items-end">
              <div>
                <span className="text-[10px] text-[#FF4D00] block uppercase font-bold">PROVENANCE</span>
                <span className="text-sm font-bold">{activeMaterial.origin}</span>
              </div>
              <span className="text-xs text-white/80 border border-white/30 px-2 py-0.5">100% AUTHENTIC</span>
            </div>
          </div>

          {/* Material Physical & Acoustic Specs Table */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] font-bold uppercase tracking-wider">
                <Globe2 className="w-4 h-4" />
                <span>MATERIAL COMPOSITION & PROVENANCE</span>
              </div>

              <h3 className="font-display font-black text-3xl sm:text-4xl text-[#111111]">
                {activeMaterial.name}
              </h3>

              <p className="font-sans text-base text-[#444444] leading-relaxed">
                {activeMaterial.description}
              </p>
            </div>

            {/* Specifications Matrix */}
            <div className="space-y-3 font-mono text-xs border-y border-[#C8C6C0] py-4 divide-y divide-[#C8C6C0]">
              <div className="flex justify-between items-center pt-2">
                <span className="text-[#777777] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
                  <span>TACTILE PROFILE:</span>
                </span>
                <span className="font-bold text-[#111111] text-right">{activeMaterial.tactileFeel}</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[#777777] flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#111111]" />
                  <span>ACOUSTIC RATING:</span>
                </span>
                <span className="font-bold text-[#111111] text-right">{activeMaterial.acousticRating}</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[#777777] flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-[#FF4D00]" />
                  <span>SUSTAINABILITY:</span>
                </span>
                <span className="font-bold text-[#FF4D00] text-right">{activeMaterial.sustainabilityIndex}</span>
              </div>
            </div>

            {/* Ideal Architectural Application */}
            <div className="p-4 bg-white border border-[#C8C6C0] space-y-1 font-mono text-xs">
              <span className="text-[10px] text-[#777777] uppercase block font-semibold">
                RECOMMENDED SPATIAL APPLICATION
              </span>
              <p className="text-[#111111] font-sans text-sm font-medium">
                {activeMaterial.idealApplication}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
