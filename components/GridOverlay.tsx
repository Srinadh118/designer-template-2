"use client";

import React, { useState, useEffect } from "react";

export default function GridOverlay() {
  const [showGrid, setShowGrid] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input or textarea
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setShowGrid((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Floating Blueprint Grid Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <button
          onClick={() => setShowGrid((prev) => !prev)}
          data-cursor="GRID"
          aria-label="Toggle 12-Column Blueprint Grid"
          className={`px-3 py-1.5 rounded-none font-mono text-[11px] uppercase tracking-widest border transition-all duration-200 flex items-center gap-2 backdrop-blur-md shadow-sm ${
            showGrid
              ? "bg-[#FF4D00] text-white border-[#FF4D00]"
              : "bg-[#F2F0EA]/90 text-[#111111] border-[#C8C6C0] hover:border-[#111111]"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${showGrid ? "bg-white animate-pulse" : "bg-[#FF4D00]"}`} />
          <span>GRID 12-COL</span>
          <span className="text-[9px] opacity-70 border border-current px-1 py-0.2">G</span>
        </button>
      </div>

      {/* 12-Column Drafting Grid Lines Overlay */}
      {showGrid && (
        <div className="fixed inset-0 pointer-events-none z-[9990] max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-12 h-full w-full gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-full border-x border-[#FF4D00]/20 bg-[#FF4D00]/[0.02] flex flex-col justify-between p-1 select-none"
              >
                <span className="font-mono text-[9px] text-[#FF4D00] font-bold">
                  COL {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[8px] text-[#FF4D00]/60 self-center">
                  +
                </span>
                <span className="font-mono text-[9px] text-[#FF4D00] font-bold self-end">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
