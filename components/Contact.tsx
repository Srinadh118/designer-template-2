"use client";

import React, { useState } from "react";
import { STUDIO_CONFIG } from "@/config/studio-config";
import { ArrowUpRight, MessageCircle, Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [typology, setTypology] = useState("Private Residence");
  const [area, setArea] = useState(6500);
  const [timeline, setTimeline] = useState("6-9 Months");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Hyderabad");
  const [submitted, setSubmitted] = useState(false);

  const typologies = [
    "Private Residence",
    "Sky Penthouse",
    "Commercial HQ",
    "Hospitality / Dining",
    "Bespoke Kitchen",
    "Turnkey Execution",
  ];

  const handleWhatsAppBooking = () => {
    const message = encodeURIComponent(
      `Hello STUDIO XYZ,\n\nI would like to initiate an architectural inquiry:\n- Typology: ${typology}\n- Estimated Area: ${area.toLocaleString()} sq.ft\n- Target Timeline: ${timeline}\n- Location: ${city}\n- Name: ${name || "Client"}\n\nPlease share your consultation availability.`
    );
    window.open(`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${message}`, "_blank");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 px-4 md:px-8 bg-[#FF4D00] text-white overflow-hidden select-none"
    >
      {/* Decorative Technical CAD Grid in Electric Orange */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Top Header Tag */}
        <div className="flex justify-between items-center pb-6 border-b border-white/30 font-mono text-xs text-white/80">
          <span className="font-bold">COMMISSION INITIATION // 06</span>
          <span className="hidden sm:inline">{STUDIO_CONFIG.coordinates}</span>
          <span>BOOKING ACTIVE</span>
        </div>

        {/* Giant Disruptive Typography */}
        <div className="space-y-4">
          <h2 className="font-display font-black text-4xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.9] uppercase text-white">
            LET&apos;S BUILD <br />
            SOMETHING <br />
            BEAUTIFUL.
          </h2>
          <p className="max-w-xl font-sans text-base md:text-lg text-white/90 leading-relaxed pt-2">
            We accept a limited number of residential and commercial commissions each year to ensure rigorous architectural attention to every detail.
          </p>
        </div>

        {/* Interactive Project Brief Estimator & Inquiry Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Brief Builder */}
          <div className="lg:col-span-7 bg-[#111111] text-white p-6 md:p-10 border border-black shadow-2xl space-y-8">
            <div className="flex justify-between items-center pb-4 border-b border-white/20 font-mono text-xs">
              <span className="text-[#FF4D00] font-bold">STAGE 01 // PARAMETRIC BRIEF ESTIMATOR</span>
              <span className="text-white/60">LIVE CONFIG</span>
            </div>

            {/* Typology Select */}
            <div className="space-y-3">
              <label className="font-mono text-xs uppercase tracking-wider text-white/70 block">
                01 / SELECT SPATIAL TYPOLOGY
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                {typologies.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypology(t)}
                    className={`p-2.5 text-left border transition-all ${
                      typology === t
                        ? "bg-[#FF4D00] text-white border-[#FF4D00] font-bold"
                        : "bg-white/5 text-white/80 border-white/20 hover:border-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Area Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-white/70 uppercase">02 / ESTIMATED CARPET AREA</span>
                <span className="text-[#FF4D00] font-bold text-sm">{area.toLocaleString()} SQ.FT</span>
              </div>
              <input
                type="range"
                min="1000"
                max="30000"
                step="500"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-white/20 appearance-none cursor-pointer accent-[#FF4D00]"
              />
              <div className="flex justify-between font-mono text-[10px] text-white/50">
                <span>1,000 SQ.FT (Compact / Kitchen)</span>
                <span>15,000 SQ.FT</span>
                <span>30,000+ SQ.FT (Estate)</span>
              </div>
            </div>

            {/* Target Location / City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-wider text-white/70 block">
                  03 / PROJECT LOCATION
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Hyderabad, Bangalore, London"
                  className="w-full bg-white/10 border border-white/20 px-3 py-2 text-white font-mono text-xs focus:border-[#FF4D00] focus:outline-hidden"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-wider text-white/70 block">
                  04 / TIMELINE GOAL
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 px-3 py-2 text-white font-mono text-xs focus:border-[#FF4D00] focus:outline-hidden"
                >
                  <option value="Immediate (< 3 Months)" className="bg-[#111111]">Immediate (&lt; 3 Months)</option>
                  <option value="6-9 Months" className="bg-[#111111]">6-9 Months</option>
                  <option value="12-18 Months (Full Build)" className="bg-[#111111]">12-18 Months (Full Build)</option>
                  <option value="Concept / Planning" className="bg-[#111111]">Concept / Planning</option>
                </select>
              </div>
            </div>

            {/* Action Buttons: WhatsApp Direct & Email Brief */}
            <div className="pt-4 border-t border-white/20 space-y-3">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                data-cursor="WHATSAPP"
                className="w-full py-4 bg-[#25D366] text-black font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#1EBE5B] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>BOOK BRIEF ON WHATSAPP DIRECT</span>
              </button>
            </div>
          </div>

          {/* Right: Quick Direct Form & Studio Coordinates */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white text-[#111111] p-6 md:p-8 shadow-2xl space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-[#C8C6C0] font-mono text-xs">
                <span className="font-bold text-[#111111] uppercase">DIRECT INQUIRY DESK</span>
                <span className="text-[#FF4D00]">24H RESPONSE</span>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-3 animate-in zoom-in-95">
                  <CheckCircle2 className="w-12 h-12 text-[#FF4D00] mx-auto" />
                  <h3 className="font-display font-black text-2xl uppercase">INQUIRY DISPATCHED</h3>
                  <p className="font-sans text-xs text-[#555555]">
                    Our principal architect will review your parameters and respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 font-mono text-xs">
                  <div>
                    <label className="block text-[#777777] mb-1">YOUR NAME</label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikram Reddy"
                      className="w-full bg-[#F2F0EA] border border-[#C8C6C0] p-2.5 text-[#111111] focus:border-[#FF4D00] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[#777777] mb-1">EMAIL ADDRESS</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vikram@domain.com"
                      className="w-full bg-[#F2F0EA] border border-[#C8C6C0] p-2.5 text-[#111111] focus:border-[#FF4D00] focus:outline-hidden"
                    />
                  </div>

                  <button
                    type="submit"
                    data-cursor="SEND"
                    className="w-full py-3.5 bg-[#111111] text-white font-bold uppercase tracking-wider hover:bg-[#FF4D00] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>SUBMIT ARCHITECTURAL BRIEF</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Studio Contact Cards */}
            <div className="space-y-3 font-mono text-xs text-white">
              <div className="flex items-center gap-3 p-3 bg-black/30 border border-white/20">
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span className="truncate">{STUDIO_CONFIG.contact.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-black/30 border border-white/20">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>{STUDIO_CONFIG.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-black/30 border border-white/20">
                <MapPin className="w-4 h-4 text-white shrink-0" />
                <span className="text-[11px] leading-tight">{STUDIO_CONFIG.contact.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
