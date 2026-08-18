"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Project, STUDIO_CONFIG } from "@/config/studio-config";
import { ArrowUpRight, Filter, Eye, Layers } from "lucide-react";
import ProjectModal from "./ProjectModal";

export default function ProjectArchive() {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filters = ["ALL", "RESIDENTIAL", "COMMERCIAL", "HOSPITALITY", "PENTHOUSE", "MODULAR"];

  const filteredProjects = activeFilter === "ALL"
    ? STUDIO_CONFIG.projects
    : STUDIO_CONFIG.projects.filter(
        (p) => p.typology.toUpperCase() === activeFilter
      );

  const handleMouseMove = (e: React.MouseEvent) => {
    // Offset for smooth cursor preview placement
    setPreviewPos({
      x: e.clientX + 24,
      y: e.clientY - 120,
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-20 md:py-32 px-4 md:px-8 border-b border-[#C8C6C0] bg-[#F2F0EA] select-none"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header with Archive Index */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#C8C6C0]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold">
              <span>SECTION / 01</span>
              <span>•</span>
              <span>INDEXED ARCHIVE</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-[#111111] uppercase">
              SELECTED WORK <span className="text-[#FF4D00]">/ 06</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center flex-wrap gap-1.5 font-mono text-xs">
            <span className="text-[#777777] mr-1 hidden sm:inline flex items-center gap-1">
              <Filter className="w-3 h-3" />
              <span>TYPOLOGY:</span>
            </span>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                data-cursor="FILTER"
                className={`px-3 py-1.5 border transition-all text-[11px] font-medium tracking-wider uppercase ${
                  activeFilter === filter
                    ? "bg-[#111111] text-white border-[#111111]"
                    : "bg-white/60 text-[#555555] border-[#C8C6C0] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Project Archive Table View (Desktop & Tablet) */}
        <div className="divide-y divide-[#C8C6C0] border-y border-[#C8C6C0]">
          {/* Table Header Row (Hidden on mobile) */}
          <div className="hidden lg:grid grid-cols-12 py-3 px-4 font-mono text-[10px] text-[#777777] uppercase tracking-widest bg-[#EAE8E1]">
            <div className="col-span-1">INDEX</div>
            <div className="col-span-4">PROJECT & SUBTITLE</div>
            <div className="col-span-2">TYPOLOGY</div>
            <div className="col-span-2">LOCATION</div>
            <div className="col-span-1">YEAR</div>
            <div className="col-span-1">AREA</div>
            <div className="col-span-1 text-right">ACTION</div>
          </div>

          {/* Project Rows */}
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              data-cursor="VIEW"
              className="group relative grid grid-cols-1 lg:grid-cols-12 py-6 md:py-7 px-4 items-center gap-4 transition-all duration-300 hover:bg-[#EAE8E1]/80 cursor-pointer"
            >
              {/* Index Column */}
              <div className="col-span-1 flex items-center gap-3 font-mono text-sm md:text-base font-bold text-[#777777] group-hover:text-[#FF4D00] transition-colors">
                <span>{project.index}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Title & Subtitle */}
              <div className="col-span-4 space-y-0.5">
                <h3 className="font-display font-bold text-xl md:text-2xl text-[#111111] group-hover:translate-x-1 transition-transform">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#777777] group-hover:text-[#555555]">
                  {project.subtitle}
                </p>
              </div>

              {/* Mobile Thumbnail Strip (Shown only on small screens) */}
              <div className="lg:hidden relative w-full aspect-[16/9] overflow-hidden my-2 border border-[#C8C6C0]">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
                <div className="absolute top-2 left-2 bg-black/70 text-white font-mono text-[9px] px-2 py-0.5">
                  {project.typology} • {project.area}
                </div>
              </div>

              {/* Typology */}
              <div className="hidden lg:flex col-span-2 font-mono text-xs text-[#111111]">
                <span className="px-2 py-1 bg-white/80 border border-[#C8C6C0] text-[11px]">
                  {project.typology}
                </span>
              </div>

              {/* Location */}
              <div className="col-span-2 font-mono text-xs text-[#555555] flex items-center gap-1">
                <span>{project.location}</span>
              </div>

              {/* Year */}
              <div className="hidden lg:block col-span-1 font-mono text-xs text-[#777777]">
                {project.year}
              </div>

              {/* Area */}
              <div className="hidden lg:block col-span-1 font-mono text-xs font-semibold text-[#111111]">
                {project.area}
              </div>

              {/* Action Indicator */}
              <div className="col-span-1 flex items-center justify-end">
                <div className="w-8 h-8 rounded-none border border-[#C8C6C0] group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Mouse-Following Image Preview (Desktop Only) */}
        {hoveredProject && (
          <div
            className="fixed pointer-events-none z-50 hidden lg:block w-80 h-52 bg-[#111111] overflow-hidden border-2 border-[#111111] shadow-2xl transition-opacity duration-200 animate-in fade-in zoom-in-95"
            style={{
              left: `${previewPos.x}px`,
              top: `${previewPos.y}px`,
            }}
          >
            <Image
              src={hoveredProject.heroImage}
              alt={hoveredProject.title}
              fill
              sizes="320px"
              className="object-cover filter saturate-[0.9]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white font-mono flex justify-between items-end">
              <div>
                <span className="text-[9px] text-[#FF4D00] block uppercase font-bold">
                  {hoveredProject.typology} • {hoveredProject.year}
                </span>
                <span className="text-xs font-bold block">{hoveredProject.title}</span>
              </div>
              <span className="text-[10px] text-white/80 border border-white/30 px-1.5 py-0.5">
                CLICK TO OPEN
              </span>
            </div>
          </div>
        )}

        {/* Bottom Archive Annotation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#777777] pt-2">
          <span>SHOWING {filteredProjects.length} OF {STUDIO_CONFIG.projects.length} ARCHIVED WORKS</span>
          <span className="flex items-center gap-1 text-[#111111]">
            <Layers className="w-3.5 h-3.5 text-[#FF4D00]" />
            <span>ALL COMMISSIONS UNDER DIRECT ARCHITECTURAL OVERSIGHT</span>
          </span>
        </div>
      </div>

      {/* Project Modal Deep-Dive */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </section>
  );
}
