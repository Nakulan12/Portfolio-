'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Terminal, Database, Cloud, Cpu, Server, Layers, Code, ShieldCheck } from 'lucide-react';

interface TechUniverseProps {
  visible: boolean;
  progress: number;
}

interface ConstellationNode {
  id: string;
  name: string;
  category: string;
  domain: 'SYSTEMS' | 'BACKEND' | 'DATABASES' | 'CLOUD' | 'DEVOPS' | 'AI';
  summary: string;
  x: number; // percentage
  y: number; // percentage
  connections: string[];
}

const NODES: ConstellationNode[] = [
  {
    id: 'cpp',
    name: 'C++ / DSA',
    category: 'Core Systems',
    domain: 'SYSTEMS',
    summary: 'High-performance memory management, pointers, and optimized algorithmic problem solving.',
    x: 18,
    y: 22,
    connections: ['backend', 'systems'],
  },
  {
    id: 'backend',
    name: 'Backend Engineering',
    category: 'Architecture',
    domain: 'BACKEND',
    summary: 'RESTful API architecture, microservices, concurrency, and high-throughput data processing.',
    x: 42,
    y: 42,
    connections: ['csharp', 'sql', 'python', 'containers', 'systems'],
  },
  {
    id: 'csharp',
    name: 'C# / ASP.NET Core',
    category: 'Enterprise',
    domain: 'BACKEND',
    summary: 'Enterprise WEB APIs, Entity Framework, dependency injection, and scalable MVC architectures.',
    x: 78,
    y: 24,
    connections: ['backend', 'sql'],
  },
  {
    id: 'sql',
    name: 'SQL / Databases',
    category: 'Data Layer',
    domain: 'DATABASES',
    summary: 'Relational query optimization, indexing strategies, PostgreSQL, and schema design.',
    x: 82,
    y: 62,
    connections: ['backend', 'csharp'],
  },
  {
    id: 'python',
    name: 'Python / AI Engineering',
    category: 'Intelligence',
    domain: 'AI',
    summary: 'Machine learning pipelines, data modeling, automated analysis, and API orchestration.',
    x: 22,
    y: 78,
    connections: ['backend', 'systems'],
  },
  {
    id: 'cloud',
    name: 'Cloud (Azure • AWS)',
    category: 'Infrastructure',
    domain: 'CLOUD',
    summary: 'Cloud resource provisioning, serverless deployment, IAM security, and resilient hosting.',
    x: 54,
    y: 76,
    connections: ['containers', 'systems'],
  },
  {
    id: 'containers',
    name: 'Containers',
    category: 'DevOps',
    domain: 'DEVOPS',
    summary: 'Docker containerization, environment isolation, image optimization, and orchestration.',
    x: 70,
    y: 84,
    connections: ['cloud', 'backend'],
  },
  {
    id: 'systems',
    name: 'System Design',
    category: 'Core Systems',
    domain: 'SYSTEMS',
    summary: 'Distributed architecture, scalability patterns, caching strategies, and fault tolerance.',
    x: 50,
    y: 18,
    connections: ['cpp', 'backend', 'cloud'],
  },
];

const DOMAINS = ['ALL', 'SYSTEMS', 'BACKEND', 'DATABASES', 'CLOUD', 'DEVOPS', 'AI'] as const;

