'use client';

import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const EducationSection: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section className="py-20 border-b border-graphite-border bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4">
            <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block mb-2">
              ACADEMIC BACKGROUND
            </span>
            <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
              EDUCATION
            </h2>
            <p className="text-sm text-text-muted mt-2">
              Formal software systems degree foundation.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="p-8 bg-graphite-surface border border-graphite-border rounded-xl space-y-5 shadow-sm hover:border-copper transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-graphite-border pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-copper/10 text-copper rounded-md border border-copper/20">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-text-main">
                      {education.institution}
                    </h3>
                    <p className="text-sm font-semibold text-copper mt-0.5">
                      {education.degree}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-graphite-secondary border border-graphite-border rounded font-mono text-xs font-bold text-text-main">
                  <Award className="w-3.5 h-3.5 text-copper" />
                  <span>CGPA: {education.cgpa}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-text-muted pt-1">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-copper" />
                  <span>Duration: {education.duration}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-copper" />
                  <span>{education.location}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
