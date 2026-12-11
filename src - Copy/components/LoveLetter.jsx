import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Mail, MailOpen, Feather } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import confetti from 'canvas-confetti';

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const { letter } = BIRTHDAY_DATA;

  const handleOpenLetter = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      try {
        confetti({
          particleCount: 40,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F7B8CE', '#B5122B', '#FFF0F5', '#E0A899'],
        });
      } catch (e) {}
    }
  };

  return (
    <section id="letter" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-blush border border-pink-romantic text-cherry text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Feather className="w-3.5 h-3.5 text-cherry" />
            <span>From The Depths of My Heart</span>
            <Sparkles className="w-3.5 h-3.5 text-rosegold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold text-cherry-950 tracking-tight"
          >
            To My Princess
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 font-serif italic text-lg sm:text-xl text-cherry-800/80"
          >
            A personal love letter written just for you on your special day.
          </motion.p>
        </div>

        {/* Envelope Presentation */}
        <div className="flex flex-col items-center">
          {/* Closed / Open Envelope Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full max-w-2xl"
          >
            {/* The Envelope Graphic */}
            <div className="relative bg-gradient-to-br from-[#7A1025] to-[#B5122B] rounded-3xl p-6 sm:p-8 shadow-romantic-lg border-2 border-pink-romantic/40 overflow-hidden text-cream text-center">
              {/* Envelope flap aesthetic */}
              <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center">
                {/* Wax Seal */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpenLetter}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#5c0d1c] via-[#7A1025] to-[#d5395a] shadow-glow-cherry border-2 border-rosegold-accent flex items-center justify-center cursor-pointer mb-4"
                >
                  <Heart className="w-8 h-8 text-cream-light fill-cream-light/90" />
                </motion.div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream">
                  {isOpen ? "A Love Letter For Aesha" : "You have a handwritten letter"}
                </h3>
                <p className="font-serif italic text-pink-blush/90 text-sm sm:text-base mt-1">
                  {isOpen ? "Scroll down to read every word" : "Sealed with endless love and cherry blossoms"}
                </p>

                {/* Open / Close Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleOpenLetter}
                  className="mt-6 inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full bg-cream text-cherry-900 font-semibold shadow-md hover:shadow-glow transition-all duration-300 text-sm sm:text-base"
                >
                  {isOpen ? (
                    <>
                      <MailOpen className="w-4 h-4 text-cherry" />
                      <span>Fold Letter</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-cherry" />
                      <span>Read Your Letter</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Unfolded Letter Parchment */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -40, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.97 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  className="mt-6 letter-paper rounded-3xl p-8 sm:p-12 shadow-2xl border border-rosegold-border relative overflow-hidden"
                >
                  {/* Subtle decorative stamp / corner flourish */}
                  <div className="absolute top-6 right-6 p-2 rounded-xl border border-cherry-300/40 text-cherry-400 rotate-6 hidden sm:block">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-center">
                      POSTAGE PAID<br />LOVE FOREVER
                    </div>
                  </div>

                  {/* Letter Header */}
                  <div className="border-b border-pink-200/60 pb-6 mb-8">
                    <p className="font-serif italic text-cherry-700 text-sm">
                      Written on your birthday, with my whole heart
                    </p>
                    <h3 className="font-display font-bold text-3xl sm:text-4xl text-cherry-950 mt-2">
                      {letter.salutation}
                    </h3>
                  </div>

                  {/* Letter Content */}
                  <div className="space-y-6 text-cherry-950 font-serif text-lg sm:text-xl leading-relaxed">
                    <p className="font-semibold text-cherry-900">
                      {letter.opening}
                    </p>

                    {letter.paragraphs.map((paragraph, idx) => (
                      <p key={idx} className="indent-4 sm:indent-8">
                        {paragraph}
                      </p>
                    ))}

                    <p className="pt-4 text-cherry-900 font-semibold">
                      {letter.closing}
                    </p>
                  </div>

                  {/* Signature Section */}
                  <div className="mt-12 pt-6 border-t border-pink-200/60 flex flex-col items-end">
                    <span className="font-serif italic text-sm text-cherry-700">
                      With all my love,
                    </span>
                    <div className="font-cursive text-4xl sm:text-5xl text-cherry mt-2 transform -rotate-3 select-none">
                      {letter.signature}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
