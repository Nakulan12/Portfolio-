'use client';

import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const ResumeCTA: React.FC = () => {
  const { resumeUrl } = PORTFOLIO_DATA.personalInfo.socials;

  return (
    <section className="py-20 border-b border-graphite-border bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center justify-center p-3 bg-copper/10 text-copper rounded-full border border-copper/20">
            <FileText className="w-6 h-6" />
          </div>

          <h2 className="text-3xl font-extrabold text-text-main tracking-tight uppercase">
            THE SHORT VERSION
          </h2>

          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Prefer the concise version? View or download my resume.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded bg-copper text-text-main tracking-wider uppercase font-bold hover:bg-copper-hover transition-colors shadow-sm"
            >
              <Eye className="w-4 h-4" />
              <span>VIEW RESUME ↗</span>
            </a>

            <a
              href={resumeUrl}
              download="Nakulan_R_Resume.pdf"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded bg-graphite-surface border border-graphite-border text-text-main tracking-wider uppercase font-semibold hover:border-copper transition-colors shadow-sm"
            >
              <Download className="w-4 h-4 text-copper" />
              <span>DOWNLOAD PDF ↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
