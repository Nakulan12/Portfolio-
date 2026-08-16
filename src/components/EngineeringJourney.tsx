'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const EngineeringJourney: React.FC = () => {
  return (
    <section className="py-20 border-b border-graphite-border bg-graphite-surface">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block">
            GROWTH DIRECTION
          </span>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            ENGINEERING JOURNEY
          </h2>
          <p className="text-xs text-text-muted font-mono">
            A continuous technical progression of curiosity, experimentation, and building depth.
          </p>
        </div>

        {/* Technical Progression Diagram */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-4xl mx-auto py-4">
          {PORTFOLIO_DATA.engineeringJourney.map((step, idx) => (
            <React.Fragment key={step}>
              <div className="px-4 py-2 bg-graphite-bg border border-graphite-border rounded-md font-mono text-xs font-bold text-text-main shadow-sm hover:border-copper transition-colors">
                {step}
              </div>
              {idx < PORTFOLIO_DATA.engineeringJourney.length - 1 && (
                <span className="font-mono text-xs text-copper font-bold">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Tagline Conclusion */}
        <div className="mt-12 text-center border-t border-graphite-border pt-6 space-y-1">
          <p className="font-mono text-sm font-bold text-copper tracking-wider uppercase">
            {PORTFOLIO_DATA.personalInfo.tagline}
          </p>
          <p className="font-mono text-xs text-text-muted italic">
            &quot;{PORTFOLIO_DATA.personalInfo.subtagline}&quot;
          </p>
        </div>

      </div>
    </section>
  );
};
