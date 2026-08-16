'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WorldNavigationProps {
  currentSection: number;
  onNavigate: (sectionIndex: number) => void;
}

const SECTIONS = [
  'ORIGIN',
  'IDENTITY',
  'CRAFT',
  'WORKS',
  'PATH',
  'SIGNAL'
];

export default function WorldNavigation({ currentSection, onNavigate }: WorldNavigationProps) {
  return (
    <nav className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 pointer-events-auto">
      <div className="flex flex-col gap-4 bg-[#0A0A0A]/40 backdrop-blur-md p-3 md:p-4 rounded-full border border-white/5">
        {SECTIONS.map((section, index) => {
          const isActive = currentSection === index;
          const displayNum = `0${index + 1}`;

          return (
            <motion.button
              key={section}
              onClick={() => onNavigate(index)}
              className="relative group flex items-center justify-end h-4"
              initial="initial"
              whileHover="hover"
            >
              {/* Label (Slides in on hover, hidden on mobile) */}
              <motion.div
                className="hidden md:flex absolute right-6 items-center gap-2 overflow-hidden pointer-events-none"
                variants={{
                  initial: { opacity: 0, x: 10, width: 0 },
                  hover: { opacity: 1, x: 0, width: 'auto' }
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <span className="text-[9px] font-mono text-[#8A8A8A] tracking-widest whitespace-nowrap uppercase">
                  {displayNum} — {section}
                </span>
              </motion.div>

              {/* Dot */}
              <motion.div
                className={`h-1.5 rounded-full transition-colors duration-300 ${
                  isActive ? 'bg-[#C87941]' : 'bg-[#F1EEE7]/30 group-hover:bg-[#F1EEE7]/70'
                }`}
                animate={{
                  width: isActive ? 12 : 6
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
