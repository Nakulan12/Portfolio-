'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const Footer: React.FC = () => {
  const { personalInfo } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-graphite-bg border-t border-graphite-border font-mono text-xs text-text-muted">
      <div className="max-w-site mx-auto px-6 lg:px-12 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-graphite-border">
          {/* Left Brand */}
          <div className="space-y-1">
            <span className="font-bold text-sm text-text-main tracking-wider uppercase block">
              {personalInfo.name}
            </span>
            <p className="text-xs text-text-muted">
              SOFTWARE ENGINEER · Cloud · Backend · Systems · AI
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap gap-6 text-xs uppercase tracking-wider font-semibold">
            <a href="#work" className="hover:text-copper transition-colors">WORK</a>
            <a href="#experience" className="hover:text-copper transition-colors">EXPERIENCE</a>
            <a href="#engineering" className="hover:text-copper transition-colors">ENGINEERING</a>
            <a href="#about" className="hover:text-copper transition-colors">ABOUT</a>
            <a href="#contact" className="hover:text-copper transition-colors">CONTACT</a>
            <a 
              href={personalInfo.socials.resumeUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-copper hover:underline"
            >
              RESUME
            </a>
          </nav>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-faint">
          <div>
            <span>© 2026 {personalInfo.name}. All rights reserved.</span>
            <span className="mx-2">·</span>
            <span className="text-copper font-bold">{personalInfo.tagline}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1 hover:text-copper transition-colors font-bold uppercase tracking-wider"
          >
            <span>↑ BACK TO TOP</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
