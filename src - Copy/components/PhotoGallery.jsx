import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ZoomIn, Camera } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import MediaImage from './MediaPlaceholder';
import LightboxModal from './LightboxModal';

export default function PhotoGallery() {
  const [selectedMemory, setSelectedMemory] = useState(null);
  const { memories } = BIRTHDAY_DATA;

  return (
    <section id="memories" className="py-20 px-4 sm:px-6 relative">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-pink-romantic/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-blush border border-pink-romantic text-cherry text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-rosegold" />
            <span>Cherished Moments</span>
            <Sparkles className="w-3.5 h-3.5 text-rosegold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold text-cherry-950 tracking-tight"
          >
            Our Little World
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 font-serif italic text-lg sm:text-xl text-cherry-800/80"
          >
            "Every picture holds a little piece of my heart."
          </motion.p>
        </div>

        {/* Scrapbook Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {memories.map((memory, index) => {
            // Slight scrapbook rotation for visual charm
            const rotationDegree = index % 2 === 0 ? (index % 4 === 0 ? '-1deg' : '1.5deg') : '-1.5deg';

            return (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, rotate: '0deg' }}
                style={{ rotate: rotationDegree }}
                onClick={() => setSelectedMemory(memory)}
                className="group relative cursor-pointer bg-white rounded-3xl p-4 sm:p-5 shadow-romantic hover:shadow-glow-cherry border-2 border-pink-romantic/60 hover:border-cherry transition-all duration-300 flex flex-col justify-between"
              >
                {/* Washi-tape decoration style on top */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-pink-pop/35 rounded-sm transform -rotate-1 border border-pink-romantic pointer-events-none shadow-sm" />

                {/* Photo container */}
                <div className="relative overflow-hidden rounded-2xl bg-pink-soft/40 w-full aspect-[4/5] sm:aspect-[3/4] border border-pink-romantic/30">
                  <MediaImage
                    src={memory.src}
                    alt={memory.title}
                    title={memory.title}
                    caption={memory.subtitle}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover overlay with zoom hint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cherry-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-cherry text-cream shadow-glow-cherry flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 border-2 border-pink-pop">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Romantic Caption & Title below photo */}
                <div className="pt-4 pb-1 text-center">
                  <h3 className="font-display font-bold text-cherry-950 text-xl group-hover:text-cherry transition-colors duration-200">
                    {memory.title}
                  </h3>
                  <p className="mt-1 font-serif italic text-cherry-800 text-sm line-clamp-2">
                    "{memory.subtitle}"
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-cherry-600 font-sans font-medium">
                    <Heart className="w-3.5 h-3.5 fill-pink-pop text-cherry animate-pulse-soft" />
                    <span>Memory #{index + 1}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* User friendly hint */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-cherry-800/70 font-sans flex items-center justify-center gap-1.5">
            <Camera className="w-4 h-4 text-cherry" />
            <span>Click any photo to open full-screen view</span>
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        selectedMemory={selectedMemory}
        memories={memories}
        onClose={() => setSelectedMemory(null)}
        onSelectIndex={(newIndex) => setSelectedMemory(memories[newIndex])}
      />
    </section>
  );
}
