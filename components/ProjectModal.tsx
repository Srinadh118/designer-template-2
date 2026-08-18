"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Project, STUDIO_CONFIG } from "@/config/studio-config";
import { X, ArrowRight, ArrowLeft, Maximize2, Compass, Layers, ShieldCheck, MapPin, Calendar } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
}

export default function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = STUDIO_CONFIG.projects.findIndex((p) => p.id === project.id);
  const prevProject = STUDIO_CONFIG.projects[(currentIndex - 1 + STUDIO_CONFIG.projects.length) % STUDIO_CONFIG.projects.length];
  const nextProject = STUDIO_CONFIG.projects[(currentIndex + 1) % STUDIO_CONFIG.projects.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111111]/90 backdrop-blur-md p-2 md:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-6xl bg-[#F2F0EA] border border-[#C8C6C0] text-[#111111] shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Top Architectural Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#C8C6C0] bg-[#EAE8E1] shrink-0">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="bg-[#FF4D00] text-white px-2 py-0.5 font-bold tracking-widest">
              PROJECT / {project.index}
            </span>
            <span className="hidden sm:inline text-[#777777]">|</span>
            <span className="font-semibold uppercase tracking-wider hidden sm:inline">
              {project.typology} ARCHITECTURE
            </span>
            <span className="text-[#777777] hidden md:inline">• {project.coordinates}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Project Modal"
            data-cursor="CLOSE"
            className="p-2 hover:bg-[#FF4D00] hover:text-white transition-colors border border-[#C8C6C0] flex items-center gap-1.5 font-mono text-xs"
          >
            <span>ESC</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-6 md:p-10 space-y-10">
          {/* Main Title & Editorial Headline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#C8C6C0]">
            <div className="lg:col-span-8 space-y-2">
              <span className="font-mono text-xs text-[#FF4D00] font-bold tracking-widest uppercase">
                {project.subtitle}
              </span>
              <h2 id="project-modal-title" className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-[#111111]">
                {project.title}
              </h2>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 gap-4 font-mono text-xs text-[#555555] bg-white/70 p-4 border border-[#C8C6C0]">
              <div>
                <span className="block text-[10px] text-[#777777]">LOCATION</span>
                <span className="font-semibold text-[#111111]">{project.location}</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#777777]">COMPLETED</span>
                <span className="font-semibold text-[#111111]">{project.year}</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#777777]">SPATIAL AREA</span>
                <span className="font-semibold text-[#FF4D00]">{project.area}</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#777777]">STATUS</span>
                <span className="font-semibold text-[#111111]">{project.status}</span>
              </div>
            </div>
          </div>

          {/* Primary High-Resolution Gallery Hero */}
          <div className="space-y-3">
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-[#111111] overflow-hidden border border-[#C8C6C0]">
              <Image
                src={project.gallery[activeImageIndex] || project.heroImage}
                alt={project.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover transition-all duration-700 filter saturate-[0.9]"
              />
              <div className="absolute top-3 left-3 bg-[#111111]/80 text-white font-mono text-[10px] px-2.5 py-1 flex items-center gap-2 border border-white/20">
                <span>VIEW {String(activeImageIndex + 1).padStart(2, "0")} / {String(project.gallery.length).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {project.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`relative aspect-[16/10] overflow-hidden border-2 transition-all ${
                    activeImageIndex === i ? "border-[#FF4D00] scale-[1.02]" : "border-[#C8C6C0] opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`Gallery view ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Architectural Intent & Story Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] font-bold uppercase tracking-wider">
                <span className="w-3 h-3 bg-[#FF4D00]" />
                <span>DESIGN CONCEPT & SPATIAL PHILOSOPHY</span>
              </div>
              <p className="font-sans text-base md:text-lg text-[#222222] leading-relaxed">
                {project.description}
              </p>
              <div className="p-4 bg-[#EAE8E1] border-l-4 border-[#FF4D00] font-sans text-sm text-[#444444] italic">
                &ldquo;{project.concept}&rdquo;
              </div>
              <p className="font-sans text-sm text-[#555555] leading-relaxed">
                <strong className="text-[#111111] font-mono text-xs uppercase block mb-1">Architectural Methodology:</strong>
                {project.architecturalNotes}
              </p>
            </div>

            {/* Technical Specifications Matrix */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#111111] font-bold uppercase tracking-wider border-b border-[#C8C6C0] pb-2">
                <ShieldCheck className="w-4 h-4 text-[#FF4D00]" />
                <span>TECHNICAL MATRIX</span>
              </div>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-[#C8C6C0]/50">
                  <span className="text-[#777777]">CEILING HEIGHT</span>
                  <span className="font-bold text-[#111111]">{project.stats.ceilingHeight}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#C8C6C0]/50">
                  <span className="text-[#777777]">GLAZING SPEC</span>
                  <span className="font-bold text-[#111111]">{project.stats.glazingRatio}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#C8C6C0]/50">
                  <span className="text-[#777777]">ACOUSTIC RATING</span>
                  <span className="font-bold text-[#111111]">{project.stats.acousticIndex}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#C8C6C0]/50">
                  <span className="text-[#777777]">SUSTAINABILITY</span>
                  <span className="font-bold text-[#FF4D00]">{project.stats.energyRating}</span>
                </div>
              </div>

              {/* Material Palette Chips */}
              <div className="pt-2">
                <span className="font-mono text-[10px] text-[#777777] uppercase block mb-2">
                  CURATED MATERIAL SPECIFICATIONS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.materials.map((m, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-white border border-[#C8C6C0] font-mono text-[11px] text-[#111111]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Blueprint Layout Table */}
          <div className="pt-4 border-t border-[#C8C6C0] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#111111] font-bold uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FF4D00]" />
                <span>CAD SPATIAL BREAKDOWN & DIMENSION SCHEDULE</span>
              </span>
              <span className="font-mono text-[10px] text-[#777777]">SCALE 1:50 METRIC</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.blueprintLayout.map((zone, idx) => (
                <div key={idx} className="p-3 bg-white border border-[#C8C6C0] space-y-1">
                  <div className="flex justify-between items-center font-mono text-xs">
                    <span className="font-bold text-[#111111]">{zone.room}</span>
                    <span className="text-[#FF4D00] font-semibold">{zone.area}</span>
                  </div>
                  <div className="flex justify-between items-center font-mono text-[11px] text-[#777777]">
                    <span>DIMENSIONS: {zone.dimensions}</span>
                  </div>
                  <p className="font-sans text-xs text-[#555555] pt-1">{zone.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Next/Previous Project Switcher */}
          <div className="pt-8 border-t border-[#C8C6C0] flex items-center justify-between gap-4 font-mono text-xs">
            <button
              onClick={() => onSelectProject(prevProject)}
              data-cursor="PREV"
              className="group flex items-center gap-2 p-3 bg-white border border-[#C8C6C0] hover:border-[#111111] transition-all text-left"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <div>
                <span className="text-[10px] text-[#777777] block">PREVIOUS [{prevProject.index}]</span>
                <span className="font-bold text-[#111111] group-hover:text-[#FF4D00] transition-colors">{prevProject.title}</span>
              </div>
            </button>

            <button
              onClick={() => onSelectProject(nextProject)}
              data-cursor="NEXT"
              className="group flex items-center gap-2 p-3 bg-white border border-[#C8C6C0] hover:border-[#111111] transition-all text-right"
            >
              <div>
                <span className="text-[10px] text-[#777777] block">NEXT [{nextProject.index}]</span>
                <span className="font-bold text-[#111111] group-hover:text-[#FF4D00] transition-colors">{nextProject.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
