'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const AboutSection: React.FC = () => {
  const { personalInfo } = PORTFOLIO_DATA;

  const principles = [
    {
      step: '01',
      title: 'BUILD',
      description: 'Turn ideas into working software.'
    },
    {
      step: '02',
      title: 'UNDERSTAND',
      description: 'Go beyond making things work and understand the underlying systems.'
    },
    {
      step: '03',
      title: 'IMPROVE',
      description: 'Continuously strengthen fundamentals, architecture, performance and engineering practices.'
    }
  ];

  return (
    <section id="about" className="py-20 border-b border-graphite-border bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block mb-2">
              WHY I BUILD &amp; ARCHIVE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
              A little about how I build.
            </h2>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8 space-y-8">
            <p className="text-base sm:text-lg text-text-main leading-relaxed font-normal">
              {personalInfo.bioStatements[0]}
            </p>
            
            <p className="text-base text-text-muted leading-relaxed">
              {personalInfo.bioStatements[1]} {personalInfo.bioStatements[2]}
            </p>

            {/* Principles: HOW I LEARN */}
            <div className="pt-6 border-t border-graphite-border">
              <h3 className="font-mono text-xs tracking-wider uppercase text-text-main font-bold mb-6">
                HOW I LEARN
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {principles.map((p) => (
                  <div 
                    key={p.step}
                    className="p-5 bg-graphite-surface border border-graphite-border rounded-md space-y-2 hover:border-copper transition-colors"
                  >
                    <span className="font-mono text-xs font-bold text-copper block">
                      {p.step}
                    </span>
                    <h4 className="font-mono text-sm font-bold text-text-main">
                      {p.title}
                    </h4>
                    <p className="text-xs text-text-muted leading-normal">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
