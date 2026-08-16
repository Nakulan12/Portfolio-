'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useState } from 'react';
import { Github, ArrowRight, Activity, ShieldCheck, GitMerge, Radio, Layers, Cpu } from 'lucide-react';

interface WorksWorldProps {
  visible: boolean;
  progress: number;
}

export default function WorksWorld({ visible, progress }: WorksWorldProps) {
  const [activePortalIndex, setActivePortalIndex] = useState<number>(0);
  const [hoveredPortal, setHoveredPortal] = useState<number | null>(null);

  if (!visible) return null;

  const { projects } = PORTFOLIO_DATA;
  const displayProjects = projects.slice(0, 3);

  // Derive which portal is active based on progress or user selection
  const portalIndexFromProgress = Math.min(
    Math.floor(progress * displayProjects.length),
    displayProjects.length - 1
  );
  const currentActive = hoveredPortal !== null ? hoveredPortal : portalIndexFromProgress;
  const activeProject = displayProjects[currentActive] || displayProjects[0];

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-between p-6 md:p-12 overflow-hidden font-sans">
      {/* Background Volumetric Atmosphere per Active Project */}
      <div className="absolute inset-0 pointer-events-none -z-10 transition-colors duration-1000">
        {activeProject.id === 'smarttrack' && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C87941]/10 via-[#0A0A0A]/80 to-[#0A0A0A]" />
        )}
        {activeProject.id === 'udcf' && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#4A88A9]/15 via-[#0A0A0A]/80 to-[#0A0A0A]" />
        )}
        {activeProject.id === 'icd-mapping' && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#5C9EBF]/10 via-[#0A0A0A]/80 to-[#0A0A0A]" />
        )}
      </div>

      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pointer-events-auto flex items-center justify-between border-b border-white/10 pb-4"
      >
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C87941] animate-ping" />
          <span className="font-mono text-xs tracking-[0.3em] text-[#C87941] uppercase">
            CHAPTER 03 — IMMERSIVE WORKS PORTALS
          </span>
        </div>

        {/* Portal Switcher Tabs */}
        <div className="flex items-center gap-2">
          {displayProjects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setActivePortalIndex(idx);
                setHoveredPortal(idx);
              }}
              data-cursor-text="INSPECT"
              className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-300 uppercase ${
                currentActive === idx
                  ? 'bg-[#C87941] text-[#0A0A0A] font-bold border-[#F1EEE7]'
                  : 'bg-[#0F0F0F]/80 text-[#8A8A8A] border-white/10 hover:border-white/30'
              }`}
            >
              0{idx + 1}. {p.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Main Interactive Project Showcase Chamber */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto pointer-events-auto items-center">
        {/* Left Column: Massive Editorial Typography & Project Context */}
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#4A88A9] font-bold uppercase tracking-widest mb-2">
              <span>{activeProject.category}</span>
              <span>•</span>
              <span className="text-[#C87941]">{activeProject.subtitle}</span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F1EEE7] tracking-tight uppercase leading-[0.95]">
              {activeProject.title}
            </h2>
          </div>

          <p className="text-base md:text-lg text-[#E0DDD5] leading-relaxed opacity-95">
            {activeProject.oneLiner}
          </p>

          {/* Architecture Pipeline Tags */}
          <div className="space-y-2 pt-2">
            <div className="font-mono text-[10px] text-[#8A8A8A] tracking-widest uppercase">
              DISTRIBUTED ARCHITECTURE PIPELINE
            </div>
            <div className="flex flex-wrap gap-2">
              {activeProject.detail.architectureNodes.map((node, i) => (
                <span
                  key={i}
                  className="font-mono text-xs px-3 py-1 bg-[#0F0F0F]/90 border border-white/10 rounded-md text-[#F1EEE7] flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C87941]" />
                  {node}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {activeProject.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] text-[#8A8A8A] bg-white/5 border border-white/5 px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-6 pt-4">
            <Link
              href={`/projects/${activeProject.id}`}
              data-cursor-text="ENTER"
              className="inline-flex items-center gap-3 bg-[#C87941] text-[#0A0A0A] font-mono text-xs font-bold px-6 py-3.5 rounded-xl uppercase tracking-widest hover:bg-[#F1EEE7] transition-colors shadow-xl"
            >
              <span>EXPLORE CASE STUDY</span>
              <ArrowRight size={16} />
            </Link>

            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="OPEN"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#8A8A8A] hover:text-[#F1EEE7] transition-colors border border-white/10 hover:border-white/30 px-4 py-3.5 rounded-xl"
              >
                <Github size={16} />
                <span>REPOSITORY</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Column: Visual Environment Simulation Canvas */}
        <div className="lg:col-span-7 relative h-[380px] md:h-[480px] bg-[#0F0F0F]/90 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl overflow-hidden flex items-center justify-center">
          {/* SMARTTRACK VISUALIZER */}
          {activeProject.id === 'smarttrack' && (
            <div className="relative w-full h-full flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#C87941] uppercase tracking-widest border-b border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <Radio size={14} className="animate-pulse" /> LIVE TELEMETRY STREAM
                </span>
                <span className="text-[#4A88A9]">ESP32 → MQTT BROKER → LEAFLET</span>
              </div>

              {/* Animated Railway Track and Sensor Graph */}
              <svg className="w-full h-48 my-auto" viewBox="0 0 600 200" fill="none">
                {/* Dual Railway Tracks */}
                <line x1="20" y1="90" x2="580" y2="90" stroke="#8A8A8A" strokeWidth="2" strokeDasharray="6 6" />
                <line x1="20" y1="110" x2="580" y2="110" stroke="#8A8A8A" strokeWidth="2" strokeDasharray="6 6" />

                {/* Railway Sleepers */}
                {Array.from({ length: 24 }).map((_, i) => (
                  <line
                    key={i}
                    x1={30 + i * 23}
                    y1="80"
                    x2={30 + i * 23}
                    y2="120"
                    stroke="#4A88A9"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />
                ))}

                {/* Sensor Edge Nodes */}
                <circle cx="120" cy="100" r="12" fill="#C87941" fillOpacity="0.2" className="animate-ping" />
                <circle cx="120" cy="100" r="6" fill="#C87941" />
                <text x="100" y="70" fill="#F1EEE7" fontSize="10" fontFamily="monospace">
                  NODE #1 (ESP32)
                </text>

                <circle cx="340" cy="100" r="12" fill="#C87941" fillOpacity="0.2" className="animate-ping" />
                <circle cx="340" cy="100" r="6" fill="#C87941" />
                <text x="320" y="70" fill="#F1EEE7" fontSize="10" fontFamily="monospace">
                  NODE #2 (VIB/IR)
                </text>

                {/* Real-time Telemetry Data Pulses */}
                <path
                  d="M120 100 Q 230 30, 340 100 T 520 100"
                  stroke="#C87941"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  fill="none"
                />

                {/* Cloud Relay Gateway */}
                <rect x="480" y="75" width="80" height="50" rx="8" fill="#141414" stroke="#4A88A9" strokeWidth="1.5" />
                <text x="495" y="105" fill="#F1EEE7" fontSize="9" fontFamily="monospace">
                  CLOUD API
                </text>
              </svg>

              {/* Edge Metrics Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-[11px]">
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Latency Target</div>
                  <div className="text-[#C87941] font-bold">&lt; 500ms Edge Stream</div>
                </div>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Telemetry Protocol</div>
                  <div className="text-[#4A88A9] font-bold">MQTT / Pub-Sub</div>
                </div>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Dashboard View</div>
                  <div className="text-[#F1EEE7] font-bold">Leaflet GeoJSON</div>
                </div>
              </div>
            </div>
          )}

          {/* UDCF VISUALIZER */}
          {activeProject.id === 'udcf' && (
            <div className="relative w-full h-full flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#4A88A9] uppercase tracking-widest border-b border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#C87941]" /> CONSENT FIREWALL MEMBRANE
                </span>
                <span className="text-[#8A8A8A]">DYNAMIC PRIVACY POLICY INTERCEPT</span>
              </div>

              {/* Cryptographic Firewall Membrane Graph */}
              <svg className="w-full h-48 my-auto" viewBox="0 0 600 200" fill="none">
                {/* Outer Ingestion Boundary */}
                <rect x="50" y="30" width="500" height="140" rx="12" stroke="#4A88A9" strokeWidth="1.5" strokeDasharray="6 4" />

                {/* Firewall Intercept Gate */}
                <line x1="300" y1="30" x2="300" y2="170" stroke="#C87941" strokeWidth="3" />
                <circle cx="300" cy="100" r="10" fill="#C87941" />
                <text x="250" y="20" fill="#C87941" fontSize="10" fontFamily="monospace">
                  POLICY GATEWAY
                </text>

                {/* Inbound Request Streams */}
                <path d="M70 60 L290 95" stroke="#8A8A8A" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M70 100 L290 100" stroke="#8A8A8A" strokeWidth="1.5" />
                <path d="M70 140 L290 105" stroke="#8A8A8A" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Filtered Authorized Traffic (Green/Ivory) vs Blocked (Red/Copper) */}
                <path d="M310 95 L530 60" stroke="#4A88A9" strokeWidth="2" />
                <path d="M310 105 L380 150" stroke="#C87941" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="380" cy="150" r="4" fill="#C87941" />
                <text x="390" y="155" fill="#C87941" fontSize="9" fontFamily="monospace">
                  REJECTED
                </text>
                <text x="470" y="55" fill="#4A88A9" fontSize="9" fontFamily="monospace">
                  AUTHORIZED
                </text>
              </svg>

              {/* Policy Metrics Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-[11px]">
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Inspection Mode</div>
                  <div className="text-[#4A88A9] font-bold">Stateful Membrane</div>
                </div>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Enforcement</div>
                  <div className="text-[#C87941] font-bold">Zero-Trust Tokens</div>
                </div>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Compliance</div>
                  <div className="text-[#F1EEE7] font-bold">Consent Manifests</div>
                </div>
              </div>
            </div>
          )}

          {/* ICD MAPPING VISUALIZER */}
          {activeProject.id === 'icd-mapping' && (
            <div className="relative w-full h-full flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5C9EBF] uppercase tracking-widest border-b border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <GitMerge size={14} className="text-[#C87941]" /> CLINICAL TAXONOMIC ENGINE
                </span>
                <span className="text-[#8A8A8A]">UNSTRUCTURED TEXT → ICD-10</span>
              </div>

              {/* Hierarchical Taxonomic Tree */}
              <svg className="w-full h-48 my-auto" viewBox="0 0 600 200" fill="none">
                {/* Root Diagnostic Concept */}
                <rect x="30" y="80" width="120" height="40" rx="8" fill="#1A1A1A" stroke="#C87941" strokeWidth="1.5" />
                <text x="42" y="105" fill="#F1EEE7" fontSize="10" fontFamily="monospace">
                  CLINICAL TEXT
                </text>

                {/* Extraction Branching Vectors */}
                <path d="M150 100 C 220 100, 220 50, 280 50" stroke="#4A88A9" strokeWidth="1.5" />
                <path d="M150 100 L 280 100" stroke="#4A88A9" strokeWidth="1.5" />
                <path d="M150 100 C 220 100, 220 150, 280 150" stroke="#4A88A9" strokeWidth="1.5" />

                {/* Intermediate Extraction Nodes */}
                <circle cx="280" cy="50" r="8" fill="#4A88A9" />
                <circle cx="280" cy="100" r="8" fill="#C87941" />
                <circle cx="280" cy="150" r="8" fill="#4A88A9" />

                {/* Canonical Classification Nodes */}
                <path d="M288 50 L 450 30" stroke="#8A8A8A" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M288 100 L 450 100" stroke="#C87941" strokeWidth="1.5" />
                <path d="M288 150 L 450 170" stroke="#8A8A8A" strokeWidth="1" strokeDasharray="3 3" />

                <rect x="450" y="15" width="110" height="30" rx="6" fill="#141414" stroke="#8A8A8A" />
                <text x="465" y="35" fill="#8A8A8A" fontSize="9" fontFamily="monospace">
                  ICD-10 [E11.9]
                </text>

                <rect x="450" y="85" width="110" height="30" rx="6" fill="#141414" stroke="#C87941" strokeWidth="1.5" />
                <text x="465" y="105" fill="#C87941" fontSize="9" fontFamily="monospace">
                  ICD-10 [I10]
                </text>

                <rect x="450" y="155" width="110" height="30" rx="6" fill="#141414" stroke="#8A8A8A" />
                <text x="465" y="175" fill="#8A8A8A" fontSize="9" fontFamily="monospace">
                  ICD-10 [J45]
                </text>
              </svg>

              {/* Taxonomy Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-[11px]">
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Mapping Target</div>
                  <div className="text-[#5C9EBF] font-bold">WHO ICD-10/11</div>
                </div>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Entity Parsing</div>
                  <div className="text-[#C87941] font-bold">Semantic Vectors</div>
                </div>
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                  <div className="text-[#8A8A8A] text-[9px] uppercase">Confidence Score</div>
                  <div className="text-[#F1EEE7] font-bold">Deterministic Match</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Navigation Tip */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#8A8A8A]">
        <div className="flex items-center gap-2">
          <span className="text-[#C87941] font-bold">0{currentActive + 1} / 0{displayProjects.length}</span>
          <span>ACTIVE SYSTEM PORTAL</span>
        </div>
        <div className="text-right">
          CLICK ANY PORTAL TAB TO REFRAME THE ARCHITECTURAL ENVIRONMENT
        </div>
      </div>
    </div>
  );
}
