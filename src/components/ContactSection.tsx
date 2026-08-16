'use client';

import React, { useState } from 'react';
import { Mail, Linkedin, Github, FileText, Send, Check, AlertCircle, Loader2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export const ContactSection: React.FC = () => {
  const { socials } = PORTFOLIO_DATA.personalInfo;
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side basic validation
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          honeypot: honeypot.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMessage(
          data.error || "Something went wrong. Please try again or email me directly at nakulanr307@gmail.com."
        );
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again or email me directly at nakulanr307@gmail.com.');
    }
  };

  return (
    <section id="contact" className="py-24 border-b border-graphite-border bg-graphite-surface">
      <div className="max-w-site mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs tracking-widest uppercase text-copper font-semibold block">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-main tracking-tight leading-tight">
              LET&apos;S BUILD SOMETHING USEFUL.
            </h2>

            <p className="text-sm text-text-muted leading-relaxed max-w-lg">
              I&apos;m always interested in learning, building, collaborating and connecting with engineers, recruiters, and technical professionals working on interesting software problems.
            </p>

            <div className="pt-2 font-mono text-xs text-text-main font-bold space-y-1">
              <span className="text-text-faint block">DIRECT EMAIL:</span>
              <a 
                href={socials.email} 
                className="text-copper text-sm hover:underline"
              >
                {socials.emailAddress}
              </a>
            </div>

            {/* Quick Action Links */}
            <div className="pt-4 flex flex-wrap gap-3 font-mono text-xs">
              <a
                href={socials.email}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded bg-copper text-text-main font-bold hover:bg-copper-hover transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>EMAIL ME</span>
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded bg-graphite-bg border border-graphite-border text-text-main font-semibold hover:border-copper transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LINKEDIN ↗</span>
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded bg-graphite-bg border border-graphite-border text-text-main font-semibold hover:border-copper transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB ↗</span>
              </a>

              <a
                href={socials.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded bg-graphite-bg border border-graphite-border text-text-main font-semibold hover:border-copper transition-colors"
              >
                <FileText className="w-4 h-4 text-copper" />
                <span>RESUME</span>
              </a>
            </div>
          </div>

          {/* Right Column: Functional Resend Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-6 bg-graphite-bg border border-graphite-border rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-graphite-border pb-3">
                <h3 className="font-mono text-xs font-bold text-text-main uppercase tracking-wider">
                  SEND A MESSAGE
                </h3>
                <span className="font-mono text-[10px] text-text-faint">SERVERLESS EMAIL PIPELINE</span>
              </div>

              {/* Success Notification Banner */}
              {status === 'success' ? (
                <div className="p-6 bg-copper/10 border border-copper/30 rounded-lg space-y-3 font-mono">
                  <div className="flex items-center space-x-2 text-copper font-bold text-sm uppercase">
                    <Check className="w-5 h-5" />
                    <span>MESSAGE SENT</span>
                  </div>
                  <p className="text-xs text-text-main leading-relaxed">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-2 inline-flex items-center space-x-1 text-xs text-copper hover:underline font-bold uppercase tracking-wider"
                  >
                    <span>SEND ANOTHER MESSAGE →</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                  
                  {/* Honeypot Spam Filter (Hidden) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="confirm_email_address">Do not fill this out if human</label>
                    <input
                      id="confirm_email_address"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="block text-text-muted mb-1 font-semibold">YOUR NAME *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={status === 'sending'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nakulan R."
                      className="w-full px-3.5 py-2.5 rounded bg-graphite-surface border border-graphite-border text-text-main focus:outline-none focus:border-copper font-sans disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-text-muted mb-1 font-semibold">YOUR EMAIL *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      disabled={status === 'sending'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded bg-graphite-surface border border-graphite-border text-text-main focus:outline-none focus:border-copper font-sans disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-text-muted mb-1 font-semibold">MESSAGE *</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      disabled={status === 'sending'}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hi Nakulan, I would like to connect regarding software engineering opportunities..."
                      className="w-full px-3.5 py-2.5 rounded bg-graphite-surface border border-graphite-border text-text-main focus:outline-none focus:border-copper font-sans disabled:opacity-50"
                    />
                  </div>

                  {/* Error Banner */}
                  {status === 'error' && (
                    <div className="p-3 bg-red-950/40 border border-red-800/40 rounded text-red-200 text-xs flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold uppercase block text-red-300">UNABLE TO SEND</span>
                        <span>{errorMessage || "Something went wrong. Please try again or email me directly at nakulanr307@gmail.com."}</span>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full flex items-center justify-center space-x-2 py-3 rounded bg-copper text-text-main font-bold uppercase tracking-wider hover:bg-copper-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>SEND MESSAGE</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
