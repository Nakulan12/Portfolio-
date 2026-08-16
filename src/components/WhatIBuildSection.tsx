'use client';

import React from 'react';
import { Server, Cloud, Cpu } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const WhatIBuildSection: React.FC = () => {
  const icons = [
    <Server className="w-5 h-5 text-copper" key="server" />,
    <Cloud className="w-5 h-5 text-copper" key="cloud" />,
    <Cpu className="w-5 h-5 text-copper" key="cpu" />
  ];

  return (
    <section className="py-16 border-b border-graphite-border bg-graphite-secondary">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="flex items-center space-x-3 mb-8">
          <span className="w-1.5 h-1.5 bg-copper rounded-full"></span>
          <h2 className="font-mono text-xs tracking-widest uppercase text-text-main font-bold">
            WHAT I BUILD
          </h2>
        </div>

        {/* Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.whatIBuild.map((item, idx) => (
            <div 
              key={item.title}
              className="p-6 bg-graphite-surface border border-graphite-border rounded-md space-y-4 hover:border-copper transition-colors"
            >
              <div className="flex items-center justify-between border-b border-graphite-border pb-3">
                <span className="font-mono text-xs font-bold text-copper">0{idx + 1}</span>
                {icons[idx]}
              </div>
              <h3 className="font-mono text-sm font-bold text-text-main tracking-wide uppercase">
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
