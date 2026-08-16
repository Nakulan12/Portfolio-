'use client';

import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useState } from 'react';
import { Server, Cloud, Cpu, ArrowUpRight } from 'lucide-react';

interface CraftWorldProps {
  visible: boolean;
  progress: number;
}

export default function CraftWorld({ visible, progress }: CraftWorldProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (!visible) return null;

  const zones = PORTFOLIO_DATA.whatIBuild;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 p-4 sm:p-6 md:p-12 flex flex-col justify-between overflow-y-auto font-sans">
      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pointer-events-auto flex items-center justify-between border-b border-white/10 pb-3 md:pb-4 pt-1 md:pt-0"
      >
        <div className="flex items-center gap-2 md:gap-3">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#C87941] animate-ping" />
          <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-[#C87941] uppercase">
            CHAPTER 02 — ARCHITECTURAL DISCIPLINES
          </span>
        </div>
        <div className="hidden sm:block font-mono text-xs text-[#8A8A8A]">
          WHAT I BUILD &amp; DESIGN
        </div>
      </motion.div>

      {/* Three Spatial World Pillars (Grid on Desktop, Vertical Stack on Mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 my-auto py-4 pointer-events-auto overflow-y-auto max-h-[82vh] md:max-h-none">
        {zones.map((zone, i) => {
          const delay = i * 0.2;
          const opacity = Math.min(1, Math.max(0, (progress - delay) * 4));
          const isHovered = hoveredIndex === i;

          return (
            <motion.div
              key={zone.title}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              data-cursor-text="EXPLORE"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity, y: opacity > 0 ? 0 : 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative bg-[#0F0F0F]/95 border rounded-2xl p-5 md:p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 flex flex-col justify-between min-h-[220px] md:h-[380px] ${
                isHovered
                  ? 'border-[#C87941] shadow-[0_0_35px_rgba(200,121,65,0.25)] md:-translate-y-2'
                  : 'border-white/10 hover:border-white/25'
              }`}
            >
              {/* Background Mechanical SVG Graphic */}
              <div className="absolute inset-0 -z-10 overflow-hidden flex items-center justify-center opacity-10 group-hover:opacity-25 transition-opacity pointer-events-none">
                {i === 0 && (
                  <svg viewBox="0 0 200 200" className="w-full h-full stroke-[#C87941]" fill="none" strokeWidth="0.75">
                    <circle cx="100" cy="100" r="70" strokeDasharray="4 4" />
                    <line x1="20" y1="100" x2="180" y2="100" />
                    <line x1="100" y1="20" x2="100" y2="180" />
                    <rect x="70" y="70" width="60" height="60" rx="4" />
                  </svg>
                )}
                {i === 1 && (
                  <svg viewBox="0 0 200 200" className="w-full h-full stroke-[#4A88A9]" fill="none" strokeWidth="0.75">
                    <rect x="40" y="40" width="120" height="30" rx="4" />
                    <rect x="40" y="85" width="120" height="30" rx="4" />
                    <rect x="40" y="130" width="120" height="30" rx="4" />
                    <line x1="100" y1="70" x2="100" y2="85" strokeDasharray="2 2" />
                    <line x1="100" y1="115" x2="100" y2="130" strokeDasharray="2 2" />
                  </svg>
                )}
                {i === 2 && (
                  <svg viewBox="0 0 200 200" className="w-full h-full stroke-[#5C9EBF]" fill="none" strokeWidth="0.75">
                    <circle cx="100" cy="50" r="16" />
                    <circle cx="50" cy="140" r="12" />
                    <circle cx="150" cy="140" r="12" />
                    <line x1="100" y1="66" x2="50" y2="128" />
                    <line x1="100" y1="66" x2="150" y2="128" />
                    <line x1="50" y1="140" x2="150" y2="140" strokeDasharray="3 3" />
                  </svg>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-3 md:mb-6">
                  <span className="font-mono text-[10px] md:text-xs font-bold text-[#C87941] bg-[#C87941]/10 border border-[#C87941]/30 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full uppercase flex items-center gap-1.5 md:gap-2">
                    {i === 0 && <Server size={12} />}
                    {i === 1 && <Cloud size={12} />}
                    {i === 2 && <Cpu size={12} />}
                    DISCIPLINE 0{i + 1}
                  </span>
                  <span className="font-mono text-[9px] md:text-[10px] text-[#4A88A9] uppercase font-bold">
                    {i === 0 ? 'HIGH-THROUGHPUT' : i === 1 ? 'DISTRIBUTED' : 'INTELLIGENT'}
                  </span>
                </div>

                <h3 className="font-sans text-lg sm:text-xl md:text-3xl font-extrabold tracking-tight text-[#F1EEE7] mb-2 md:mb-4 uppercase">
                  {zone.title}
                </h3>

                <p className="text-xs sm:text-sm md:text-base text-[#E0DDD5] leading-relaxed opacity-95">
                  {zone.description}
                </p>
              </div>

              <div className="pt-3 md:pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10px] md:text-xs text-[#8A8A8A]">
                <span>ARCHITECTURE PARADIGM</span>
                <ArrowUpRight size={14} className="text-[#C87941]" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Navigation Tip */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 md:pt-4 font-mono text-[10px] md:text-[11px] text-[#8A8A8A]">
        <div>ENGINEERED FOR SCALE &amp; RELIABILITY</div>
        <div className="hidden sm:block">SCROLL DOWN TO ENTER CHAPTER 03 (WORKS)</div>
      </div>
    </div>
  );
}
