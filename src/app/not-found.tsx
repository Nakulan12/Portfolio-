import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-void text-ivory flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="space-y-8">
        <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-ivory-faint">
          signal lost
        </div>

        <div className="text-8xl font-bold tracking-tight text-ivory" style={{ lineHeight: 0.9 }}>
          404
        </div>

        <p className="font-mono text-[11px] text-ivory-faint max-w-xs mx-auto">
          The coordinates you entered do not correspond to any known location in this universe.
        </p>

        <Link
          href="/"
          className="inline-block font-mono text-[10px] tracking-[0.2em] uppercase text-copper hover:text-copper-light transition-colors"
        >
          ← Return to Origin
        </Link>
      </div>
    </div>
  );
}
