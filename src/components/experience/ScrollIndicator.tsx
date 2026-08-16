'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ScrollIndicatorProps {
  progress: number;
}

export default function ScrollIndicator({ progress }: ScrollIndicatorProps) {
  // Fade out when approaching the end
  const opacity = progress > 0.95 ? 0 : 1;

  return (
    <motion.div 
      className="fixed left-0 top-0 bottom-0 z-50 pointer-events-none flex items-center justify-center w-2 md:w-6"
      animate={{ opacity }}
      transition={{ duration: 0.3 }}
    >
      <div className="h-full w-[1px] md:w-[2px] bg-white/5 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 right-0 bg-[#C87941] transform origin-top"
          style={{ 
            height: '100%',
            scaleY: progress 
          }}
        />
      </div>
    </motion.div>
  );
}
