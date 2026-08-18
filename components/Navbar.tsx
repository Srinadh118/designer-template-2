"use client";

import React, { useState, useEffect } from "react";
import { STUDIO_CONFIG } from "@/config/studio-config";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [timeStr, setTimeStr] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istString = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTimeStr(istString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { num: "01", label: "PROJECTS", href: "#projects" },
    { num: "02", label: "BLUEPRINT", href: "#blueprint" },
    { num: "03", label: "SERVICES", href: "#services" },
    { num: "04", label: "MATERIALS", href: "#materials" },
    { num: "05", label: "STUDIO", href: "#studio" },
    { num: "06", label: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F2F0EA]/90 backdrop-blur-md border-b border-[#C8C6C0]/70 py-3.5 shadow-xs"
            : "bg-transparent border-b border-[#C8C6C0]/30 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo & Studio Identifier */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              data-cursor="TOP"
              className="group flex flex-col items-start leading-none"
            >
              <div className="flex items-center gap-2">
                <span className="font-display font-black tracking-tighter text-lg md:text-xl text-[#111111] group-hover:text-[#FF4D00] transition-colors">
                  {STUDIO_CONFIG.name}
                </span>
                <span className="font-mono text-[9px] px-1.5 py-0.5 bg-[#111111] text-white tracking-widest font-semibold">
                  {STUDIO_CONFIG.code}
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase mt-1">
                {STUDIO_CONFIG.city} / {STUDIO_CONFIG.country}
              </span>
            </a>

            {/* Live Clock & Coordinates (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 border-l border-[#C8C6C0] pl-4 font-mono text-[10px] text-[#777777]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
                <span className="text-[#111111] font-semibold">{timeStr || "12:00:00"}</span>
                <span>IST</span>
              </span>
              <span className="text-[#C8C6C0]">|</span>
              <span className="tracking-wider">{STUDIO_CONFIG.coordinates}</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-mono text-xs">
            {navLinks.map((link) => (
              <a
                key={link.num}
                href={link.href}
                data-cursor="GO"
                className="group flex items-center gap-1.5 text-[#111111] hover:text-[#FF4D00] transition-colors py-1 relative"
              >
                <span className="text-[10px] text-[#777777] group-hover:text-[#FF4D00] transition-colors">
                  {link.num}
                </span>
                <span className="font-medium tracking-wider group-hover:translate-x-0.5 transition-transform">
                  {link.label}
                </span>
              </a>
            ))}

            {/* Quick Inquiry CTA */}
            <a
              href="#contact"
              data-cursor="INQUIRE"
              className="ml-2 px-4 py-2 bg-[#111111] text-white hover:bg-[#FF4D00] transition-colors flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase font-semibold"
            >
              <span>START BRIEF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              data-cursor="MENU"
              className="p-2 border border-[#C8C6C0] text-[#111111] bg-white/80"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] bg-[#F2F0EA] z-40 md:hidden flex flex-col justify-between p-6 border-t border-[#C8C6C0] animate-in slide-in-from-top-4 duration-300">
          <div className="space-y-4 pt-4">
            <div className="font-mono text-[10px] text-[#777777] uppercase tracking-widest border-b border-[#C8C6C0] pb-2">
              NAVIGATION INDEX
            </div>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.num}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline justify-between py-2 border-b border-[#C8C6C0]/40 text-xl font-display font-bold tracking-tight text-[#111111] hover:text-[#FF4D00]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#FF4D00]">{link.num}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#C8C6C0]">
            <div className="flex justify-between items-center font-mono text-xs text-[#777777]">
              <span>{STUDIO_CONFIG.city} / {STUDIO_CONFIG.country}</span>
              <span className="text-[#111111] font-semibold">{timeStr} IST</span>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 bg-[#FF4D00] text-white text-center font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
