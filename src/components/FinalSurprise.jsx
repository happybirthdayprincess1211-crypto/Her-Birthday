import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Crown, ArrowUp } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import MediaImage from './MediaPlaceholder';

export default function FinalSurprise() {
  const { finalSurprise } = BIRTHDAY_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen py-24 px-4 sm:px-6 flex flex-col items-center justify-center bg-gradient-to-b from-[#7A1025] via-[#5c0d1c] to-[#38040d] text-cream overflow-hidden">
      {/* Background radial glows & sparkle atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cherry-500/15 via-transparent to-transparent pointer-events-none" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-pink-romantic/30"
            style={{
              top: `${Math.random() * 95}%`,
              left: `${Math.random() * 95}%`,
              width: `${Math.random() * 8 + 3}px`,
              height: `${Math.random() * 8 + 3}px`,
            }}
            animate={{
              scale: [0.8, 1.4, 0.8],
              opacity: [0.2, 0.7, 0.2],
              y: [0, -15, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Top Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-pink-romantic/30 text-pink-blush text-xs sm:text-sm font-serif tracking-widest uppercase mb-6"
        >
          <Crown className="w-4 h-4 text-rosegold" />
          <span>Forever & Always</span>
          <Sparkles className="w-4 h-4 text-rosegold" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-cream drop-shadow-md leading-tight"
        >
          {finalSurprise.tagline}
        </motion.h2>

        {/* The Heartfelt Quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mt-6 font-serif italic text-xl sm:text-2xl md:text-3xl text-pink-blush font-light leading-relaxed max-w-2xl px-4"
        >
          "{finalSurprise.quote}"
        </motion.p>

        {/* Photo Card of Us Together */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="my-10 relative group"
        >
          {/* Glowing Aura */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-pink-romantic via-cherry-400 to-rosegold rounded-3xl blur-lg opacity-40 group-hover:opacity-70 transition duration-700" />

          <div className="relative p-3 bg-white rounded-3xl shadow-2xl border border-pink-romantic/50">
            <div className="w-64 h-72 sm:w-80 sm:h-96 rounded-2xl overflow-hidden relative">
              <MediaImage
                src={finalSurprise.photo}
                alt="Us Together"
                title="You & Me"
                caption={finalSurprise.photoCaption}
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-cream text-center">
                <p className="font-serif italic text-sm">{finalSurprise.photoCaption}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Big Birthday Wish */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 }}
          className="flex flex-col items-center"
        >
          <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-pink-romantic tracking-tight drop-shadow-lg">
            {finalSurprise.birthdayWish}
          </h3>

          <p className="mt-4 font-serif italic text-base sm:text-lg text-pink-blush/90 max-w-lg">
            {finalSurprise.closingNote}
          </p>
        </motion.div>

        {/* Back to top scroll button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-14"
        >
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-pink-romantic/30 text-cream text-sm font-medium backdrop-blur-md transition-all duration-300"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            <span>Relive the Surprise from the Top</span>
          </button>
        </motion.div>
      </div>

      {/* Sweet footer */}
      <div className="mt-16 text-center text-xs text-pink-romantic/50 font-serif">
        Happy Birthday Aesha • Created with infinite love
      </div>
    </section>
  );
}
