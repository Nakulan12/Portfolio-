'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const CurrentlyBuilding: React.FC = () => {
  const { personalInfo } = PORTFOLIO_DATA;

  return (
    <section className="py-20 border-b border-graphite-border bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block">
              ACTIVE FOCUS
            </span>
            <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
              CURRENTLY BUILDING
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {personalInfo.futureStatement}
            </p>

            <div className="p-4 bg-graphite-surface border border-graphite-border rounded-md font-mono text-xs text-text-main space-y-1">
              <span className="text-copper font-bold block uppercase">ENGINEERING GOAL</span>
              <p className="text-text-muted italic">
                &quot;{personalInfo.goalStatement}&quot;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {PORTFOLIO_DATA.currentlyBuilding.map((item) => (
              <div 
                key={item.id}
                className="p-4 bg-graphite-surface border border-graphite-border rounded-lg flex items-center justify-between hover:border-copper transition-colors shadow-sm"
              >
                <div className="flex items-center space-x-4">
                  <span className="font-mono text-xs font-bold text-copper">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="font-mono text-sm font-bold text-text-main">
                      {item.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center space-x-1.5 font-mono text-[10px] text-copper bg-copper/10 px-2.5 py-1 rounded border border-copper/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse"></span>
                  <span>ACTIVE</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
