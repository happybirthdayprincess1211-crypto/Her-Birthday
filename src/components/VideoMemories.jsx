import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Heart, Gift, Smile, ZoomIn, Utensils } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';
import MediaImage from './MediaPlaceholder';
import VideoModal from './VideoModal';
import LightboxModal from './LightboxModal';

export default function VideoMemories() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedFoodPhoto, setSelectedFoodPhoto] = useState(null);

  const { specialWishes } = BIRTHDAY_DATA;
  const { video, foodDrive } = specialWishes;

  return (
    <section id="special-wishes" className="py-20 px-4 sm:px-6 relative bg-gradient-to-b from-transparent via-pink-blush/40 to-transparent">
      {/* Soft background glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-pink-romantic/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* ========================================================
            PART 1: THE SPECIAL BIRTHDAY WISHES VIDEO
            ======================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-blush border border-pink-romantic text-cherry text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Smile className="w-3.5 h-3.5 text-cherry" />
            <span>{specialWishes.badge}</span>
            <Sparkles className="w-3.5 h-3.5 text-rosegold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold text-cherry-950 tracking-tight"
          >
            {specialWishes.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 font-serif italic text-lg sm:text-xl text-cherry-800/80"
          >
            "{specialWishes.subtitle}"
          </motion.p>
        </div>

        {/* Featured Single Video Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div
            onClick={() => setActiveVideo(video)}
            className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-romantic-lg hover:shadow-2xl border-2 border-pink-romantic hover:border-cherry transition-all duration-500 relative"
          >
            {/* Video Thumbnail Aspect Container */}
            <div className="relative aspect-video sm:aspect-[21/9] w-full overflow-hidden bg-cherry-950/20">
              <MediaImage
                src={video.thumbnailSrc}
                alt={video.title}
                title={video.title}
                caption={video.description}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Ambient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-cherry-950/85 via-cherry-950/25 to-black/30 group-hover:from-cherry-950/65 transition-colors duration-300" />

              {/* Cherry Red & Pop Pink Glowing Play Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-cherry-800 via-cherry to-pink-pop text-cream-light shadow-glow-cherry flex items-center justify-center border-4 border-white transition-transform duration-300 mb-3"
                >
                  <Play className="w-9 h-9 sm:w-11 sm:h-11 fill-cream-light ml-1" />
                </motion.div>
                <span className="text-white font-serif italic text-sm sm:text-base drop-shadow-md bg-cherry-950/80 px-4 py-1.5 rounded-full border border-pink-pop/40 shadow-sm">
                  Tap to watch their special birthday wish ✨
                </span>
              </div>

              {/* Heart badge */}
              <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-cherry text-xs font-semibold flex items-center gap-1.5 shadow-md border border-pink-romantic">
                <Heart className="w-3.5 h-3.5 fill-pink-pop text-cherry animate-pulse" />
                <span>Special Surprise Video</span>
              </div>
            </div>

            {/* Video Description Banner */}
            <div className="p-6 sm:p-8 bg-gradient-to-r from-white via-pink-50/40 to-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-pink-100">
              <div className="max-w-xl">
                <h3 className="font-display font-bold text-2xl text-cherry-950 group-hover:text-cherry transition-colors duration-200">
                  {video.title}
                </h3>
                <p className="mt-1 font-serif italic text-cherry-800 text-base">
                  "{video.description}"
                </p>
                <p className="mt-2 text-xs text-cherry-600/90 font-sans">
                  {video.dedication}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <span className="px-5 py-2.5 rounded-full bg-cherry text-cream font-medium text-sm shadow-md group-hover:shadow-glow transition-all flex items-center gap-2">
                  <span>Watch Video</span>
                  <Play className="w-3.5 h-3.5 fill-cream" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================
            PART 2: FOOD PACKETS DISTRIBUTION IN AESHA'S HONOR
            ======================================================== */}
        <div className="pt-8 border-t border-pink-200/60">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-pink-romantic text-cherry text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm"
            >
              <Utensils className="w-3.5 h-3.5 text-cherry" />
              <span>{foodDrive.badge}</span>
              <Heart className="w-3.5 h-3.5 fill-cherry text-cherry" />
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl sm:text-4xl font-bold text-cherry-950"
            >
              {foodDrive.title}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-3 font-serif italic text-base sm:text-lg text-cherry-800"
            >
              "{foodDrive.subtitle}"
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-2 text-xs sm:text-sm text-cherry-600/80 font-sans max-w-lg mx-auto"
            >
              {foodDrive.quote}
            </motion.p>
          </div>

          {/* 4 Food Packet Distribution Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foodDrive.photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedFoodPhoto(photo)}
                className="group cursor-pointer bg-white rounded-3xl p-4 shadow-romantic hover:shadow-romantic-lg border border-pink-romantic/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo container */}
                <div className="relative overflow-hidden rounded-2xl bg-pink-soft/30 aspect-[4/3] w-full">
                  <MediaImage
                    src={photo.src}
                    alt={photo.title}
                    title={photo.title}
                    caption={photo.subtitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Zoom overlay on hover */}
                  <div className="absolute inset-0 bg-cherry-950/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 text-cherry shadow-md flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Caption below photo */}
                <div className="pt-3 pb-1 text-center">
                  <h4 className="font-display font-semibold text-cherry-950 text-base group-hover:text-cherry transition-colors duration-200">
                    {photo.title}
                  </h4>
                  <p className="mt-1 font-serif italic text-cherry-700/85 text-xs line-clamp-2">
                    "{photo.subtitle}"
                  </p>
                  <div className="mt-2 text-[10px] text-cherry-500 font-sans flex items-center justify-center gap-1">
                    <Heart className="w-2.5 h-2.5 fill-cherry-300 text-cherry" />
                    <span>On Behalf of Aesha</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      {/* Lightbox for Food Photos */}
      <LightboxModal
        selectedMemory={selectedFoodPhoto}
        memories={foodDrive.photos}
        onClose={() => setSelectedFoodPhoto(null)}
        onSelectIndex={(newIndex) => setSelectedFoodPhoto(foodDrive.photos[newIndex])}
      />
    </section>
  );
}