export default function TechUniverse({ visible, progress }: TechUniverseProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>('ALL');
  const [hoveredNode, setHoveredNode] = useState<ConstellationNode | null>(null);

  if (!visible) return null;

  const filteredNodes =
    selectedDomain === 'ALL'
      ? NODES
      : NODES.filter((n) => n.domain === selectedDomain || n.connections.some((c) => NODES.find(node => node.id === c)?.domain === selectedDomain));

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 p-6 md:p-12 overflow-hidden flex flex-col justify-between font-sans">
      {/* Header Bar with Domain Clusters */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-4 gap-4"
      >
        <div>
          <div className="font-mono text-xs tracking-[0.3em] text-[#C87941] uppercase mb-1">
            CHAPTER 05 — TECHNICAL ECOSYSTEM &amp; CONSTELLATION
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-[#F1EEE7] tracking-tight uppercase leading-none">
            ENGINEERING UNIVERSE
          </h2>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              data-cursor-text="INSPECT"
              className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-300 uppercase ${
                selectedDomain === domain
                  ? 'bg-[#C87941] text-[#0A0A0A] font-bold border-[#F1EEE7]'
                  : 'bg-[#0F0F0F]/80 text-[#8A8A8A] border-white/10 hover:border-white/30'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Interactive 3D Spatial Constellation Canvas */}
      <div className="relative w-full flex-1 my-4 pointer-events-auto">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {NODES.flatMap((node) =>
            node.connections.map((targetId) => {
              const target = NODES.find((n) => n.id === targetId);
              if (!target) return null;

              const isConnectedToHover =
                hoveredNode && (hoveredNode.id === node.id || hoveredNode.id === target.id);
              const isDomainMatch =
                selectedDomain === 'ALL' || node.domain === selectedDomain || target.domain === selectedDomain;

              return (
                <line
                  key={`${node.id}-${target.id}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${target.x}%`}
                  y2={`${target.y}%`}
                  stroke={isConnectedToHover ? '#C87941' : isDomainMatch ? '#4A88A9' : '#8A8A8A'}
                  strokeWidth={isConnectedToHover ? 2.5 : isDomainMatch ? 1.2 : 0.6}
                  strokeOpacity={isConnectedToHover ? 1 : isDomainMatch ? 0.6 : 0.15}
                  strokeDasharray={isConnectedToHover ? 'none' : '4 4'}
                  className="transition-all duration-300"
                />
              );
            })
          )}
        </svg>

        {/* Center Anchor Core Node */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center">
          <div className="w-14 h-14 rounded-full border border-[#C87941]/50 bg-[#C87941]/10 flex items-center justify-center shadow-[0_0_30px_rgba(200,121,65,0.3)]">
            <div className="w-5 h-5 rounded-full bg-[#C87941] animate-ping" />
          </div>
          <span className="font-mono text-xs font-extrabold text-[#C87941] tracking-widest uppercase mt-2 bg-[#0A0A0A] px-3 py-0.5 rounded-full border border-[#C87941]/30">
            ENGINEERING CORE
          </span>
        </div>

        {/* Spatial Constellation Nodes */}
        {NODES.map((node) => {
          const isHovered = hoveredNode?.id === node.id;
          const isConnected =
            hoveredNode &&
            (hoveredNode.id === node.id || hoveredNode.connections.includes(node.id));
          const isDomainMatch = selectedDomain === 'ALL' || node.domain === selectedDomain;

          return (
            <motion.div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onMouseEnter={() => setHoveredNode(node)}
              onMouseLeave={() => setHoveredNode(null)}
              data-cursor-text="INSPECT"
              animate={{
                scale: isHovered ? 1.25 : isConnected ? 1.1 : isDomainMatch ? 1 : 0.85,
                opacity: hoveredNode ? (isConnected ? 1 : 0.25) : isDomainMatch ? 1 : 0.35,
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <div
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border backdrop-blur-xl transition-all duration-300 shadow-2xl ${
                  isHovered
                    ? 'bg-[#C87941] border-[#F1EEE7] text-[#0A0A0A] shadow-[0_0_30px_rgba(200,121,65,0.4)]'
                    : isDomainMatch
                    ? 'bg-[#0F0F0F]/95 border-[#4A88A9]/40 text-[#F1EEE7] hover:border-[#C87941]'
                    : 'bg-[#0F0F0F]/70 border-white/10 text-[#8A8A8A]'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full ${
                    isHovered ? 'bg-[#0A0A0A]' : isDomainMatch ? 'bg-[#C87941]' : 'bg-[#8A8A8A]'
                  }`}
                />
                <span className="font-mono text-xs md:text-sm font-bold tracking-tight">
                  {node.name}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Contextual Detail Panel on Hover */}
      <div className="min-h-[96px] pointer-events-auto">
        <AnimatePresence mode="wait">
          {hoveredNode ? (
            <motion.div
              key={hoveredNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="bg-[#0F0F0F]/95 border border-[#C87941]/50 p-5 rounded-2xl backdrop-blur-xl shadow-2xl max-w-3xl"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-extrabold text-[#F1EEE7] text-lg">{hoveredNode.name}</h4>
                  <span className="font-mono text-[10px] text-[#4A88A9] font-bold bg-[#4A88A9]/10 px-2.5 py-0.5 rounded border border-[#4A88A9]/30 uppercase">
                    DOMAIN: {hoveredNode.domain}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#C87941] font-bold bg-[#C87941]/10 px-3 py-0.5 rounded-full border border-[#C87941]/30 uppercase">
                  {hoveredNode.category}
                </span>
              </div>
              <p className="text-xs md:text-sm text-[#E0DDD5] leading-relaxed opacity-95">
                {hoveredNode.summary}
              </p>
            </motion.div>
          ) : (
            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#8A8A8A]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C87941] animate-ping" />
                <span>HOVER ANY NODE TO INSPECT ARCHITECTURE PIPELINES &amp; DATAFLOW</span>
              </div>
              <div>FILTER BY CLUSTERS USING DOMAIN BUTTONS ABOVE</div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
