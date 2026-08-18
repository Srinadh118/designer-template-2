import React from "react";
import Navbar from "@/components/Navbar";
import HeroPoster from "@/components/HeroPoster";
import ProjectArchive from "@/components/ProjectArchive";
import BlueprintSection from "@/components/BlueprintSection";
import ServicesArchive from "@/components/ServicesArchive";
import MaterialLibrary from "@/components/MaterialLibrary";
import StudioStatement from "@/components/StudioStatement";
import AboutStudio from "@/components/AboutStudio";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F2F0EA]">
      {/* Header & Navigation */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        {/* 01: Hero Signature Experience */}
        <HeroPoster />

        {/* 02: Selected Work Archive */}
        <ProjectArchive />

        {/* 03: CAD Blueprint Drafting Section */}
        <BlueprintSection />

        {/* 04: Practice Services & Typologies */}
        <ServicesArchive />

        {/* 05: Tactile Material Library */}
        <MaterialLibrary />

        {/* 06: Typographic Studio Statement */}
        <StudioStatement />

        {/* 07: About the Practice & Metrics */}
        <AboutStudio />

        {/* 08: Client Testimonials */}
        <Testimonials />

        {/* 09: Disruptive Contact & Parametric Brief Builder */}
        <Contact />
      </main>

      {/* 10: Technical Blueprint Footer */}
      <Footer />
    </div>
  );
}
