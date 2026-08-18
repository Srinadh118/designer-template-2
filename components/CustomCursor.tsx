"use client";

import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only enable custom cursor on non-touch desktop screens
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Check hovered element data-cursor
      const targetElement = e.target as HTMLElement | null;
      const cursorDataEl = targetElement?.closest("[data-cursor]") as HTMLElement | null;
      
      if (cursorDataEl) {
        setCursorText(cursorDataEl.getAttribute("data-cursor"));
        setIsHovered(true);
      } else {
        const interactiveEl = targetElement?.closest("a, button, input, textarea, select, [role='button']");
        if (interactiveEl) {
          setCursorText(null);
          setIsHovered(true);
        } else {
          setCursorText(null);
          setIsHovered(false);
        }
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    let animationFrameId: number;

    const render = () => {
      // Smooth lerp (linear interpolation) for architectural precision
      const ease = 0.18;
      pos.current.x += (target.current.x - pos.current.x) * ease;
      pos.current.y += (target.current.y - pos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 will-change-transform hidden md:flex items-center justify-center"
      style={{ left: 0, top: 0 }}
    >
      <div
        className={`transition-all duration-300 ease-out flex items-center justify-center text-center rounded-full font-mono tracking-wider select-none ${
          cursorText
            ? "w-20 h-20 bg-[#FF4D00] text-white text-[10px] font-bold shadow-xl scale-100"
            : isHovered
            ? "w-10 h-10 bg-[#111111]/80 backdrop-blur-xs border border-white/40 text-transparent scale-110"
            : isClicking
            ? "w-2.5 h-2.5 bg-[#FF4D00] scale-90"
            : "w-3.5 h-3.5 bg-[#111111] rounded-full border border-white/60 shadow-sm"
        }`}
      >
        {cursorText && (
          <span className="leading-tight px-1 uppercase animate-in fade-in zoom-in duration-200">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}
