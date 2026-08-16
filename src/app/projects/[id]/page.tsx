import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Github, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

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
    <div className="min-h-screen bg-graphite-bg text-text-main flex flex-col font-sans selection:bg-copper/20 selection:text-copper">
      <Header />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-site mx-auto px-6 lg:px-12 space-y-12">
          
          {/* Back Navigation Button */}
          <div>
            <Link
              href="/#work"
              className="inline-flex items-center space-x-2 font-mono text-xs font-bold text-copper hover:underline uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>BACK TO SELECTED WORK</span>
            </Link>
          </div>

          {/* PROJECT HEADER */}
          <div className="border-b border-graphite-border pb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="px-2.5 py-1 bg-copper text-text-main font-bold rounded">
                PROJECT {project.number}
              </span>
              <span className="px-2.5 py-1 bg-graphite-surface border border-graphite-border text-text-main font-medium rounded">
                {project.category}
              </span>
              <span className="text-text-muted font-semibold">
                {project.engineeringContext}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-main tracking-tight">
              {project.title}
            </h1>
            <p className="text-lg font-mono text-copper font-semibold">
              {project.subtitle}
            </p>

            <p className="text-base text-text-muted leading-relaxed max-w-3xl pt-2">
              {project.oneLiner}
            </p>

            {/* Quick Links */}
            <div className="flex items-center space-x-4 pt-4 font-mono text-xs">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-copper text-text-main font-bold rounded hover:bg-copper-hover transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>VIEW REPOSITORY ↗</span>
                </a>
              )}
            </div>
          </div>

          {/* MAIN CASE STUDY BODY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* THE PROBLEM */}
              <section className="space-y-3">
                <h2 className="font-mono text-xs tracking-widest uppercase text-copper font-bold">
                  01 / THE PROBLEM
                </h2>
                <div className="p-6 bg-graphite-surface border border-graphite-border rounded-lg text-sm leading-relaxed text-text-main">
                  {detail.problem}
                </div>
              </section>

              {/* THE IDEA */}
              <section className="space-y-3">
                <h2 className="font-mono text-xs tracking-widest uppercase text-copper font-bold">
                  02 / THE CORE CONCEPT
                </h2>
                <p className="text-sm leading-relaxed text-text-muted">
                  {detail.idea}
                </p>
              </section>

              {/* THE APPROACH */}
              <section className="space-y-3">
                <h2 className="font-mono text-xs tracking-widest uppercase text-copper font-bold">
                  03 / TECHNICAL APPROACH
                </h2>
                <p className="text-sm leading-relaxed text-text-muted">
                  {detail.approach}
                </p>
              </section>

              {/* SYSTEM ARCHITECTURE */}
              <section className="space-y-4">
                <h2 className="font-mono text-xs tracking-widest uppercase text-copper font-bold">
                  04 / SYSTEM ARCHITECTURE DIAGRAM
                </h2>

                <div className="p-6 bg-graphite-surface border border-graphite-border rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-graphite-border pb-3 font-mono text-xs">
                    <span className="font-bold text-text-main">DATA FLOW &amp; COMPONENT TOPOLOGY</span>
                    <span className="text-text-faint">VERIFIED MAP</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 py-6 font-mono text-xs">
                    {detail.architectureNodes.map((node, idx) => (
                      <React.Fragment key={node}>
                        <div className="px-3 py-2 bg-graphite-secondary border border-graphite-border rounded text-text-main font-bold shadow-sm">
                          {node}
                        </div>
                        {idx < detail.architectureNodes.length - 1 && (
                          <span className="text-copper font-bold">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </section>

              {/* IMPLEMENTATION & MY CONTRIBUTION */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-graphite-surface border border-graphite-border rounded-lg space-y-2">
                  <h3 className="font-mono text-xs font-bold text-text-main uppercase">
                    IMPLEMENTATION DETAILS
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {detail.implementation}
                  </p>
                </div>

                <div className="p-6 bg-graphite-surface border border-graphite-border rounded-lg space-y-2">
                  <h3 className="font-mono text-xs font-bold text-copper uppercase">
                    MY VERIFIED CONTRIBUTION
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {detail.contribution}
                  </p>
                </div>
              </section>

              {/* CHALLENGES & FACTUAL OUTCOME */}
              <section className="space-y-6 border-t border-graphite-border pt-8">
                {detail.challenges && (
                  <div className="space-y-2">
                    <h3 className="font-mono text-xs font-bold text-text-main uppercase">
                      ENGINEERING CHALLENGES OVERCOME
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {detail.challenges}
                    </p>
                  </div>
                )}

                <div className="p-6 bg-copper/10 border border-copper/20 rounded-lg space-y-2">
                  <div className="flex items-center space-x-2 text-copper font-mono text-xs font-bold uppercase">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>FACTUAL OUTCOME &amp; VERIFICATION</span>
                  </div>
                  <p className="text-sm text-text-main font-medium leading-relaxed">
                    {detail.outcome}
                  </p>
                </div>
              </section>

            </div>

            {/* Right Sidebar: Tech Stack & Specs */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-graphite-surface border border-graphite-border rounded-xl space-y-6 sticky top-28">
                
                <div>
                  <h3 className="font-mono text-xs font-bold text-text-main uppercase mb-3 border-b border-graphite-border pb-2">
                    TECHNOLOGY STACK
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-graphite-bg border border-graphite-border rounded font-mono text-xs text-text-main font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 font-mono text-xs border-t border-graphite-border pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">PROJECT ID:</span>
                    <span className="font-bold text-text-main">{project.id}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">DOMAIN:</span>
                    <span className="font-bold text-text-main">{project.category}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">FLAGSHIP STATUS:</span>
                    <span className="font-bold text-copper">
                      {project.flagship ? 'FLAGSHIP' : 'SELECTED WORK'}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/#work"
                    className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded bg-copper text-text-main font-mono text-xs font-bold uppercase tracking-wider hover:bg-copper-hover transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>RETURN TO PORTFOLIO</span>
                  </Link>
                </div>

              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
