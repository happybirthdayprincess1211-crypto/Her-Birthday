import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart, Sparkles, MapPin, Stars } from 'lucide-react';
import MediaImage from './MediaPlaceholder';

export default function LightboxModal({
  selectedMemory,
  memories,
  onClose,
  onSelectIndex,
}) {
  const [direction, setDirection] = useState(0);
  const [heartBurst, setHeartBurst] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedMemory) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMemory, memories]);

  if (!selectedMemory) return null;

  const currentIndex = memories.findIndex((m) => m.id === selectedMemory.id);

  const triggerCuteBurst = () => {
    setHeartBurst(true);
    setTimeout(() => setHeartBurst(false), 600);
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setDirection(-1);
    triggerCuteBurst();
    const prevIndex = (currentIndex - 1 + memories.length) % memories.length;
    onSelectIndex(prevIndex);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setDirection(1);
    triggerCuteBurst();
    const nextIndex = (currentIndex + 1) % memories.length;
    onSelectIndex(nextIndex);
  };

  // Cute polaroid album flip animation variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 140 : dir < 0 ? -140 : 0,
      opacity: 0,
      scale: 0.9,
      rotate: dir > 0 ? 4 : dir < 0 ? -4 : 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 22,
        mass: 0.8,
      },
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 140 : -140,
      opacity: 0,
      scale: 0.9,
      rotate: dir < 0 ? 4 : -4,
      transition: {
        duration: 0.22,
        ease: "easeIn",
      },
    }),
  };

  // Swipe detection for touch / drag
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-cherry-950/90 backdrop-blur-md"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white/35 text-cream transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-romantic"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Previous Button with cute hover animation */}
        {memories.length > 1 && (
          <motion.button
            whileHover={{ scale: 1.15, x: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={handlePrev}
            className="absolute left-2 sm:left-6 z-50 p-2.5 sm:p-3.5 rounded-full bg-white/20 hover:bg-white/40 text-cream backdrop-blur-md transition-colors focus:outline-none focus:ring-2 focus:ring-pink-romantic shadow-lg border border-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
        )}

        {/* Next Button with cute hover animation */}
        {memories.length > 1 && (
          <motion.button
            whileHover={{ scale: 1.15, x: 3 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleNext}
            className="absolute right-2 sm:right-6 z-50 p-2.5 sm:p-3.5 rounded-full bg-white/20 hover:bg-white/40 text-cream backdrop-blur-md transition-colors focus:outline-none focus:ring-2 focus:ring-pink-romantic shadow-lg border border-white/20"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
        )}

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-pink-romantic/60 flex flex-col max-h-[92vh]"
        >
          {/* Image Display Area with cute flip & slide transitions */}
          <div className="relative bg-gradient-to-b from-[#2b030b] via-[#3d0612] to-[#200308] flex items-center justify-center p-2 sm:p-4 min-h-[320px] h-[55vh] sm:h-[68vh] overflow-hidden select-none">
            {/* Cute heart burst particles when switching */}
            <AnimatePresence>
              {heartBurst && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0.9, y: 0 }}
                    animate={{ scale: 1.6, opacity: 0, y: -40 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex items-center gap-2 text-pink-romantic"
                  >
                    <Heart className="w-12 h-12 fill-pink-romantic/80 drop-shadow-glow" />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Animated Photo Container */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={selectedMemory.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    handleNext();
                  } else if (swipe > swipeConfidenceThreshold) {
                    handlePrev();
                  }
                }}
                className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
              >
                <MediaImage
                  src={selectedMemory.src}
                  alt={selectedMemory.title}
                  title={selectedMemory.title}
                  caption={selectedMemory.subtitle}
                  objectFit="contain"
                  className="w-full h-full flex items-center justify-center pointer-events-none"
                  imgClassName="max-h-[52vh] sm:max-h-[64vh] max-w-full w-auto h-auto object-contain mx-auto rounded-xl drop-shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Details Bar below photo */}
          <div className="p-4 sm:p-6 bg-cream border-t border-pink-romantic/30 flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-100 text-cherry-800 text-[11px] sm:text-xs font-semibold">
                  <Sparkles className="w-3 h-3 text-rosegold" />
                  <span>Photo {currentIndex + 1} of {memories.length}</span>
                </span>
                {selectedMemory.location && (
                  <span className="flex items-center gap-1 text-[11px] sm:text-xs text-cherry-600/80 truncate">
                    <MapPin className="w-3 h-3 text-cherry shrink-0" />
                    <span>{selectedMemory.location}</span>
                  </span>
                )}
              </div>
              <h3 className="font-display text-lg sm:text-2xl font-bold text-cherry-950 truncate">
                {selectedMemory.title}
              </h3>
              <p className="font-serif italic text-cherry-800 text-xs sm:text-base mt-0.5 line-clamp-2">
                "{selectedMemory.subtitle}"
              </p>
            </div>

            {/* Cute pulsating heart badge */}
            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={triggerCuteBurst}
                className="p-2.5 sm:p-3 rounded-full bg-pink-blush border border-pink-romantic text-cherry shadow-sm focus:outline-none"
                title="Send a heart"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-cherry text-cherry animate-pulse-soft" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
