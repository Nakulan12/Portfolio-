'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const SelectedWorkSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'SOFTWARE', 'BACKEND', 'IOT'];

  const filteredProjects = activeCategory === 'ALL'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === activeCategory);

  const flagshipProject = PORTFOLIO_DATA.projects.find(p => p.flagship) || PORTFOLIO_DATA.projects[0];
  const secondaryProjects = filteredProjects.filter(p => p.id !== flagshipProject.id);

  return (
    <section id="work" className="py-24 border-b border-graphite-border bg-graphite-bg">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-graphite-border gap-6">
          <div>
            <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block mb-2">
              THE WORKSHOP &amp; PROJECTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-main tracking-tight">
              SELECTED WORK
            </h2>
            <p className="text-sm text-text-muted mt-2">
              Things I built to understand real problems.
            </p>
          </div>

          {/* Text Filter Buttons */}
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded transition-colors uppercase font-medium ${
                  activeCategory === cat
                    ? 'bg-copper text-text-main font-bold'
                    : 'bg-graphite-surface border border-graphite-border text-text-muted hover:text-text-main hover:border-copper'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FLAGSHIP PROJECT: 01 — SMARTTRACK */}
        {(activeCategory === 'ALL' || activeCategory === 'IOT') && (
          <div className="mb-16">
            <div className="bg-graphite-surface border border-graphite-border rounded-xl p-8 lg:p-10 shadow-md hover:border-copper transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Content Side */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-copper text-text-main rounded">
                      FLAGSHIP PROJECT {flagshipProject.number}
                    </span>
                    <span className="font-mono text-xs font-semibold text-text-muted uppercase">
                      {flagshipProject.engineeringContext}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
                      {flagshipProject.title}
                    </h3>
                    <p className="text-sm font-mono font-semibold text-copper mt-1">
                      {flagshipProject.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-text-muted leading-relaxed">
                    {flagshipProject.oneLiner}
                  </p>

                  <div className="space-y-3 bg-graphite-secondary p-4 rounded-lg border border-graphite-border text-xs">
                    <div>
                      <span className="font-mono font-bold text-copper uppercase block mb-1">THE PROBLEM</span>
                      <p className="text-text-muted">{flagshipProject.detail.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono font-bold text-copper uppercase block mb-1">THE APPROACH</span>
                      <p className="text-text-muted">{flagshipProject.detail.approach}</p>
                    </div>
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {flagshipProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-graphite-bg border border-graphite-border rounded text-[11px] font-mono text-text-main font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-4 pt-2">
                    <Link
                      href={`/projects/${flagshipProject.id}`}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded bg-copper text-text-main font-mono text-xs tracking-wider uppercase font-bold hover:bg-copper-hover transition-colors"
                    >
                      <span>VIEW CASE STUDY</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {flagshipProject.githubUrl && (
                      <a
                        href={flagshipProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded border border-graphite-border text-text-main font-mono text-xs font-semibold hover:border-copper transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>GITHUB ↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Visual Technical Preview Side */}
                <div className="lg:col-span-5">
                  <div className="bg-graphite-bg border border-graphite-border rounded-lg p-6 font-mono text-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-graphite-border pb-3">
                      <span className="font-bold text-text-main uppercase">TELEMETRY PIPELINE</span>
                      <span className="text-[10px] text-copper bg-copper/10 px-2 py-0.5 rounded border border-copper/20">REAL-TIME</span>
                    </div>

                    <div className="space-y-3 text-[11px]">
                      <div className="flex items-center justify-between p-2 bg-graphite-surface rounded border border-graphite-border">
                        <span className="text-text-muted">SENSORS:</span>
                        <span className="font-semibold text-text-main">ESP32 Accelerometer / Gyro</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-graphite-surface rounded border border-graphite-border">
                        <span className="text-text-muted">PROTOCOL:</span>
                        <span className="font-semibold text-text-main">MQTT (Lightweight Telemetry)</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-graphite-surface rounded border border-graphite-border">
                        <span className="text-text-muted">BACKEND PIPELINE:</span>
                        <span className="font-semibold text-text-main">Express / Node.js Ingestion</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-graphite-surface rounded border border-graphite-border">
                        <span className="text-text-muted">STORAGE &amp; MAP:</span>
                        <span className="font-semibold text-text-main">MongoDB GeoJSON + Leaflet UI</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-graphite-border text-[10px] text-text-faint flex items-center justify-between">
                      <span>Status: Hardware Verified</span>
                      <span>Latency: &lt;100ms</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* SECONDARY SELECTED PROJECTS GRID (UDCF, ICD MAPPING) */}
        {secondaryProjects.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <span className="w-1.5 h-1.5 bg-copper rounded-full"></span>
              <h3 className="font-mono text-xs tracking-widest uppercase text-text-main font-bold">
                SYSTEMS &amp; BACKEND ENGINEERING
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {secondaryProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-graphite-surface border border-graphite-border rounded-lg p-6 flex flex-col justify-between hover:border-copper transition-colors shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-copper">
                        PROJECT {project.number}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 bg-graphite-secondary border border-graphite-border rounded text-text-muted font-medium">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold text-text-main tracking-tight">
                        {project.title}
                      </h4>
                      <p className="text-xs font-mono text-text-muted mt-0.5">
                        {project.engineeringContext}
                      </p>
                    </div>

                    <p className="text-xs text-text-muted leading-relaxed">
                      {project.oneLiner}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-graphite-bg border border-graphite-border rounded text-[10px] font-mono text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-graphite-border flex items-center justify-between">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center space-x-1 text-xs font-mono font-bold text-copper hover:underline uppercase tracking-wider"
                    >
                      <span>VIEW CASE STUDY</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-text-faint hover:text-text-main flex items-center space-x-1"
                      >
                        <span>GITHUB</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
