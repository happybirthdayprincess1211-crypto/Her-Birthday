import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Cake, Wind, RotateCcw } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import confetti from 'canvas-confetti';

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const { cake } = BIRTHDAY_DATA;

  const blowOutCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWishMade(true);

    // Gorgeous celebratory burst
    try {
      // First burst
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#B5122B', '#F7B8CE', '#FFF0F5', '#E0A899', '#D4AF37'],
      });

      // Cascading heart/sparkle bursts
      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 120,
          origin: { y: 0.5 },
          colors: ['#F7B8CE', '#B5122B', '#FFD700'],
        });
      }, 300);
    } catch (e) {}
  };

  const relightCandles = () => {
    setCandlesLit(true);
    setWishMade(false);
  };

  return (
    <section id="cake" className="py-20 px-4 sm:px-6 relative bg-gradient-to-b from-transparent via-pink-soft/30 to-transparent">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-blush border border-pink-romantic text-cherry text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <Cake className="w-3.5 h-3.5 text-cherry" />
          <span>A Special Birthday Tradition</span>
          <Sparkles className="w-3.5 h-3.5 text-rosegold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-cherry-950 tracking-tight"
        >
          {cake.wishTitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 font-serif italic text-lg sm:text-xl text-cherry-800/80 max-w-lg"
        >
          {candlesLit
            ? cake.hint
            : "Your wish has been carried to the stars ✨"}
        </motion.p>

        {/* The Pink Birthday Cake Illustration */}
        <div className="mt-12 relative flex flex-col items-center select-none">
          {/* Candle Flames & Candles */}
          <div className="flex justify-center items-end gap-6 sm:gap-8 z-20 mb-[-6px]">
            {[1, 2, 3].map((candleIndex) => (
              <div key={candleIndex} className="flex flex-col items-center">
                {/* Flame */}
                <div className="h-8 flex items-center justify-center">
                  <AnimatePresence>
                    {candlesLit ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [1, 1.15, 0.95, 1], opacity: [0.9, 1, 0.85, 0.9] }}
                        exit={{ scale: 0, opacity: 0, y: -10 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-4 h-6 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white shadow-glow filter blur-[0.3px]"
                      />
                    ) : (
                      /* Smoke wisp */
                      <motion.div
                        initial={{ opacity: 0.8, y: 0, scale: 0.8 }}
                        animate={{ opacity: 0, y: -25, scale: 1.6 }}
                        transition={{ duration: 1.8, ease: "easeOut" }}
                        className="w-2 h-4 rounded-full bg-gray-400/60 blur-[1px]"
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Candle Wick */}
                <div className="w-[2px] h-2.5 bg-gray-800" />

                {/* Candle Stick */}
                <div
                  className="w-3.5 sm:w-4 h-12 rounded-t-sm shadow-sm border border-pink-300/40"
                  style={{
                    background:
                      candleIndex === 2
                        ? 'repeating-linear-gradient(45deg, #FFF0F5, #FFF0F5 6px, #B5122B 6px, #B5122B 12px)'
                        : 'repeating-linear-gradient(45deg, #F7B8CE, #F7B8CE 6px, #FFF9F5 6px, #FFF9F5 12px)',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Tier 1 (Top Tier of Cake) */}
          <div className="relative z-10 w-44 sm:w-56 h-20 rounded-t-2xl bg-gradient-to-b from-[#FFF0F5] to-[#F7B8CE] border-x-2 border-t-2 border-pink-300 shadow-sm flex flex-col justify-between overflow-hidden">
            {/* Cherry drip icing */}
            <div className="w-full flex justify-around">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-4 bg-[#B5122B] rounded-b-full shadow-sm"
                  style={{ height: `${(i % 3) * 3 + 8}px` }}
                />
              ))}
            </div>

            {/* Cake pearls & decorations */}
            <div className="flex justify-around items-center px-4 pb-2">
              <span className="text-xs">🍓</span>
              <span className="text-xs">🍒</span>
              <span className="text-xs">✨</span>
              <span className="text-xs">🍒</span>
              <span className="text-xs">🍓</span>
            </div>
          </div>

          {/* Tier 2 (Bottom Tier of Cake) */}
          <div className="relative w-64 sm:w-80 h-28 rounded-t-3xl bg-gradient-to-b from-[#F7B8CE] to-[#FFF0F5] border-2 border-pink-300 shadow-romantic-lg flex flex-col justify-between overflow-hidden">
            {/* Rosy drip icing */}
            <div className="w-full flex justify-around">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-5 bg-[#B5122B]/90 rounded-b-full shadow-sm"
                  style={{ height: `${((i + 1) % 4) * 3 + 10}px` }}
                />
              ))}
            </div>

            {/* Middle decorative icing belt */}
            <div className="w-full h-3 bg-pink-300/40 flex items-center justify-center">
              <span className="font-serif italic text-cherry-900 text-xs tracking-widest font-bold">
                AESHA • MY LOVE
              </span>
            </div>

            {/* Bottom frosting border */}
            <div className="w-full flex justify-around pb-1">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-4 h-3 bg-white rounded-full shadow-sm" />
              ))}
            </div>
          </div>

          {/* Golden / Rose-Gold Cake Platter */}
          <div className="w-72 sm:w-96 h-4 rounded-full bg-gradient-to-r from-rosegold-accent via-cream-light to-rosegold-accent shadow-md border border-rosegold-border mt-[-2px]" />
          <div className="w-48 sm:w-60 h-2 rounded-b-xl bg-rosegold-border shadow-sm" />
        </div>

        {/* Action Button & Wish Reveal */}
        <div className="mt-10 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {candlesLit ? (
              <motion.button
                key="blow-btn"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={blowOutCandles}
                className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 rounded-full bg-gradient-to-r from-cherry-800 via-cherry to-pink-pop hover:brightness-105 text-white font-semibold text-base sm:text-lg shadow-glow-cherry hover:shadow-glow transition-all duration-300 border-2 border-white/60 cursor-pointer"
              >
                <Wind className="w-5 h-5 text-pink-blush group-hover:translate-x-1 transition-transform" />
                <span>Blow Out the Candles</span>
                <Sparkles className="w-5 h-5 text-yellow-200 animate-sparkle" />
              </motion.button>
            ) : (
              <motion.div
                key="wish-message"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center max-w-lg"
              >
                <div className="p-6 sm:p-8 rounded-3xl bg-white/95 border border-pink-romantic shadow-romantic-lg text-center relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-romantic via-cherry to-rosegold" />
                  
                  <div className="w-12 h-12 rounded-full bg-pink-blush text-cherry flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 fill-cherry" />
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-cherry-950">
                    A Wish Made with Love
                  </h3>

                  <p className="mt-3 font-serif italic text-xl sm:text-2xl text-cherry leading-relaxed">
                    "{cake.afterWishMessage}"
                  </p>
                </div>

                {/* Relight button */}
                <button
                  onClick={relightCandles}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs text-cherry-700 hover:text-cherry font-sans transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Make another wish / Relight candles</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
