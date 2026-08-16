'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const EngineeringToolkit: React.FC = () => {
  return (
    <section id="engineering" className="py-20 border-b border-graphite-border bg-graphite-surface">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="mb-12 pb-6 border-b border-graphite-border">
          <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block mb-2">
            ENGINEERING DISCIPLINES &amp; STACK
          </span>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            ENGINEERING TOOLKIT
          </h2>
          <p className="text-sm text-text-muted mt-1">
            Core technical capability map and domain fundamentals.
          </p>
        </div>

        {/* Technical Capability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.disciplines.map((item, idx) => (
            <div 
              key={item.name}
              className="bg-graphite-bg border border-graphite-border rounded-lg p-5 space-y-3 hover:border-copper transition-colors"
            >
              <div className="flex items-center justify-between border-b border-graphite-border pb-2">
                <span className="font-mono text-xs font-bold text-copper">0{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-copper"></span>
              </div>

              <h3 className="font-mono text-sm font-bold text-text-main tracking-wider uppercase">
                {item.name}
              </h3>

              <p className="text-xs text-text-muted leading-relaxed font-normal">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
