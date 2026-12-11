import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function FloatingElements({ count = 18, variant = "mixed" }) {
  // Generate random stable properties for romantic floating petals & hearts
  const items = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage vw
      size: Math.random() * 16 + 12, // size in px
      delay: Math.random() * 6,
      duration: Math.random() * 10 + 12, // 12-22s drift
      sway: Math.random() * 60 - 30, // lateral sway
      rotation: Math.random() * 360,
      type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'sparkle',
      opacity: Math.random() * 0.4 + 0.25,
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{
            y: '105vh',
            x: `${item.x}vw`,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: '-10vh',
            x: `${item.x + (item.sway / 10)}vw`,
            opacity: [0, item.opacity, item.opacity, 0],
            rotate: item.rotation + 180,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: 'absolute',
            width: item.size,
            height: item.size,
          }}
        >
          {item.type === 'heart' && (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B5122B"
              className="w-full h-full fill-cherry/30 filter drop-shadow-sm"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          )}

          {item.type === 'petal' && (
            <svg
              viewBox="0 0 30 30"
              className="w-full h-full fill-pink-romantic/60 text-cherry-300 filter drop-shadow-sm"
            >
              <path d="M15,2 C18,8 26,10 26,18 C26,24 20,28 15,28 C10,28 4,24 4,18 C4,10 12,8 15,2 Z" />
            </svg>
          )}

          {item.type === 'sparkle' && (
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full text-rosegold fill-rosegold/70 filter drop-shadow-sm"
            >
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
