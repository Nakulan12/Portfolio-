import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-graphite-bg text-text-main flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md space-y-6">
        <span className="font-mono text-5xl font-black text-copper block">
          404
        </span>

        <h1 className="text-2xl font-bold tracking-tight text-text-main">
          This page doesn&apos;t exist.
        </h1>

        <p className="text-xs font-mono text-text-muted">
          The requested URL path was not found on nakulan.in.
        </p>

        <div>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded bg-copper text-text-main font-mono text-xs font-bold uppercase tracking-wider hover:bg-copper-hover transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO HOME</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
