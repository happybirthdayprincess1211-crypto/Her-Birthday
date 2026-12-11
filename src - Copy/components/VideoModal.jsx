import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, AlertCircle, Film, Heart } from 'lucide-react';

export default function VideoModal({ video, onClose }) {
  const [videoError, setVideoError] = useState(false);

  if (!video) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cherry-950/90 backdrop-blur-md"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-50 p-3 rounded-full bg-white/20 hover:bg-white/30 text-cream transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-romantic"
          aria-label="Close video player"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-3xl w-full bg-cherry-950 rounded-3xl overflow-hidden shadow-2xl border border-pink-romantic/40 flex flex-col"
        >
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {!videoError ? (
              <video
                src={video.videoSrc}
                controls
                autoPlay
                playsInline
                onError={() => setVideoError(true)}
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-cherry-900 via-cherry-950 to-black text-cream w-full h-full">
                <div className="w-16 h-16 rounded-full bg-cherry/30 border border-pink-romantic/40 flex items-center justify-center mb-4 text-pink-romantic">
                  <Film className="w-8 h-8" />
                </div>
                <h4 className="font-display text-2xl font-bold text-cream mb-2">
                  {video.title}
                </h4>
                <p className="font-serif italic text-pink-blush/80 max-w-md text-base mb-4">
                  "{video.description}"
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-pink-romantic/30 text-xs font-mono text-pink-romantic">
                  <AlertCircle className="w-4 h-4 text-pink-romantic shrink-0" />
                  <span>Place video in: {video.videoSrc}</span>
                </div>
                <p className="text-xs text-pink-romantic/60 mt-3 font-sans">
                  Once added, your video memory will play right here!
                </p>
              </div>
            )}
          </div>

          {/* Video Information footer */}
          <div className="p-6 bg-gradient-to-r from-cherry-950 to-cherry-900 border-t border-pink-romantic/20 flex items-center justify-between text-cream">
            <div>
              <span className="text-xs uppercase tracking-widest text-pink-romantic font-semibold font-serif">
                Special Video Memory
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                {video.title}
              </h3>
              <p className="font-serif italic text-pink-blush/80 text-sm mt-1">
                {video.description}
              </p>
            </div>
            <div className="p-3 rounded-full bg-cherry/40 border border-pink-romantic/30 text-pink-romantic shrink-0">
              <Heart className="w-5 h-5 fill-cherry-400" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
