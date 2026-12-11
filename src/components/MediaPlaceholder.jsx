import React, { useState } from 'react';
import { Heart, Sparkles, Image as ImageIcon, Camera } from 'lucide-react';

/**
 * Romantic Media Image component that handles missing files gracefully.
 * Never shows broken images or unsightly placeholders.
 */
export default function MediaImage({
  src,
  alt = "Romantic Memory",
  className = "",
  imgClassName = "",
  objectFit = "cover", // "cover" or "contain"
  title = "",
  caption = "",
  placeholderStyle = "polaroid",
  onClick,
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // If the file is not loaded yet or errored out, render our romantic placeholder
  if (hasError || !src) {
    return (
      <div
        onClick={onClick}
        className={`relative overflow-hidden flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-pink-soft via-pink-blush to-cream border-2 border-dashed border-pink-romantic/60 rounded-2xl group transition-all duration-300 hover:border-cherry/50 hover:shadow-romantic cursor-pointer ${className}`}
        style={{ minHeight: '260px' }}
      >
        {/* Soft background glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-cherry-200/40 rounded-full blur-2xl pointer-events-none group-hover:bg-cherry-300/50 transition-all duration-500" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-pink-romantic/40 rounded-full blur-2xl pointer-events-none" />

        {/* Decorative artistic icon */}
        <div className="relative mb-3 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/90 shadow-md border border-pink-romantic/50 flex items-center justify-center text-cherry transition-transform duration-300 group-hover:scale-110">
            <Heart className="w-7 h-7 fill-cherry/20 text-cherry animate-pulse-soft" />
          </div>
          <Sparkles className="w-4 h-4 text-rosegold absolute -top-1 -right-1 animate-sparkle" />
        </div>

        {/* Captions */}
        <div className="relative z-10 px-2 max-w-xs">
          <h4 className="font-display font-semibold text-cherry-900 text-lg mb-1 leading-snug">
            {title || "Special Memory"}
          </h4>
          {caption && (
            <p className="text-cherry-700/80 text-xs italic font-serif line-clamp-2 mb-2">
              "{caption}"
            </p>
          )}

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-cherry-200 text-[11px] font-medium text-cherry-800 shadow-sm mt-1">
            <Camera className="w-3 h-3 text-cherry" />
            <span>{src ? src.split('/').pop() : 'Add your photo'}</span>
          </div>
        </div>

        <p className="text-[10px] text-cherry-600/70 mt-3 max-w-[200px] leading-tight font-sans">
          Place your picture in <span className="font-mono text-cherry-800">{src || 'public/images/'}</span>
        </p>
      </div>
    );
  }

  const fitClass = objectFit === "contain" ? "object-contain" : "object-cover";

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Skeleton loader while fetching */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-pink-blush animate-pulse">
          <Heart className="w-8 h-8 text-pink-romantic/60 animate-bounce" />
        </div>
      )}

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full ${fitClass} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
