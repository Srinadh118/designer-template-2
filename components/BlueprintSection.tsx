"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Compass, Maximize, Ruler, Sparkles, Layers, Sliders, CheckCircle2 } from "lucide-react";

interface BlueprintZone {
  id: string;
  number: string;
  name: string;
  dimensions: string;
  area: string;
  ceiling: string;
  material: string;
  lightingSpec: string;
  image: string;
  x: number; // percentage in CAD map
  y: number;
  width: number;
  height: number;
}

const BLUEPRINT_ZONES: BlueprintZone[] = [
  {
    id: "foyer",
    number: "01",
    name: "ENTRY THRESHOLD & FOYER",
    dimensions: "4,200mm × 3,100mm",
    area: "13.0 SQ.M",
    ceiling: "3.60m Navona Travertine Portal",
    material: "Honed Tivoli Travertine & Concealed Up-lighting",
    lightingSpec: "Recessed 2700K Linear Graze @ 12W/m",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    x: 10,
    y: 15,
    width: 25,
    height: 30,
  },
  {
    id: "living",
    number: "02",
    name: "DOUBLE HEIGHT LIVING GALLERY",
    dimensions: "9,800mm × 6,400mm",
    area: "62.7 SQ.M",
    ceiling: "6.80m Board-Formed Concrete Void",
    material: "Cast Architectural Concrete & Smoked European Oak",
    lightingSpec: "8° High-CRI Narrow Architectural Spotlights",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    x: 38,
    y: 15,
    width: 52,
    height: 42,
  },
  {
    id: "kitchen",
    number: "03",
    name: "MONOLITHIC ISLAND KITCHEN",
    dimensions: "5,600mm × 4,800mm",
    area: "26.8 SQ.M",
    ceiling: "3.20m Acoustic Plaster Dropped Plane",
    material: "Nero Marquina Quartzite & Black Patinated Steel",
    lightingSpec: "Concealed Perimeter Shadow Reveal @ 3000K",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
    x: 10,
    y: 50,
    width: 25,
    height: 38,
  },
  {
    id: "sanctuary",
    number: "04",
    name: "MASTER SUITE & COURTYARD",
    dimensions: "7,200mm × 5,500mm",
    area: "39.6 SQ.M",
    ceiling: "3.80m Belgian Acoustic Linen Ceiling",
    material: "Belgian Acoustic Linen & Reclaimed Burma Teak",
    lightingSpec: "Indirect Diffuse Lightwell + Floor Accent Ticks",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    x: 38,
    y: 60,
    width: 52,
    height: 28,
  },
];

