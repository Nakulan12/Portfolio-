'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useSpring(0, { damping: 28, stiffness: 350 });
  const cursorY = useSpring(0, { damping: 28, stiffness: 350 });

  useEffect(() => {
    // Touch detection
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Check if hovering interactive elements
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest('a, button, [data-cursor-text]');
      if (interactiveEl) {
        setIsHovered(true);
        const customText = interactiveEl.getAttribute('data-cursor-text');
        setCursorText(customText || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  if (isTouchDevice) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C87941]/80 backdrop-blur-[2px] transition-colors duration-200"
      style={{
        x: cursorX,
        y: cursorY,
        width: isHovered ? (cursorText ? 80 : 40) : 16,
        height: isHovered ? (cursorText ? 80 : 40) : 16,
        backgroundColor: isHovered ? 'rgba(200, 121, 65, 0.15)' : 'rgba(200, 121, 65, 0.4)',
      }}
    >
      {isHovered && cursorText && (
        <span className="font-mono text-[9px] font-bold text-[#F1EEE7] uppercase tracking-widest text-center px-1">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
