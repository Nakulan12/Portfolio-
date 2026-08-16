'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const HeroSection: React.FC = () => {
  const { personalInfo } = PORTFOLIO_DATA;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-graphite-border overflow-hidden bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Narrative */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Category / Role Badge */}
            <div className="inline-flex items-center space-x-3">
              <span className="w-1.5 h-1.5 bg-copper rounded-full"></span>
              <span className="font-mono text-xs tracking-widest uppercase text-text-muted font-semibold">
                SOFTWARE ENGINEER / BUILDER
              </span>
            </div>

            {/* Main Editorial Statement */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main tracking-tight leading-[1.08]">
                {personalInfo.name}
              </h1>
              <p className="mt-4 text-2xl sm:text-3xl font-extrabold text-copper tracking-tight max-w-xl leading-tight">
                {personalInfo.headline}
              </p>
            </div>

            {/* Original Bio Narrative */}
            <p className="text-base text-text-muted leading-relaxed max-w-xl font-normal">
              {personalInfo.bioStatements[0]} {personalInfo.bioStatements[1]}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs">
              <a
                href="#work"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded bg-copper text-text-main uppercase font-bold tracking-wider hover:bg-copper-hover transition-colors shadow-sm"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.socials.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded bg-graphite-surface border border-graphite-border text-text-main uppercase font-semibold hover:border-copper transition-colors shadow-sm"
              >
                <FileText className="w-4 h-4 text-copper" />
                <span>VIEW RESUME ↗</span>
              </a>
            </div>

            {/* Verified Social Links */}
            <div className="pt-2 flex items-center space-x-6 text-xs font-mono text-text-muted">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 hover:text-copper transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB ↗</span>
              </a>

              <span className="text-graphite-border">|</span>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 hover:text-copper transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LINKEDIN ↗</span>
              </a>
            </div>

          </div>

          {/* Right Column: Sophisticated Technical Architecture Diagram */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-graphite-surface border border-graphite-border rounded-lg p-6 shadow-md">
              <div className="flex items-center justify-between border-b border-graphite-border pb-3 mb-6">
                <div className="flex items-center space-x-2 font-mono text-[11px] text-text-muted">
                  <span className="w-2 h-2 rounded-full bg-copper"></span>
                  <span className="font-semibold uppercase tracking-wider">SYSTEM TOPOLOGY</span>
                </div>
                <span className="font-mono text-[10px] text-text-faint">VERIFIED ARCHITECTURE</span>
              </div>

              {/* Technical Schematic SVG */}
              <div className="relative py-2">
                <svg viewBox="0 0 340 260" className="w-full h-auto text-text-main" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Subtle Dark Grid Background */}
                  <pattern id="dark-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#343530" strokeWidth="0.8" />
                  </pattern>
                  <rect width="340" height="260" fill="url(#dark-grid)" rx="4" />

                  {/* Flow Connecting Lines */}
                  <path d="M 170 45 L 170 85" stroke="#B66A4A" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 170 125 L 170 155" stroke="#B66A4A" strokeWidth="1.5" />
                  <path d="M 170 155 L 60 155 L 60 185" stroke="#B66A4A" strokeWidth="1.5" />
                  <path d="M 170 155 L 170 185" stroke="#B66A4A" strokeWidth="1.5" />
                  <path d="M 170 155 L 280 155 L 280 185" stroke="#B66A4A" strokeWidth="1.5" />

                  {/* Top Node: CLIENT / INTERFACE */}
                  <rect x="105" y="15" width="130" height="30" rx="4" fill="#181916" stroke="#343530" strokeWidth="1.2" />
                  <text x="170" y="34" fontFamily="monospace" fontSize="10" fontWeight="600" fill="#F3F1EA" textAnchor="middle">CLIENT / INTERFACE</text>

                  {/* Core Node: BACKEND SERVICES */}
                  <rect x="90" y="85" width="160" height="40" rx="4" fill="#B66A4A" />
                  <text x="170" y="109" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#F3F1EA" textAnchor="middle" letterSpacing="0.5">BACKEND CORE</text>
                  <text x="170" y="120" fontFamily="monospace" fontSize="8" fill="#F3F1EA" textAnchor="middle" fillOpacity="0.8">REST APIs · Auth · Logic</text>

                  {/* Bottom Node 1: DATA */}
                  <rect x="15" y="185" width="90" height="45" rx="4" fill="#181916" stroke="#343530" strokeWidth="1.2" />
                  <text x="60" y="206" fontFamily="monospace" fontSize="10" fontWeight="700" fill="#F3F1EA" textAnchor="middle">DATA</text>
                  <text x="60" y="220" fontFamily="monospace" fontSize="8" fill="#A8A79F" textAnchor="middle">SQL / NoSQL</text>

                  {/* Bottom Node 2: CLOUD */}
                  <rect x="125" y="185" width="90" height="45" rx="4" fill="#181916" stroke="#343530" strokeWidth="1.2" />
                  <text x="170" y="206" fontFamily="monospace" fontSize="10" fontWeight="700" fill="#F3F1EA" textAnchor="middle">CLOUD</text>
                  <text x="170" y="220" fontFamily="monospace" fontSize="8" fill="#A8A79F" textAnchor="middle">Azure · AWS</text>

                  {/* Bottom Node 3: AI / ML */}
                  <rect x="235" y="185" width="90" height="45" rx="4" fill="#181916" stroke="#343530" strokeWidth="1.2" />
                  <text x="280" y="206" fontFamily="monospace" fontSize="10" fontWeight="700" fill="#F3F1EA" textAnchor="middle">AI / ML</text>
                  <text x="280" y="220" fontFamily="monospace" fontSize="8" fill="#A8A79F" textAnchor="middle">Models · MLOps</text>
                </svg>
              </div>

              {/* Caption */}
              <div className="mt-4 pt-3 border-t border-graphite-border flex items-center justify-between text-[11px] font-mono text-text-muted">
                <span>Architecture Focus</span>
                <span className="font-bold text-copper">Reliable &amp; Scalable</span>
              </div>
            </div>
          </div>

        </div>

        {/* Hero Metadata Strip */}
        <div className="mt-16 pt-6 border-t border-graphite-border grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-text-muted">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-copper rounded-full"></span>
            <span className="font-semibold text-text-main">{personalInfo.degree}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-text-faint">/</span>
            <span>BACKEND + CLOUD</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-text-faint">/</span>
            <span>AI / ML SYSTEMS</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-text-faint">/</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>

      </div>
    </section>
  );
};
