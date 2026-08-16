'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Award, Zap, ChevronRight } from 'lucide-react';

interface PathWorldProps {
  visible: boolean;
  progress: number;
}

export default function PathWorld({ visible, progress }: PathWorldProps) {
  if (!visible) return null;

  // Progress mapping
  const showJourney = progress <= 0.45;
  const showAchievements = progress > 0.4 && progress <= 0.75;
  const showBuilding = progress > 0.7;

  const journeyProgress = Math.min(Math.max(progress / 0.4, 0), 1);
  const achProgress = Math.min(Math.max((progress - 0.4) / 0.35, 0), 1);
  const totalAch = PORTFOLIO_DATA.achievements.length;
  const currentAchIndex = Math.min(Math.floor(achProgress * totalAch), totalAch - 1);

  const buildingProgress = Math.min(Math.max((progress - 0.75) / 0.25, 0), 1);
  const journeyNodes = PORTFOLIO_DATA.engineeringJourney;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6 md:p-12 overflow-y-auto font-sans">
      
      {/* 1. ENGINEERING JOURNEY TRANSFORMATION (Progress 0 - 0.45) */}
      <AnimatePresence>
        {showJourney && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 p-4 sm:p-8 md:p-16 flex flex-col justify-between overflow-y-auto"
          >
            <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-[#C87941] uppercase pt-2 md:pt-0">
              CHAPTER 06 — ENGINEERING JOURNEY
            </div>

            {/* Stage Path Nodes (Responsive Grid on Desktop, Vertical Sequence on Mobile) */}
            <div className="relative w-full max-w-5xl mx-auto my-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5 md:gap-4 pointer-events-auto py-4">
              {journeyNodes.map((node, i) => {
                const nodeThreshold = i / (journeyNodes.length - 1);
                const isActive = journeyProgress >= nodeThreshold - 0.05;
                const isCurrent = Math.abs(journeyProgress - nodeThreshold) < 0.15;

                return (
                  <motion.div
                    key={node}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: isActive ? 1 : 0.3,
                      y: isActive ? 0 : 20,
                      scale: isCurrent ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className={`bg-[#0F0F0F]/90 border p-3 md:p-4 rounded-xl backdrop-blur-md flex flex-col items-start gap-1 md:gap-2 shadow-xl ${
                      isCurrent
                        ? 'border-[#C87941] shadow-[0_0_20px_rgba(200,121,65,0.3)]'
                        : isActive
                        ? 'border-white/20'
                        : 'border-white/5'
                    }`}
                  >
                    <span className="font-mono text-[9px] md:text-[10px] text-[#C87941] font-bold">
                      STAGE 0{i + 1}
                    </span>
                    <span className="font-mono text-[11px] md:text-xs font-bold text-[#F1EEE7] uppercase tracking-wider">
                      {node}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="font-mono text-[10px] md:text-xs text-[#8A8A8A] uppercase tracking-widest text-center pb-2 md:pb-0">
              EVOLVING ARCHITECTURE THROUGH NAKULAN&apos;S SYSTEMS JOURNEY
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. KINETIC ACHIEVEMENTS EXHIBITION (Progress 0.4 - 0.75) */}
      <AnimatePresence mode="wait">
        {showAchievements && (
          <motion.div
            key={currentAchIndex}
            initial={{ opacity: 0, scale: 0.88, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.12, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 pointer-events-auto"
          >
            <div className="font-mono text-[10px] md:text-xs font-bold text-[#C87941] tracking-[0.2em] md:tracking-[0.3em] uppercase bg-[#C87941]/10 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-[#C87941]/30 mb-3 md:mb-4 flex items-center gap-1.5 md:gap-2">
              <Award size={13} /> ARTIFACT 0{currentAchIndex + 1} / 0{totalAch}
            </div>

            <h2 className="text-5xl sm:text-7xl md:text-[130px] font-extrabold text-[#C87941] leading-none tracking-tighter mb-3 md:mb-4 drop-shadow-[0_10px_35px_rgba(200,121,65,0.3)]">
              {PORTFOLIO_DATA.achievements[currentAchIndex].metric}
            </h2>

            <h3 className="text-lg sm:text-2xl md:text-3xl font-bold text-[#F1EEE7] mb-2 md:mb-3 max-w-2xl px-2">
              {PORTFOLIO_DATA.achievements[currentAchIndex].title}
            </h3>

            <p className="font-mono text-xs sm:text-sm text-[#E0DDD5] max-w-lg leading-relaxed bg-[#0F0F0F]/90 p-3 md:p-4 rounded-xl border border-white/10 backdrop-blur-md mx-2">
              {PORTFOLIO_DATA.achievements[currentAchIndex].description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. CURRENTLY BUILDING ACTIVE WORKSPACE MODULE (Progress 0.75 - 1.0) */}
      <AnimatePresence>
        {showBuilding && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="absolute inset-0 p-4 sm:p-8 md:p-16 flex flex-col justify-center pointer-events-auto overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto w-full space-y-4 md:space-y-6">
              <div className="flex items-center gap-2 md:gap-3 font-mono text-[10px] md:text-xs text-[#C87941] font-bold uppercase tracking-widest">
                <span className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#C87941] animate-ping" />
                <span>● ACTIVE WORKSPACE MODULE — CURRENTLY BUILDING</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {PORTFOLIO_DATA.currentlyBuilding.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="bg-[#0F0F0F]/95 border border-white/10 hover:border-[#C87941]/50 p-5 md:p-6 rounded-2xl backdrop-blur-xl shadow-2xl space-y-2 md:space-y-3"
                  >
                    <div className="flex items-center gap-2 text-[#C87941]">
                      <Zap size={15} />
                      <h4 className="font-bold text-[#F1EEE7] text-base md:text-lg">{item.title}</h4>
                    </div>
                    <p className="font-mono text-[11px] md:text-xs text-[#E0DDD5] leading-relaxed opacity-95">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
