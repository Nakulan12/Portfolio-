'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'ENGINEERING', href: '#engineering' },
    { name: 'ABOUT', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
    { name: 'RESUME', href: PORTFOLIO_DATA.personalInfo.socials.resumeUrl, external: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-graphite-bg/95 border-b border-graphite-border py-3.5 shadow-md backdrop-blur-md'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-site mx-auto px-6 lg:px-12 flex items-center justify-between">
        
        {/* Brand Name */}
        <Link 
          href="/"
          className="group flex items-center space-x-2 font-mono text-sm tracking-wider uppercase font-bold text-text-main hover:text-copper transition-colors"
        >
          <span className="text-copper font-bold">//</span>
          <span>{PORTFOLIO_DATA.personalInfo.name}</span>
        </Link>

        {/* Center/Right Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          
          {/* Status Indicator Pill */}
          <div className="hidden lg:flex items-center space-x-2 bg-graphite-secondary px-3 py-1 rounded-full border border-graphite-border text-[11px] font-mono text-text-muted">
            <span className="w-2 h-2 rounded-full bg-copper animate-pulse"></span>
            <span>{PORTFOLIO_DATA.personalInfo.status}</span>
          </div>

          <nav className="flex items-center space-x-6 text-xs font-mono tracking-wider uppercase font-semibold text-text-muted">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="hover:text-copper transition-colors flex items-center space-x-1"
              >
                <span>{link.name}</span>
                {link.external && <ArrowUpRight className="w-3 h-3 text-copper" />}
              </a>
            ))}
          </nav>

          {/* Quick Resume CTA Button */}
          <a
            href={PORTFOLIO_DATA.personalInfo.socials.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded text-xs font-mono tracking-wide uppercase bg-copper text-text-main font-bold hover:bg-copper-hover transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>

        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 text-text-main hover:text-copper transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-graphite-bg border-b border-graphite-border px-6 py-8 flex flex-col justify-between z-40 animate-fadeIn">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-graphite-secondary px-3 py-1.5 rounded-full border border-graphite-border text-xs font-mono text-text-muted">
              <span className="w-2 h-2 rounded-full bg-copper"></span>
              <span>{PORTFOLIO_DATA.personalInfo.status}</span>
            </div>

            <nav className="flex flex-col space-y-4 text-sm font-mono tracking-wider uppercase text-text-main font-bold border-t border-graphite-border pt-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-graphite-border/40 hover:text-copper transition-colors"
                >
                  <span>{link.name}</span>
                  {link.external ? <ArrowUpRight className="w-4 h-4 text-copper" /> : <span className="text-xs text-text-faint">→</span>}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-graphite-border">
            <a
              href={PORTFOLIO_DATA.personalInfo.socials.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded bg-copper text-text-main font-mono text-xs uppercase tracking-wider font-bold"
            >
              <FileText className="w-4 h-4" />
              <span>VIEW / DOWNLOAD RESUME</span>
            </a>
            <p className="text-center font-mono text-[11px] text-text-faint">
              {PORTFOLIO_DATA.personalInfo.tagline}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
