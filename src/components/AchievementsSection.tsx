'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <section className="py-20 border-b border-graphite-border bg-graphite-surface">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        
        <div className="mb-12 pb-6 border-b border-graphite-border">
          <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block mb-2">
            RECOGNITION &amp; MILESTONES
          </span>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight uppercase">
            BEYOND THE CLASSROOM
          </h2>
          <p className="text-sm text-text-muted mt-1">
            Verified engineering achievements and hackathon milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.achievements.map((item) => (
            <div 
              key={item.title}
              className="p-6 bg-graphite-bg border border-graphite-border rounded-lg space-y-3 hover:border-copper transition-colors"
            >
              <div className="font-mono text-3xl font-black text-copper tracking-tight">
                {item.metric}
              </div>
              <h3 className="font-mono text-xs font-bold text-text-main uppercase tracking-wider">
                {item.title}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
