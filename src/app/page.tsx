'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import ExperienceCanvas (containing R3F Canvas) with ssr: false
const ExperienceCanvas = dynamic(
  () => import('@/components/experience/ExperienceCanvas'),
  { ssr: false }
);

// HTML overlay components
const CustomCursor = dynamic(() => import('@/components/experience/CustomCursor'), { ssr: false });
const WorldNavigation = dynamic(() => import('@/components/experience/WorldNavigation'), { ssr: false });
const ScrollIndicator = dynamic(() => import('@/components/experience/ScrollIndicator'), { ssr: false });
const IdentityWorld = dynamic(() => import('@/components/experience/IdentityWorld'), { ssr: false });
const CraftWorld = dynamic(() => import('@/components/experience/CraftWorld'), { ssr: false });
const WorksWorld = dynamic(() => import('@/components/experience/WorksWorld'), { ssr: false });
const ExperienceWorld = dynamic(() => import('@/components/experience/ExperienceWorld'), { ssr: false });
const TechUniverse = dynamic(() => import('@/components/experience/TechUniverse'), { ssr: false });
const PathWorld = dynamic(() => import('@/components/experience/PathWorld'), { ssr: false });
const SignalWorld = dynamic(() => import('@/components/experience/SignalWorld'), { ssr: false });

// Section boundaries (scroll progress 0-1 mapped to sections)
const SECTIONS = [
  { id: 'origin', start: 0, end: 0.12 },      // Intro + structure
  { id: 'identity', start: 0.12, end: 0.25 },  // About
  { id: 'craft', start: 0.25, end: 0.38 },     // What I Build
  { id: 'works', start: 0.38, end: 0.52 },     // Projects
  { id: 'experience', start: 0.52, end: 0.65 }, // Experience
  { id: 'tech', start: 0.65, end: 0.75 },      // Skills
  { id: 'path', start: 0.75, end: 0.88 },      // Journey + Achievements
  { id: 'signal', start: 0.88, end: 1.0 },     // Contact
];

function getSectionProgress(globalProgress: number, sectionStart: number, sectionEnd: number): number {
  if (globalProgress < sectionStart) return 0;
  if (globalProgress > sectionEnd) return 1;
  return (globalProgress - sectionStart) / (sectionEnd - sectionStart);
}

function getCurrentSection(globalProgress: number): number {
  for (let i = SECTIONS.length - 1; i >= 0; i--) {
    if (globalProgress >= SECTIONS[i].start) return i;
  }
  return 0;
}

