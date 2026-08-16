'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Users, Cloud, Server, Terminal, ArrowUpRight, Cpu, Layers } from 'lucide-react';

interface ExperienceWorldProps {
  visible: boolean;
  progress: number;
}

export default function ExperienceWorld({ visible, progress }: ExperienceWorldProps) {
  const [activeHoverNode, setActiveHoverNode] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<'experience' | 'leadership'>('experience');

  if (!visible) return null;

  const expProgress = Math.min(Math.max(progress / 0.55, 0), 1);
  const leadProgress = Math.min(Math.max((progress - 0.5) / 0.5, 0), 1);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6 md:p-12 overflow-y-auto font-sans">
      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pointer-events-auto flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-3 md:pb-4 pt-1 md:pt-0 gap-3"
      >
        <div className="flex items-center gap-2 md:gap-3">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#C87941] animate-ping" />
          <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-[#C87941] uppercase">
            CHAPTER 04 — EXPERIENCE &amp; LEADERSHIP
          </span>
        </div>

        {/* Branch Toggle Switcher with Touch-Friendly Targets */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedBranch('experience')}
            data-cursor-text="EXPLORE"
            className={`font-mono text-[10px] md:text-xs px-3 md:px-3.5 py-1.5 min-h-[38px] rounded-lg border transition-all duration-300 uppercase ${
              selectedBranch === 'experience'
                ? 'bg-[#C87941] text-[#0A0A0A] font-bold border-[#F1EEE7]'
                : 'bg-[#0F0F0F]/80 text-[#8A8A8A] border-white/10 hover:border-white/30'
            }`}
          >
            EXPERIENCE TOWER
          </button>
          <button
            onClick={() => setSelectedBranch('leadership')}
            data-cursor-text="DISCOVER"
            className={`font-mono text-[10px] md:text-xs px-3 md:px-3.5 py-1.5 min-h-[38px] rounded-lg border transition-all duration-300 uppercase ${
              selectedBranch === 'leadership'
                ? 'bg-[#4A88A9] text-[#0A0A0A] font-bold border-[#F1EEE7]'
                : 'bg-[#0F0F0F]/80 text-[#8A8A8A] border-white/10 hover:border-white/30'
            }`}
          >
            LEADERSHIP BRANCH
          </button>
        </div>
      </motion.div>

      {/* Main Experience Architectural Showcase */}
      <div className="my-auto py-4 pointer-events-auto w-full max-w-6xl mx-auto overflow-y-auto max-h-[82vh] md:max-h-none">
        <AnimatePresence mode="wait">
          {/* BRANCH A: PROFESSIONAL EXPERIENCE TOWER */}
          {selectedBranch === 'experience' && (
            <motion.div
              key="branch-exp"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
              className="space-y-3 md:space-y-4"
            >
              {PORTFOLIO_DATA.professionalExperience.map((exp, idx) => {
                const isLeft = idx % 2 === 0;
                const stagger = idx * 0.2;
                const levelProgress = Math.min(Math.max((expProgress - stagger) / 0.4, 0), 1);

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: levelProgress > 0 ? 1 : 0.4,
                      y: levelProgress > 0 ? 0 : 20,
                    }}
                    transition={{ duration: 0.5 }}
                    data-cursor-text="EXPLORE"
                    className="relative bg-[#0F0F0F]/95 border border-white/10 hover:border-[#C87941]/60 p-5 md:p-8 rounded-2xl backdrop-blur-xl shadow-2xl transition-all duration-300 group"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-3 md:pb-4 mb-3 md:mb-4 gap-2">
                      <div className="flex items-center gap-2 md:gap-3">
                        <span className="font-mono text-[10px] md:text-xs font-bold text-[#C87941] bg-[#C87941]/10 border border-[#C87941]/30 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full uppercase">
                          LEVEL 0{idx + 1}
                        </span>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#F1EEE7] tracking-tight group-hover:text-[#C87941] transition-colors">
                          {exp.role}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 md:gap-3">
                        <span className="text-sm md:text-base text-[#4A88A9] font-bold">{exp.company}</span>
                        <span className="font-mono text-[10px] md:text-xs text-[#C87941] bg-[#0A0A0A] px-2.5 py-1 rounded-md border border-white/10">
                          {exp.duration}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start justify-between">
                      <p className="text-xs sm:text-sm md:text-base text-[#E0DDD5] leading-relaxed max-w-4xl opacity-95">
                        {exp.description}
                      </p>
                      <div className="flex gap-2 shrink-0">
                        <span className="font-mono text-[9px] md:text-[10px] text-[#8A8A8A] bg-white/5 border border-white/5 px-2.5 py-1 rounded-md uppercase">
                          {exp.employmentType}
                        </span>
                        <span className="font-mono text-[9px] md:text-[10px] text-[#8A8A8A] bg-white/5 border border-white/5 px-2.5 py-1 rounded-md uppercase">
                          {exp.locationType}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* BRANCH B: LEADERSHIP & COMMUNITY BRANCH */}
          {selectedBranch === 'leadership' && (
            <motion.div
              key="branch-lead"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8"
            >
              {PORTFOLIO_DATA.leadership.map((item, idx) => (
                <motion.div
                  key={idx}
                  onClick={() => setActiveHoverNode(activeHoverNode === item.organization ? null : item.organization)}
                  onMouseEnter={() => setActiveHoverNode(item.organization)}
                  onMouseLeave={() => setActiveHoverNode(null)}
                  data-cursor-text="DISCOVER"
                  className={`relative bg-[#0F0F0F]/95 border transition-all duration-300 p-5 md:p-8 rounded-2xl backdrop-blur-xl shadow-2xl flex flex-col justify-between min-h-[260px] md:h-[360px] cursor-pointer ${
                    activeHoverNode === item.organization
                      ? 'border-[#4A88A9] shadow-[0_0_35px_rgba(74,136,169,0.25)] md:-translate-y-1'
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                      <span className="font-mono text-[10px] md:text-xs font-bold text-[#4A88A9] bg-[#4A88A9]/10 border border-[#4A88A9]/30 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full uppercase flex items-center gap-1.5 md:gap-2">
                        {item.organization.includes('AWS') ? <Cloud size={12} /> : <Server size={12} />}
                        {item.tag}
                      </span>
                      <span className="font-mono text-[9px] md:text-[10px] text-[#8A8A8A] uppercase">
                        NODE 0{idx + 1}
                      </span>
                    </div>

                    <h4 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#F1EEE7] mb-1.5 md:mb-2 tracking-tight">
                      {item.organization}
                    </h4>
                    <p className="text-sm md:text-base font-bold text-[#C87941] mb-2 md:mb-4">{item.role}</p>

                    <p className="text-xs sm:text-sm text-[#E0DDD5] leading-relaxed opacity-95">
                      {item.description}
                    </p>
                  </div>

                  {/* Contextual Architecture Simulation Footer */}
                  <div className="pt-3 md:pt-4 border-t border-white/10 font-mono text-[10px] md:text-xs text-[#4A88A9] flex items-center gap-2">
                    {item.organization.includes('AWS') ? (
                      <>
                        <Cloud size={14} />
                        <span>Cloud Architecture • Technical Workshops • Community Lead</span>
                      </>
                    ) : (
                      <>
                        <Server size={14} />
                        <span>CI/CD Pipelines • Container Deployment • System Ops</span>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Bar */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 md:pt-4 font-mono text-[10px] md:text-[11px] text-[#8A8A8A]">
        <div className="flex items-center gap-2">
          <span className="text-[#C87941] font-bold">BRANCH: {selectedBranch.toUpperCase()}</span>
          <span className="hidden sm:inline">• CHAPTER 04</span>
        </div>
        <div className="text-right">
          TAP TABS TO SWITCH EXPERIENCE &amp; LEADERSHIP
        </div>
      </div>
    </div>
  );
}