export default function BlueprintSection() {
  const [activeZone, setActiveZone] = useState<BlueprintZone>(BLUEPRINT_ZONES[1]);
  const [showDimensions, setShowDimensions] = useState(true);

  return (
    <section
      id="blueprint"
      className="relative py-24 md:py-36 px-4 md:px-8 bg-blueprint-cad text-white border-b border-[#2E3440] overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Blueprint Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#2E3440]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold">
              <Compass className="w-3.5 h-3.5" />
              <span>SECTION / 02 • CAD ARCHITECTURAL STUDY</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-white uppercase">
              EVERY LINE HAS <span className="text-[#FF4D00]">A PURPOSE.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              data-cursor="TOGGLE"
              className="px-3 py-1.5 bg-[#1C1F26] border border-[#2E3440] hover:border-[#FF4D00] text-[#E2E0D8] flex items-center gap-2 transition-colors"
            >
              <Ruler className="w-3.5 h-3.5 text-[#FF4D00]" />
              <span>{showDimensions ? "HIDE DIMENSIONS" : "SHOW DIMENSIONS"}</span>
            </button>
            <span className="text-[#777777] hidden sm:inline">SCALE 1:50</span>
          </div>
        </div>

        {/* Interactive Blueprint Board & Inspection Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive 2D Vector CAD Plan Canvas */}
          <div className="lg:col-span-7 bg-[#12141A] border border-[#2E3440] p-4 md:p-6 relative rounded-none shadow-2xl">
            {/* Top Coordinate Ticks */}
            <div className="flex justify-between items-center pb-4 border-b border-[#2E3440] font-mono text-[10px] text-[#777777]">
              <span>DWG-04 // LEVEL +01 FLOOR PLAN</span>
              <span className="text-[#FF4D00] font-bold">INTERACTIVE CAD EXPLORER</span>
              <span>GRID 1200mm MODULAR</span>
            </div>

            {/* Architectural Drawing Viewport */}
            <div className="relative w-full aspect-[4/3] bg-[#0E1015] border border-[#2E3440] my-4 overflow-hidden">
              {/* Drafting Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1C1F26_1px,transparent_1px),linear-gradient(to_bottom,#1C1F26_1px,transparent_1px)] bg-[size:32px_32px] opacity-70" />

              {/* Exterior Wall Envelope Outline */}
              <div className="absolute inset-4 border-2 border-[#4ECDC4]/50 pointer-events-none" />

              {/* Interactive Room Zones */}
              {BLUEPRINT_ZONES.map((zone) => {
                const isSelected = activeZone.id === zone.id;
                return (
                  <button
                    key={zone.id}
                    onClick={() => setActiveZone(zone)}
                    data-cursor="SELECT"
                    style={{
                      left: `${zone.x}%`,
                      top: `${zone.y}%`,
                      width: `${zone.width}%`,
                      height: `${zone.height}%`,
                    }}
                    className={`absolute transition-all duration-300 border text-left p-2 md:p-3 flex flex-col justify-between group ${
                      isSelected
                        ? "bg-[#FF4D00]/20 border-[#FF4D00] shadow-[0_0_20px_rgba(255,77,0,0.3)] z-20"
                        : "bg-[#1C1F26]/60 border-[#2E3440] hover:border-[#4ECDC4] hover:bg-[#1C1F26]/90 z-10"
                    }`}
                  >
                    {/* Corner Crosshair */}
                    <span className="font-mono text-[9px] text-[#FF4D00] font-bold">
                      {zone.number}
                    </span>

                    <div className="space-y-0.5 pointer-events-none">
                      <span className={`font-mono text-[10px] md:text-xs font-bold block truncate ${
                        isSelected ? "text-white" : "text-[#CCCCCC] group-hover:text-white"
                      }`}>
                        {zone.name}
                      </span>
                      {showDimensions && (
                        <span className="font-mono text-[9px] text-[#4ECDC4] block">
                          {zone.dimensions}
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-[8px] text-[#777777] self-end">
                      {zone.area}
                    </span>
                  </button>
                );
              })}

              {/* Dimension Annotations (Ruler Ticks) */}
              {showDimensions && (
                <>
                  <div className="absolute bottom-1 left-10 right-10 flex justify-between font-mono text-[8px] text-[#4ECDC4] border-t border-[#4ECDC4]/40 pt-0.5">
                    <span>| 0.0m</span>
                    <span>↔ SPATIAL SPAN 16,800mm ↔</span>
                    <span>16.8m |</span>
                  </div>
                  <div className="absolute top-10 bottom-10 left-1 flex flex-col justify-between font-mono text-[8px] text-[#4ECDC4] border-l border-[#4ECDC4]/40 pl-0.5">
                    <span>— 12.4m</span>
                    <span className="rotate-90">↕ 12,400mm ↕</span>
                    <span>— 0.0m</span>
                  </div>
                </>
              )}
            </div>

            {/* Quick Room Selector Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              {BLUEPRINT_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setActiveZone(zone)}
                  className={`p-2 border text-left font-mono text-[10px] transition-all ${
                    activeZone.id === zone.id
                      ? "bg-[#FF4D00] border-[#FF4D00] text-white font-bold"
                      : "bg-[#16181F] border-[#2E3440] text-[#AAAAAA] hover:text-white"
                  }`}
                >
                  <span className="block opacity-70">ZONE {zone.number}</span>
                  <span className="truncate block">{zone.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Selected Zone Material & Spatial Realization Deep Dive */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Photography Reveal for Active Zone */}
            <div className="relative w-full aspect-[16/10] bg-[#111111] overflow-hidden border border-[#2E3440] shadow-2xl group">
              <Image
                src={activeZone.image}
                alt={activeZone.name}
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-all duration-700 filter saturate-[0.85] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3 bg-[#FF4D00] text-white font-mono text-[10px] px-2 py-0.5 font-bold">
                REALIZED SPATIAL PHOTO // ZONE {activeZone.number}
              </div>
              <div className="absolute bottom-3 left-3 right-3 font-mono text-xs flex justify-between items-end">
                <span className="text-white font-bold">{activeZone.name}</span>
                <span className="text-[#4ECDC4]">{activeZone.area}</span>
              </div>
            </div>

            {/* Zone Specifications Data Sheet */}
            <div className="p-6 bg-[#12141A] border border-[#2E3440] space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] font-bold uppercase tracking-wider pb-2 border-b border-[#2E3440]">
                <Layers className="w-4 h-4" />
                <span>SPATIAL SPECIFICATION SHEET</span>
              </div>

              <div className="space-y-3 font-mono text-xs divide-y divide-[#2E3440]">
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#777777]">ZONE DIMENSIONS</span>
                  <span className="text-white font-bold">{activeZone.dimensions}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#777777]">TOTAL FLOOR AREA</span>
                  <span className="text-[#FF4D00] font-bold">{activeZone.area}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#777777]">CEILING STRATEGY</span>
                  <span className="text-white font-medium text-right max-w-[220px]">{activeZone.ceiling}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#777777]">PRIMARY MATERIAL</span>
                  <span className="text-[#4ECDC4] font-medium text-right max-w-[220px]">{activeZone.material}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#777777]">LIGHTING APERTURE</span>
                  <span className="text-white font-medium text-right max-w-[220px]">{activeZone.lightingSpec}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
