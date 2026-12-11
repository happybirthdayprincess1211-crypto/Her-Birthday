import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ChevronDown, Cake, Crown } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import MediaImage from './MediaPlaceholder';

export default function HeroSection({ onExploreClick }) {
  const { hero, recipient } = BIRTHDAY_DATA;

  return (
    <section className="relative min-h-[95vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-tr from-pink-pop/25 via-cherry-200/35 to-transparent rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Sweet decorative badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-white via-pink-blush to-white border border-pink-romantic shadow-romantic mb-6"
        >
          <Crown className="w-4 h-4 text-cherry" />
          <span className="font-serif italic text-cherry-900 text-sm sm:text-base font-semibold">
            Today is Her Special Day ✨
          </span>
          <Heart className="w-3.5 h-3.5 text-pink-pop fill-pink-pop animate-pulse" />
        </motion.div>

        {/* Large romantic heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-cherry-950 leading-[1.15]"
        >
          Happy Birthday, <br />
          <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-cherry-700 via-cherry to-pink-pop drop-shadow-sm font-normal">
            My {recipient.name}
          </span>
        </motion.h1>

        {/* Subtitle with nicknames */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-lg font-medium text-cherry-900 font-serif"
        >
          <span className="px-3.5 py-1 rounded-full bg-white/90 border border-pink-romantic shadow-sm text-cherry-900">My Princess 👑</span>
          <span className="text-pink-pop font-bold">•</span>
          <span className="px-3.5 py-1 rounded-full bg-white/90 border border-pink-romantic shadow-sm text-cherry-900">My Kiddo 🧸</span>
          <span className="text-pink-pop font-bold">•</span>
          <span className="px-3.5 py-1 rounded-full bg-white/90 border border-pink-romantic shadow-sm text-cherry-900">My Favorite Person ❤️</span>
        </motion.div>

        {/* Romantic Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-2xl font-serif text-lg sm:text-xl text-cherry-950/85 leading-relaxed italic px-4"
        >
          "{hero.paragraph}"
        </motion.p>

        {/* Beautiful photo placeholder for Aesha with romantic frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-10 relative group"
        >
          {/* Outer glow ring */}
          <div className="absolute -inset-2 bg-gradient-to-r from-pink-pop via-cherry to-pink-romantic rounded-3xl blur-lg opacity-50 group-hover:opacity-85 transition duration-700" />
          
          <div className="relative p-2.5 sm:p-3 bg-white rounded-3xl shadow-romantic-lg border-2 border-pink-romantic">
            <div className="w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden relative">
              <MediaImage
                src={hero.photo}
                alt="My Princess Aesha"
                title="Aesha, My Princess"
                caption={hero.photoCaption}
                className="w-full h-full object-cover"
              />
              
              {/* Bottom overlay with cute label */}
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-cherry-950/80 via-cherry-950/30 to-transparent text-cream flex items-center justify-between">
                <span className="font-serif italic text-sm">{hero.photoCaption}</span>
                <Sparkles className="w-4 h-4 text-rosegold animate-sparkle" />
              </div>
            </div>
          </div>

          {/* Floating decorative elements around photo */}
          <div className="absolute -top-3 -left-3 p-2 rounded-full bg-cream shadow-md border border-pink-200 animate-float-slow">
            <Cake className="w-5 h-5 text-cherry" />
          </div>
          <div className="absolute -bottom-3 -right-3 p-2 rounded-full bg-cream shadow-md border border-pink-200 animate-float-reverse">
            <Heart className="w-5 h-5 text-cherry fill-cherry" />
          </div>
        </motion.div>

        {/* Glowing Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-14 flex flex-col items-center"
        >
          <button
            onClick={onExploreClick}
            className="group flex flex-col items-center gap-2 text-cherry-700 hover:text-cherry transition-colors duration-300 focus:outline-none"
          >
            <span className="font-serif italic text-sm tracking-wider uppercase flex items-center gap-1.5">
              <span>Scroll to discover your surprise</span>
              <Sparkles className="w-3.5 h-3.5 text-rosegold" />
            </span>
            <div className="w-9 h-9 rounded-full bg-white/80 border border-pink-romantic/60 flex items-center justify-center shadow-sm group-hover:border-cherry group-hover:shadow-glow transition-all duration-300">
              <ChevronDown className="w-5 h-5 text-cherry animate-bounce" />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
