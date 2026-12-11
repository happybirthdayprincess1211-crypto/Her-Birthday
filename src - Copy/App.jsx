import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningScreen from './components/OpeningScreen';
import FloatingElements from './components/FloatingElements';
import RomanticNavbar from './components/RomanticNavbar';
import HeroSection from './components/HeroSection';
import PhotoGallery from './components/PhotoGallery';
import VideoMemories from './components/VideoMemories';
import NicknamesSection from './components/NicknamesSection';
import LoveLetter from './components/LoveLetter';
import BirthdayCake from './components/BirthdayCake';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  // Opening screen surprise state
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);
  // Music state (only initiated after clicking "Open Your Surprise")
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const handleOpenSurprise = () => {
    setIsSurpriseOpen(true);
    // User interacted by clicking Open Your Surprise - safe and desired to start music
    setIsPlayingMusic(true);
  };

  const scrollToMemories = () => {
    const el = document.getElementById('memories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-cream text-cherry-950 font-sans relative selection:bg-pink-romantic selection:text-cherry-900">
      {/* 1. Full Screen Opening Screen */}
      <AnimatePresence>
        {!isSurpriseOpen && (
          <OpeningScreen
            isOpen={!isSurpriseOpen}
            onOpen={handleOpenSurprise}
          />
        )}
      </AnimatePresence>

      {/* 2. Ambient Floating Hearts and Petals */}
      <FloatingElements count={16} />

      {/* 3. Floating Music Controller */}
      <MusicPlayer
        isPlaying={isPlayingMusic}
        onTogglePlay={() => setIsPlayingMusic(!isPlayingMusic)}
      />

      {/* Main Website Experience (visible after opening surprise) */}
      <div className={`transition-opacity duration-1000 ${isSurpriseOpen ? 'opacity-100' : 'opacity-0'}`}>
        {/* Navigation Bar */}
        <RomanticNavbar />

        <main>
          {/* Hero Section */}
          <HeroSection onExploreClick={scrollToMemories} />

          {/* Photo Gallery: Our Little World */}
          <PhotoGallery />

          {/* Video Memories: Moments I Never Want to Forget */}
          <VideoMemories />

          {/* Dedicated Nicknames Section */}
          <NicknamesSection />

          {/* Love Letter Section */}
          <LoveLetter />

          {/* Interactive Birthday Cake & Wish */}
          <BirthdayCake />

          {/* Final Surprise & Closing Love Note */}
          <FinalSurprise />
        </main>
      </div>
    </div>
  );
}