export default function DigitalArtifact() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef(0);
  const targetScroll = useRef(0);
  const rafRef = useRef<number>(0);

  // Mount detection for SSG safety
  useEffect(() => {
    setMounted(true);
  }, []);

  // Detect mobile
  useEffect(() => {
    if (!mounted) return;
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [mounted]);

  // Intro animation
  useEffect(() => {
    if (!mounted) return;
    const timer = setTimeout(() => setIsLoaded(true), 400);
    return () => clearTimeout(timer);
  }, [mounted]);

  // Smooth scroll via wheel/touch
  useEffect(() => {
    if (!mounted) return;
    const SCROLL_SPEED = 0.0004;
    const TOUCH_SPEED = 0.0016;
    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetScroll.current = Math.max(0, Math.min(1, targetScroll.current + e.deltaY * SCROLL_SPEED));
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const deltaY = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      targetScroll.current = Math.max(0, Math.min(1, targetScroll.current + deltaY * TOUCH_SPEED));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        targetScroll.current = Math.min(1, targetScroll.current + 0.02);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        targetScroll.current = Math.max(0, targetScroll.current - 0.02);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    const animate = () => {
      scrollRef.current += (targetScroll.current - scrollRef.current) * 0.08;
      if (Math.abs(targetScroll.current - scrollRef.current) < 0.0001) {
        scrollRef.current = targetScroll.current;
      }
      setScrollProgress(scrollRef.current);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(rafRef.current);
    };
  }, [mounted]);

  // Mouse tracking (disabled on touch devices)
  useEffect(() => {
    if (!mounted) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mounted]);

  const handleNavigate = useCallback((sectionIndex: number) => {
    if (sectionIndex >= 0 && sectionIndex < SECTIONS.length) {
      targetScroll.current = SECTIONS[sectionIndex].start + 0.01;
    }
  }, []);

  const currentSection = getCurrentSection(scrollProgress);

  const identityProgress = getSectionProgress(scrollProgress, SECTIONS[1].start, SECTIONS[1].end);
  const craftProgress = getSectionProgress(scrollProgress, SECTIONS[2].start, SECTIONS[2].end);
  const worksProgress = getSectionProgress(scrollProgress, SECTIONS[3].start, SECTIONS[3].end);
  const experienceProgress = getSectionProgress(scrollProgress, SECTIONS[4].start, SECTIONS[4].end);
  const techProgress = getSectionProgress(scrollProgress, SECTIONS[5].start, SECTIONS[5].end);
  const pathProgress = getSectionProgress(scrollProgress, SECTIONS[6].start, SECTIONS[6].end);

  const isIdentityVisible = scrollProgress >= SECTIONS[1].start && scrollProgress <= SECTIONS[1].end + 0.02;
  const isCraftVisible = scrollProgress >= SECTIONS[2].start && scrollProgress <= SECTIONS[2].end + 0.02;
  const isWorksVisible = scrollProgress >= SECTIONS[3].start && scrollProgress <= SECTIONS[3].end + 0.02;
  const isExperienceVisible = scrollProgress >= SECTIONS[4].start && scrollProgress <= SECTIONS[4].end + 0.02;
  const isTechVisible = scrollProgress >= SECTIONS[5].start && scrollProgress <= SECTIONS[5].end + 0.02;
  const isPathVisible = scrollProgress >= SECTIONS[6].start && scrollProgress <= SECTIONS[6].end + 0.02;
  const isSignalVisible = scrollProgress >= SECTIONS[7].start;

  if (!mounted) {
    return (
      <div className="fixed inset-0 w-screen h-screen bg-void flex items-center justify-center">
        <div className="font-mono text-[10px] tracking-[0.3em] text-[#F1EEE7]/60 uppercase">
          entering universe...
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-void">
      {/* Custom Spring Interactive Cursor */}
      <CustomCursor />

      {/* Loading screen */}
      <div
        className={`fixed inset-0 z-50 bg-void flex items-center justify-center transition-opacity duration-700 ${
          isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="text-center">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#F1EEE7]/60 uppercase">
            entering
          </div>
        </div>
      </div>

      {/* Full-screen R3F Canvas with isMobile support */}
      <ExperienceCanvas scrollProgress={scrollProgress} mousePosition={mousePosition} isMobile={isMobile} />

      {/* Semantic Accessible Identity for Search Crawlers and Screen Readers */}
      <header className="sr-only">
        <h1>Nakulan R. — Software Engineer | Backend, Cloud &amp; AI</h1>
        <p>
          Official portfolio of Nakulan R. (Nakulan), a Software Engineering student building backend systems, cloud applications, and AI-powered software based in Coimbatore, India.
        </p>
      </header>

      {/* HTML Content Overlays — these appear at specific scroll positions */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Origin intro overlay — subtle label */}
        {scrollProgress < 0.15 && (
          <div
            className="absolute bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 text-center"
            style={{ opacity: Math.max(0, 1 - scrollProgress * 10) }}
          >
            <div className="font-mono text-[10px] tracking-[0.3em] text-[#F1EEE7]/60 uppercase animate-pulse">
              scroll to explore
            </div>
          </div>
        )}

        <IdentityWorld visible={isIdentityVisible} progress={identityProgress} />
        <CraftWorld visible={isCraftVisible} progress={craftProgress} />
        <WorksWorld visible={isWorksVisible} progress={worksProgress} />
        <ExperienceWorld visible={isExperienceVisible} progress={experienceProgress} />
        <TechUniverse visible={isTechVisible} progress={techProgress} />
        <PathWorld visible={isPathVisible} progress={pathProgress} />
        <SignalWorld visible={isSignalVisible} />
      </div>

      {/* Navigation overlay */}
      <WorldNavigation currentSection={currentSection} onNavigate={handleNavigate} />
      <ScrollIndicator progress={scrollProgress} />
    </div>
  );
}
