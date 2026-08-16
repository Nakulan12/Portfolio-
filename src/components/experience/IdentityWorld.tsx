'use client';

import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface IdentityWorldProps {
  visible: boolean;
  progress: number;
}

export default function IdentityWorld({ visible, progress }: IdentityWorldProps) {
  if (!visible) return null;

  const { personalInfo } = PORTFOLIO_DATA;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none flex flex-col justify-center overflow-y-auto font-sans z-10 p-4 sm:p-8 md:p-16">
      {/* Chapter Marker */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="pointer-events-auto absolute top-6 md:top-12 left-4 md:left-16 font-mono text-[10px] md:text-xs tracking-[0.3em] text-[#C87941] uppercase"
      >
        CHAPTER 01 — IDENTITY &amp; THINKING
      </motion.div>

      {/* Desktop Spatial Layout (Hidden on Mobile) */}
      <div className="hidden md:block absolute inset-0">
        {/* Main Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto absolute top-[18%] left-[8%] md:left-[12%] max-w-2xl"
          style={{ opacity: Math.min(1, progress * 3) }}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F1EEE7] uppercase leading-[0.95] mb-4 drop-shadow-md">
            {personalInfo.headline}
          </h1>
          <p className="font-mono text-xs text-[#C87941] tracking-widest uppercase">
            {personalInfo.subtagline}
          </p>
        </motion.div>

        {/* Bio Statement 1 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="pointer-events-auto absolute top-[16%] right-[8%] md:right-[12%] max-w-md bg-[#0F0F0F]/90 border border-white/10 p-6 rounded-xl backdrop-blur-md shadow-2xl"
          style={{ opacity: Math.min(1, Math.max(0, (progress - 0.15) * 3)) }}
        >
          <div className="font-mono text-[10px] text-[#C87941] uppercase tracking-widest mb-2">01. CURIOSITY</div>
          <p className="text-lg sm:text-xl text-[#F1EEE7] font-medium leading-relaxed">
            {personalInfo.bioStatements[0]}
          </p>
        </motion.div>

        {/* Bio Statement 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pointer-events-auto absolute top-[48%] left-[10%] md:left-[15%] max-w-md bg-[#0F0F0F]/90 border border-white/10 p-6 rounded-xl backdrop-blur-md shadow-2xl"
          style={{ opacity: Math.min(1, Math.max(0, (progress - 0.4) * 3)) }}
        >
          <div className="font-mono text-[10px] text-[#C87941] uppercase tracking-widest mb-2">02. EXECUTION</div>
          <p className="text-base sm:text-lg text-[#F1EEE7] font-normal leading-relaxed opacity-95">
            {personalInfo.bioStatements[1]}
          </p>
        </motion.div>

        {/* Bio Statement 3 */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="pointer-events-auto absolute bottom-[22%] right-[10%] md:right-[15%] max-w-md bg-[#0F0F0F]/90 border border-[#C87941]/30 p-6 rounded-xl backdrop-blur-md shadow-2xl"
          style={{ opacity: Math.min(1, Math.max(0, (progress - 0.65) * 3)) }}
        >
          <div className="font-mono text-[10px] text-[#C87941] uppercase tracking-widest mb-2">03. FOCUS</div>
          <p className="text-base sm:text-lg text-[#F1EEE7] font-medium leading-relaxed">
            {personalInfo.bioStatements[2]}
          </p>
        </motion.div>

        {/* Education Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pointer-events-auto absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] text-[#F1EEE7] bg-[#0A0A0A]/95 px-6 py-2 border border-white/10 rounded-full tracking-widest text-center shadow-lg"
        >
          <span className="text-[#C87941]">{PORTFOLIO_DATA.education.institution}</span> • {PORTFOLIO_DATA.education.degree} • CGPA: {PORTFOLIO_DATA.education.cgpa} ({PORTFOLIO_DATA.education.duration})
        </motion.div>
      </div>

      {/* Mobile Flow Layout (Visible on < 768px) */}
      <div className="md:hidden flex flex-col gap-4 my-auto pt-14 pb-8 pointer-events-auto overflow-y-auto max-h-[85vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F1EEE7] uppercase leading-tight">
            {personalInfo.headline}
          </h1>
          <p className="font-mono text-[10px] text-[#C87941] uppercase">
            {personalInfo.subtagline}
          </p>
        </motion.div>

        <div className="space-y-3">
          {personalInfo.bioStatements.map((statement, idx) => (
            <div
              key={idx}
              className="bg-[#0F0F0F]/95 border border-white/10 p-4 rounded-xl backdrop-blur-md shadow-xl"
            >
              <div className="font-mono text-[9px] text-[#C87941] uppercase tracking-wider mb-1">
                0{idx + 1}. {idx === 0 ? 'CURIOSITY' : idx === 1 ? 'EXECUTION' : 'SYSTEMS FOCUS'}
              </div>
              <p className="text-xs sm:text-sm text-[#E0DDD5] leading-relaxed">
                {statement}
              </p>
            </div>
          ))}
        </div>

        {/* Education Mobile Pill */}
        <div className="font-mono text-[10px] text-[#F1EEE7] bg-[#0A0A0A] p-3 border border-white/10 rounded-xl tracking-tight text-center mt-2">
          <span className="text-[#C87941] font-bold">{PORTFOLIO_DATA.education.institution}</span>
          <div>{PORTFOLIO_DATA.education.degree} • CGPA: {PORTFOLIO_DATA.education.cgpa}</div>
        </div>
      </div>
    </div>
  );
}
