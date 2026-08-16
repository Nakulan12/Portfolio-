import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    id: project.id,
  }));
}

export function generateMetadata({ params }: PageProps) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === params.id);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — Case Study | Nakulan R.`,
    description: project.oneLiner,
  };
}

export default function ProjectCaseStudyPage({ params }: PageProps) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const { detail } = project;

  return (
    <div className="min-h-screen bg-void text-ivory font-sans selection:bg-copper/20 selection:text-copper">
      {/* Minimal back navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-ivory-faint hover:text-copper transition-colors"
        >
          <span className="w-8 h-px bg-current" />
          <span>Return to Universe</span>
        </Link>
      </nav>

      <main className="pt-32 pb-24 px-6 lg:px-16 max-w-6xl mx-auto">
        {/* Project header */}
        <div className="mb-20 space-y-6">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-ivory-faint">
            Project {project.number} — {project.engineeringContext}
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-sans font-bold tracking-tight text-ivory leading-[0.9]">
            {project.title}
          </h1>

          <p className="text-lg text-ivory-muted max-w-2xl leading-relaxed">
            {project.subtitle}
          </p>

          <p className="text-sm text-ivory-faint max-w-xl leading-relaxed">
            {project.oneLiner}
          </p>

          <div className="flex items-center gap-6 pt-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.2em] uppercase text-copper hover:text-copper-light transition-colors"
              >
                View Repository ↗
              </a>
            )}
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ivory-faint">
              {project.category}
            </span>
          </div>
        </div>

        {/* Thin divider */}
        <div className="w-full h-px bg-void-border mb-20" />

        {/* Case study content — editorial layout, NOT cards */}
        <div className="space-y-24">
          {/* THE PROBLEM */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper sticky top-32">
                01 — The Problem
              </div>
            </div>
            <div className="lg:col-span-9">
              <p className="text-xl text-ivory leading-relaxed">
                {detail.problem}
              </p>
            </div>
          </section>

          {/* THE CONCEPT */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper sticky top-32">
                02 — Core Concept
              </div>
            </div>
            <div className="lg:col-span-9">
              <p className="text-lg text-ivory-muted leading-relaxed">
                {detail.idea}
              </p>
            </div>
          </section>

          {/* APPROACH */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper sticky top-32">
                03 — Technical Approach
              </div>
            </div>
            <div className="lg:col-span-9">
              <p className="text-lg text-ivory-muted leading-relaxed">
                {detail.approach}
              </p>
            </div>
          </section>

          {/* ARCHITECTURE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper sticky top-32">
                04 — Architecture
              </div>
            </div>
            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center gap-3 py-8">
                {detail.architectureNodes.map((node, idx) => (
                  <React.Fragment key={node}>
                    <div className="px-4 py-2 border border-void-border text-ivory font-mono text-xs">
                      {node}
                    </div>
                    {idx < detail.architectureNodes.length - 1 && (
                      <span className="text-copper font-mono text-xs">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* IMPLEMENTATION */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper sticky top-32">
                05 — Implementation
              </div>
            </div>
            <div className="lg:col-span-9 space-y-8">
              <p className="text-sm text-ivory-muted leading-relaxed">
                {detail.implementation}
              </p>
              <div className="border-l-2 border-copper pl-6">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-copper mb-2">
                  My Contribution
                </div>
                <p className="text-sm text-ivory leading-relaxed">
                  {detail.contribution}
                </p>
              </div>
            </div>
          </section>

          {/* CHALLENGES */}
          {detail.challenges && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-3">
                <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-ivory-faint sticky top-32">
                  Challenges
                </div>
              </div>
              <div className="lg:col-span-9">
                <p className="text-sm text-ivory-muted leading-relaxed">
                  {detail.challenges}
                </p>
              </div>
            </section>
          )}

          {/* OUTCOME */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper sticky top-32">
                Outcome
              </div>
            </div>
            <div className="lg:col-span-9">
              <p className="text-lg text-ivory font-medium leading-relaxed">
                {detail.outcome}
              </p>
            </div>
          </section>

          {/* TECH STACK */}
          <section className="border-t border-void-border pt-12">
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-ivory-faint mb-6">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 border border-void-border font-mono text-[11px] text-ivory-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Back to home */}
        <div className="mt-24 pt-12 border-t border-void-border">
          <Link
            href="/"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-copper hover:text-copper-light transition-colors"
          >
            ← Return to Universe
          </Link>
        </div>
      </main>
    </div>
  );
}
