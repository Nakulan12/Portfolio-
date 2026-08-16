'use client';

import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useState } from 'react';
import { Github, Linkedin, Mail, Download, Send, CheckCircle2, AlertCircle, MapPin, Radio } from 'lucide-react';

interface SignalWorldProps {
  visible: boolean;
}

export default function SignalWorld({ visible }: SignalWorldProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', honeypot: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  if (!visible) return null;

  const { personalInfo } = PORTFOLIO_DATA;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return; // bot catch
    
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', honeypot: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6 md:p-12 overflow-y-auto font-sans">
      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pointer-events-auto flex items-center justify-between border-b border-white/10 pb-3 md:pb-4 pt-1 md:pt-0"
      >
        <div className="flex items-center gap-2 md:gap-3">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#C87941] animate-ping" />
          <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-[#C87941] uppercase">
            CHAPTER 07 — SIGNAL &amp; CONTACT
          </span>
        </div>

        <div className="font-mono text-[10px] md:text-xs text-[#4A88A9] flex items-center gap-1.5 md:gap-2">
          <Radio size={12} className="animate-pulse" />
          <span>STATUS: {personalInfo.status.toUpperCase()}</span>
        </div>
      </motion.div>

      {/* Main Chamber Grid */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto w-full max-w-6xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-center py-4 md:py-6 overflow-y-auto max-h-[82vh] lg:max-h-none"
      >
        {/* Left Column: Massive Editorial Typography & Identity Badges */}
        <div className="lg:col-span-5 space-y-4 md:space-y-6">
          <div>
            <div className="font-mono text-[10px] md:text-xs text-[#C87941] tracking-widest uppercase mb-1.5 md:mb-2">
              INITIATE COLLABORATION
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-[#F1EEE7] uppercase leading-[0.95]">
              LET&apos;S BUILD SOMETHING USEFUL.
            </h2>
          </div>

          <p className="text-xs sm:text-sm md:text-base text-[#E0DDD5] leading-relaxed opacity-95">
            Interested in backend systems, distributed architecture, cloud infrastructure, or AI engineering collaboration? Transmit a message directly to my inbox.
          </p>

          <div className="space-y-1.5 font-mono text-[10px] md:text-xs text-[#8A8A8A] border-y border-white/10 py-3 md:py-4">
            <div className="flex items-center gap-2 text-[#F1EEE7]">
              <MapPin size={13} className="text-[#C87941]" />
              <span>LOCATION: {personalInfo.location}</span>
            </div>
            <div className="text-[#4A88A9]">
              AVAILABILITY: OPEN FOR SOFTWARE ENGINEERING ROLES
            </div>
          </div>

          {/* Social Links with >= 44px touch targets */}
          <div className="flex flex-wrap gap-2.5 md:gap-4 pt-1 md:pt-2">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              data-cursor-text="OPEN"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#F1EEE7] bg-[#0F0F0F] border border-white/10 hover:border-[#C87941] px-4 py-2.5 min-h-[44px] rounded-xl transition-colors shadow-lg"
            >
              <Github size={16} />
              <span>GITHUB</span>
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor-text="OPEN"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#F1EEE7] bg-[#0F0F0F] border border-white/10 hover:border-[#4A88A9] px-4 py-2.5 min-h-[44px] rounded-xl transition-colors shadow-lg"
            >
              <Linkedin size={16} />
              <span>LINKEDIN</span>
            </a>
            <a
              href={personalInfo.socials.resumeUrl || '/Nakulan_R_Resume.pdf'}
              target="_blank"
              rel="noreferrer"
              data-cursor-text="OPEN"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#0A0A0A] bg-[#C87941] font-bold px-4 py-2.5 min-h-[44px] rounded-xl hover:bg-[#F1EEE7] transition-colors shadow-lg"
            >
              <Download size={16} />
              <span>RESUME PDF</span>
            </a>
          </div>
        </div>

        {/* Right Column: High-Contrast Functional Contact Form */}
        <div className="lg:col-span-7 bg-[#0F0F0F]/95 border border-white/10 p-5 sm:p-8 md:p-10 rounded-2xl backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-6">
            <input 
              type="text" 
              name="honeypot" 
              value={formData.honeypot} 
              onChange={(e) => setFormData({...formData, honeypot: e.target.value})} 
              className="hidden" 
              tabIndex={-1} 
              autoComplete="off" 
            />
            
            <div className="space-y-1">
              <label className="font-mono text-[10px] md:text-xs text-[#C87941] uppercase tracking-wider">
                01. FULL NAME
              </label>
              <input 
                type="text" 
                required
                placeholder="e.g. Linus Torvalds"
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 min-h-[46px] text-[#F1EEE7] focus:outline-none focus:border-[#C87941] transition-colors placeholder:text-[#8A8A8A]/50 font-mono text-sm"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div className="space-y-1">
              <label className="font-mono text-[10px] md:text-xs text-[#4A88A9] uppercase tracking-wider">
                02. EMAIL ADDRESS
              </label>
              <input 
                type="email" 
                required
                placeholder="e.g. name@domain.com"
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 min-h-[46px] text-[#F1EEE7] focus:outline-none focus:border-[#4A88A9] transition-colors placeholder:text-[#8A8A8A]/50 font-mono text-sm"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            
            <div className="space-y-1">
              <label className="font-mono text-[10px] md:text-xs text-[#F1EEE7] uppercase tracking-wider">
                03. TRANSMISSION MESSAGE
              </label>
              <textarea 
                required
                placeholder="Briefly describe the project, role, or architecture discussion..."
                rows={3}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 min-h-[80px] text-[#F1EEE7] focus:outline-none focus:border-[#C87941] transition-colors placeholder:text-[#8A8A8A]/50 font-mono text-sm resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              data-cursor-text="ENTER"
              className="w-full bg-[#C87941] text-[#0A0A0A] font-mono font-bold text-xs sm:text-sm uppercase py-3.5 px-6 min-h-[48px] rounded-xl tracking-wider md:tracking-widest hover:bg-[#F1EEE7] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 md:gap-3 shadow-xl active:scale-[0.99]"
            >
              {status === 'loading' ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                  <span>TRANSMITTING VIA RESEND API...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <CheckCircle2 size={16} />
                  <span>TRANSMISSION RECEIVED SUCCESSFULLY</span>
                </>
              ) : status === 'error' ? (
                <>
                  <AlertCircle size={16} />
                  <span>TRANSMISSION FAILED — RETRY</span>
                </>
              ) : (
                <>
                  <Send size={16} />
                  <span>INITIATE DISPATCH</span>
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>

      {/* Footer Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-3 md:pt-4 font-mono text-[10px] md:text-[11px] text-[#8A8A8A] gap-1">
        <div>
          © {new Date().getFullYear()} NAKULAN R. • ALL SYSTEMS OPERATIONAL
        </div>
        <div className="text-right">
          AUTHENTICATED END-TO-END DISPATCH VIA RESEND API
        </div>
      </div>
    </div>
  );
}
