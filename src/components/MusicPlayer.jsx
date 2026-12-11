import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Heart, Disc3 } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';

/**
 * Romantic Music Controller.
 * Plays local MP3 if present; falls back to an enchanting Web Audio API
 * music-box lullaby/melody if the MP3 is not yet placed in public/audio.
 */
export default function MusicPlayer({ isPlaying, onTogglePlay }) {
  const [hasAudioFile, setHasAudioFile] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const synthTimerRef = useRef(null);
  const audioCtxRef = useRef(null);

  // Web Audio romantic melody synthesis (Music box notes: C, E, G, A, B, C5 in gentle dreamy sequence)
  const playSynthesizedMelody = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Romantic music box notes (frequencies in Hz)
      const notes = [
        523.25, 659.25, 783.99, 880.00, 783.99, 659.25, // C5, E5, G5, A5, G5, E5
        587.33, 698.46, 880.00, 987.77, 880.00, 698.46, // D5, F5, A5, B5, A5, F5
        659.25, 783.99, 987.77, 1046.50, 987.77, 783.99, // E5, G5, B5, C6, B5, G5
        783.99, 659.25, 587.33, 523.25, 587.33, 523.25  // G5, E5, D5, C5, D5, C5
      ];
      let step = 0;

      const scheduleNext = () => {
        if (!isPlaying || isMuted) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);

        // Soft music box envelope (gentle attack, soft chime decay)
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 1.25);

        step++;
        synthTimerRef.current = setTimeout(scheduleNext, 550);
      };

      scheduleNext();
    } catch (e) {
      console.warn("Web audio fallback note:", e);
    }
  };

  const stopSynthesizedMelody = () => {
    if (synthTimerRef.current) {
      clearTimeout(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      if (hasAudioFile) {
        audio.play().catch(() => {
          // If file not found or browser blocked, use web audio synth
          setHasAudioFile(false);
          playSynthesizedMelody();
        });
      } else {
        playSynthesizedMelody();
      }
    } else {
      if (audio) audio.pause();
      stopSynthesizedMelody();
    }

    return () => {
      stopSynthesizedMelody();
    };
  }, [isPlaying, hasAudioFile, isMuted]);

  const handleAudioError = () => {
    // If audio file doesn't exist in /public/audio/, switch to romantic synthesizer
    setHasAudioFile(false);
    if (isPlaying) {
      playSynthesizedMelody();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={BIRTHDAY_DATA.audio.musicSrc}
        loop
        onError={handleAudioError}
        preload="auto"
      />

      {/* Floating Music Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-pink-romantic/60 shadow-romantic text-xs text-cherry-900 transition-all duration-300 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
          <Heart className="w-3.5 h-3.5 text-cherry fill-cherry animate-pulse" />
          <span className="font-serif italic text-cherry-800">
            {isPlaying ? BIRTHDAY_DATA.audio.title : "Play romantic music"}
          </span>
        </div>

        <button
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className={`relative p-3.5 rounded-full shadow-romantic-lg transition-all duration-500 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-cherry-400 ${
            isPlaying
              ? 'bg-cherry text-cream-light shadow-glow-cherry scale-105'
              : 'bg-white/90 text-cherry-800 hover:bg-white border border-pink-romantic hover:scale-105'
          }`}
        >
          {isPlaying ? (
            <div className="relative flex items-center justify-center">
              <Disc3 className="w-6 h-6 animate-spin text-cream-light" style={{ animationDuration: '4s' }} />
              {/* Sound waves animation */}
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-romantic opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-romantic"></span>
              </span>
            </div>
          ) : (
            <Music className="w-6 h-6 text-cherry" />
          )}
        </button>
      </div>
    </>
  );
}
