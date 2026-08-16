'use client';

import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const GithubSection: React.FC = () => {
  const { socials } = PORTFOLIO_DATA.personalInfo;

  return (
    <section className="py-20 border-b border-graphite-border bg-graphite-surface">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="bg-graphite-bg border border-graphite-border rounded-xl p-8 lg:p-10 shadow-sm hover:border-copper transition-colors">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center space-x-2">
                <Github className="w-5 h-5 text-copper" />
                <span className="font-mono text-xs tracking-widest uppercase text-text-main font-bold">
                  CODE &amp; OPEN SOURCE
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
                Explore my public code repositories on GitHub.
              </h2>

              <p className="text-sm text-text-muted leading-relaxed max-w-2xl">
                I publish backend microservices, hardware IoT firmware, machine learning pipelines, and experimental projects under open-source software practices.
              </p>

              <div className="font-mono text-xs text-copper font-semibold pt-1">
                {socials.githubHandle}
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded bg-copper text-text-main font-mono text-xs tracking-wider uppercase font-bold hover:bg-copper-hover transition-colors shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>github.com/Nakulan12 →</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
