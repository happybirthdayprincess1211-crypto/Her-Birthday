import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function OpeningScreen({ isOpen, onOpen }) {
  const handleOpenClick = () => {
    // Romantic heart & sparkle confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#B5122B', '#F7B8CE', '#FFF0F5', '#E0A899', '#7A1025'],
        shapes: ['circle'],
        scalar: 1.2,
      });

      // Secondary delayed burst
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 80,
          origin: { x: 0.1, y: 0.7 },
          colors: ['#B5122B', '#F7B8CE'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 80,
          origin: { x: 0.9, y: 0.7 },
          colors: ['#B5122B', '#E0A899'],
        });
      }, 250);
    } catch (e) {
      console.log('Confetti effect triggered');
    }

    onOpen();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(10px)',
        transition: { duration: 1.1, ease: [0.4, 0, 0.2, 1] }
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 overflow-hidden bg-gradient-to-b from-[#7A1025] via-[#980e23] to-[#B5122B] text-cream"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-romantic/20 via-transparent to-transparent pointer-events-none" />

      {/* Floating sparkles and particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/40"
            style={{
              top: `${Math.random() * 95}%`,
              left: `${Math.random() * 95}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
            }}
            animate={{
              scale: [0.6, 1.4, 0.6],
              opacity: [0.3, 0.9, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Top ornamental tag */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="pt-6 sm:pt-10 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-pink-romantic/30 text-pink-blush text-xs sm:text-sm font-serif tracking-widest uppercase"
      >
        <Sparkles className="w-3.5 h-3.5 text-rosegold animate-sparkle" />
        <span>For Your Eyes Only</span>
        <Sparkles className="w-3.5 h-3.5 text-rosegold animate-sparkle" />
      </motion.div>

      {/* Center Hero Card */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg my-auto px-4">
        {/* Pulsing Crown / Heart Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          className="relative mb-6"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#980e23] to-[#B5122B] p-[2px] shadow-glow-cherry">
            <div className="w-full h-full rounded-full bg-[#7A1025]/90 backdrop-blur-sm flex items-center justify-center border border-pink-romantic/40">
              <Heart className="w-12 h-12 text-pink-romantic fill-cherry-500 animate-pulse-soft" />
            </div>
          </div>
          <span className="absolute -top-2 -right-1 text-2xl select-none animate-bounce">
            👑
          </span>
        </motion.div>

        {/* Main Text */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-cream drop-shadow-md leading-tight"
        >
          Happy Birthday, <br />
          <span className="font-serif italic font-normal text-pink-romantic drop-shadow-lg">
            My Princess ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-4 font-serif text-lg sm:text-2xl text-pink-blush/90 italic tracking-wide"
        >
          Today is all about you, Aesha.
        </motion.p>

        {/* Surprise Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleOpenClick}
            className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-4.5 rounded-full bg-gradient-to-r from-cream via-cream-light to-pink-blush text-cherry-900 font-sans font-semibold text-base sm:text-lg shadow-romantic-lg hover:shadow-glow transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-romantic/50 cursor-pointer overflow-hidden border border-pink-romantic/40"
          >
            {/* Shimmer sweep */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

            <Gift className="w-5 h-5 text-cherry group-hover:rotate-12 transition-transform duration-300" />
            <span className="tracking-wide">Open Your Surprise</span>
            <Heart className="w-4 h-4 text-cherry fill-cherry group-hover:scale-125 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>

      {/* Footer attribution */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="pb-4 sm:pb-8 text-center"
      >
        <p className="font-serif italic text-xs sm:text-sm text-pink-romantic/80 flex items-center justify-center gap-1.5">
          <span>Made with all my love, just for you.</span>
        </p>
      </motion.div>
    </motion.div>
  );
}
