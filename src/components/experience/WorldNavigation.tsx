'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface WorldNavigationProps {
  currentSection: number;
  onNavigate: (sectionIndex: number) => void;
}

const SECTIONS = [
  { id: 'origin', title: 'ORIGIN', label: '01 — ORIGIN' },
  { id: 'identity', title: 'IDENTITY', label: '02 — IDENTITY' },
  { id: 'craft', title: 'CRAFT', label: '03 — CRAFT' },
  { id: 'works', title: 'WORKS', label: '04 — WORKS' },
  { id: 'path', title: 'PATH', label: '05 — PATH' },
  { id: 'signal', title: 'SIGNAL', label: '06 — SIGNAL' },
];

export default function WorldNavigation({ currentSection, onNavigate }: WorldNavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* 1. DESKTOP MINIMAL RIGHT-SIDE INDICATOR (Hidden on Mobile) */}
      <nav className="hidden md:block fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 pointer-events-auto">
        <div className="flex flex-col gap-4 bg-[#0A0A0A]/40 backdrop-blur-md p-3 md:p-4 rounded-full border border-white/5">
          {SECTIONS.map((section, index) => {
            const isActive = currentSection === index;

            return (
              <motion.button
                key={section.id}
                onClick={() => onNavigate(index)}
                className="relative group flex items-center justify-end h-4"
                initial="initial"
                whileHover="hover"
                aria-label={`Navigate to ${section.title}`}
              >
                {/* Label (Slides in on hover) */}
                <motion.div
                  className="flex absolute right-6 items-center gap-2 overflow-hidden pointer-events-none"
                  variants={{
                    initial: { opacity: 0, x: 10, width: 0 },
                    hover: { opacity: 1, x: 0, width: 'auto' },
                  }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <span className="text-[9px] font-mono text-[#8A8A8A] tracking-widest whitespace-nowrap uppercase">
                    {section.label}
                  </span>
                </motion.div>

                {/* Dot */}
                <motion.div
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    isActive ? 'bg-[#C87941]' : 'bg-[#F1EEE7]/30 group-hover:bg-[#F1EEE7]/70'
                  }`}
                  animate={{
                    width: isActive ? 12 : 6,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* 2. MOBILE TOP FLOATING BAR & MENU BUTTON (Visible on < 768px) */}
      <div className="md:hidden fixed top-4 right-4 z-50 pointer-events-auto">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#0F0F0F]/90 border border-white/15 text-[#F1EEE7] flex items-center justify-center backdrop-blur-md shadow-2xl active:scale-95 transition-transform"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={20} className="text-[#C87941]" /> : <Menu size={20} />}
        </button>
      </div>

      {/* 3. MOBILE NAVIGATION DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="md:hidden fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-2xl p-6 flex flex-col justify-between pointer-events-auto"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 pt-2">
              <div className="font-mono text-xs text-[#C87941] tracking-widest uppercase">
                NAKULAN R. — NAVIGATION
              </div>
            </div>

            {/* Navigation Chapter List with >= 48px touch height */}
            <div className="flex flex-col gap-2 my-auto">
              {SECTIONS.map((section, idx) => {
                const isActive = currentSection === idx;
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      onNavigate(idx);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between w-full h-14 min-h-[48px] px-4 rounded-xl text-left font-mono transition-colors ${
                      isActive
                        ? 'bg-[#C87941]/15 text-[#C87941] border border-[#C87941]/30 font-bold'
                        : 'text-[#F1EEE7] hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span className="text-sm tracking-wider uppercase">{section.label}</span>
                    <span className="text-xs text-[#8A8A8A]">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Footer CTAs */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <a
                href={PORTFOLIO_DATA.personalInfo.socials.resumeUrl || '/Nakulan_R_Resume.pdf'}
                target="_blank"
                rel="noreferrer"
                className="w-full min-h-[48px] h-12 rounded-xl bg-[#C87941] text-[#0A0A0A] font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl"
              >
                <Download size={16} />
                <span>DOWNLOAD RESUME PDF</span>
              </a>

              <div className="flex items-center justify-between font-mono text-[10px] text-[#8A8A8A] px-1">
                <span>{PORTFOLIO_DATA.personalInfo.location}</span>
                <span className="text-[#C87941]">{PORTFOLIO_DATA.personalInfo.status}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
