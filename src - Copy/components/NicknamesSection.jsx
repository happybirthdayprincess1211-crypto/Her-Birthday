import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Crown, Smile, Star, ChevronDown, CheckCircle2 } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import confetti from 'canvas-confetti';

export default function NicknamesSection() {
  const [activeNickname, setActiveNickname] = useState('princess'); // Default to princess
  const { nicknames } = BIRTHDAY_DATA;

  const handleCardClick = (id) => {
    setActiveNickname(id);
    try {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F7B8CE', '#B5122B', '#E0A899'],
        scalar: 0.8,
      });
    } catch (e) {}
  };

  return (
    <section id="nicknames" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-blush border border-pink-romantic text-cherry text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Crown className="w-3.5 h-3.5 text-cherry" />
            <span>Pet Names & Special Meanings</span>
            <Sparkles className="w-3.5 h-3.5 text-rosegold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold text-cherry-950 tracking-tight"
          >
            All the Names I Call You
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 font-serif italic text-lg sm:text-xl text-cherry-800/80"
          >
            Every nickname has a piece of my heart behind it. Tap each card to reveal why:
          </motion.p>
        </div>

        {/* 3 Nickname Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {nicknames.map((item, index) => {
            const isSelected = activeNickname === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                onClick={() => handleCardClick(item.id)}
                className={`group relative cursor-pointer rounded-3xl p-6 sm:p-7 transition-all duration-500 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-b from-white via-pink-blush to-pink-soft/80 border-2 border-cherry shadow-glow-cherry ring-4 ring-pink-pop/20'
                    : 'bg-white/90 hover:bg-white border-2 border-pink-romantic/60 shadow-romantic hover:border-cherry hover:shadow-glow'
                }`}
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full font-serif border ${
                    isSelected ? 'bg-cherry text-white border-cherry' : 'bg-pink-soft text-cherry-800 border-pink-romantic'
                  }`}>
                    {item.badge}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shadow-sm ${
                      isSelected ? 'bg-cherry text-white' : 'bg-pink-100 text-cherry-400 group-hover:text-cherry'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Nickname Title & Big Emoji */}
                <div className="text-center my-4">
                  <div className="text-5xl sm:text-6xl mb-4 select-none transform group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-cherry-950">
                    {item.nickname}
                  </h3>
                  <p className="font-serif italic text-xs text-cherry-600 mt-1">
                    {isSelected ? "Meaning revealed below" : "Tap to open message"}
                  </p>
                </div>

                {/* Personal Message Card */}
                <div className="mt-6 pt-5 border-t border-pink-200/60">
                  <AnimatePresence mode="wait">
                    {isSelected ? (
                      <motion.div
                        key="active"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 rounded-2xl bg-white/95 border border-pink-200 shadow-sm">
                          <p className="font-serif text-base sm:text-lg text-cherry-900 leading-relaxed italic text-center">
                            "{item.message}"
                          </p>
                          {item.quote && (
                            <p className="text-[11px] text-cherry-600/80 text-center mt-2 font-sans">
                              — {item.quote}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="inactive"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-2 text-xs font-medium text-cherry-700 flex items-center justify-center gap-1 group-hover:text-cherry"
                      >
                        <span>Click to see my secret reason</span>
                        <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
