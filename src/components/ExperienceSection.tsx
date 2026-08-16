'use client';

import React from 'react';
import { Briefcase, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const { professionalExperience, leadership } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-20 border-b border-graphite-border bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="mb-12 pb-6 border-b border-graphite-border">
          <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block mb-2">
            CAREER &amp; LEADERSHIP
          </span>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            CAREER &amp; LEADERSHIP
          </h2>
          <p className="text-sm text-text-muted mt-1">
            Technical leadership, professional roles, and engineering experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Experience Content Column */}
          <div className="lg:col-span-12 space-y-12">
            
            {/* SUBSECTION 1: PROFESSIONAL EXPERIENCE */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 pb-3 border-b border-graphite-border">
                <Briefcase className="w-4 h-4 text-copper" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-text-main">
                  PROFESSIONAL EXPERIENCE
                </h3>
              </div>

              <div className="space-y-6">
                {professionalExperience.map((exp) => (
                  <div 
                    key={exp.company}
                    className="p-6 bg-graphite-surface border border-graphite-border rounded-lg space-y-3 hover:border-copper transition-colors shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-graphite-border pb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-copper">{exp.number}</span>
                          <h4 className="text-lg font-extrabold text-text-main tracking-tight">
                            {exp.role}
                          </h4>
                        </div>
                        <p className="font-mono text-xs font-semibold text-copper mt-0.5">
                          {exp.company} · {exp.employmentType}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end font-mono text-xs text-text-faint">
                        <span className="font-semibold">{exp.duration}</span>
                        <span className="text-[11px] text-text-muted">{exp.locationType}</span>
                      </div>
                    </div>

                    {exp.description && (
                      <p className="text-xs text-text-muted leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* SUBSECTION 2: LEADERSHIP & COMMUNITY */}
            <div className="space-y-6 pt-4 border-t border-graphite-border">
              <div className="flex items-center space-x-3 pb-3 border-b border-graphite-border">
                <Users className="w-4 h-4 text-copper" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-text-main">
                  LEADERSHIP &amp; COMMUNITY
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {leadership.map((item) => (
                  <div 
                    key={item.organization}
                    className="p-6 bg-graphite-surface border border-graphite-border rounded-lg space-y-3 hover:border-copper transition-colors shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-graphite-border pb-3">
                      <div>
                        <h4 className="text-lg font-extrabold text-text-main tracking-tight">
                          {item.organization}
                        </h4>
                        <p className="font-mono text-xs font-semibold text-copper mt-0.5">
                          {item.role}
                        </p>
                      </div>

                      <span className="font-mono text-[10px] text-copper bg-copper/10 px-2.5 py-1 rounded border border-copper/20 self-start sm:self-auto font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>

                    {item.description && (
                      <p className="text-xs text-text-muted leading-relaxed">
                        {item.description}
                      </p>
                    )}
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
