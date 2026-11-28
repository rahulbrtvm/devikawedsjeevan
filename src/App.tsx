import React, { useState, useEffect, useRef } from 'react';
import { MandapEnvelopeCover } from './components/MandapEnvelopeCover';
import { MandapHero } from './components/MandapHero';
import { MandapCouple } from './components/MandapCouple';
import { MandapCeremonies } from './components/MandapCeremonies';
import { MandapVenue } from './components/MandapVenue';
import { MandapShare } from './components/MandapShare';
import { MandapFooter } from './components/MandapFooter';
import { MandapBottomNav } from './components/MandapBottomNav';
import { mandapWeddingData } from './data/weddingData';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlayingMusic) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlayingMusic]);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    // Start auspicious music when invitation envelope is opened
    setIsPlayingMusic(true);
  };

  const toggleMusic = () => {
    setIsPlayingMusic(!isPlayingMusic);
  };

  return (
    <div className="min-h-screen bg-[#1c0103] text-[#f6e3c1] font-sans antialiased relative selection:bg-[#f2c06e]/30 selection:text-[#fdf4e4]">
      {/* Background Audio */}
      <audio
        ref={audioRef}
        src={mandapWeddingData.music.url}
        loop
        preload="auto"
      />

      {/* Interactive Envelope Cover (ChungDoi Mandap-DarkRed initial opening) */}
      {!isEnvelopeOpen && (
        <MandapEnvelopeCover onOpen={handleOpenEnvelope} />
      )}

      {/* Main Responsive Layout:
          On mobile: Full width natural native mobile experience.
          On desktop / tablet: Centered luxury card frame with ambient royal dark red backdrop (Chungdoi exact responsive presentation).
      */}
      <div className="w-full flex justify-center py-0 sm:py-8 min-h-screen">
        <div className="w-full max-w-lg mandap-bg sm:rounded-[36px] sm:border-2 sm:border-[#f2c06e]/35 shadow-2xl relative overflow-hidden flex flex-col">
          {/* Subtle Ambient Gold Glow at Top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#f2c06e]/10 blur-3xl pointer-events-none" />

          {/* Hero Section */}
          <MandapHero />

          {/* The Couple Section */}
          <MandapCouple />

          {/* Wedding Events / Ceremonies */}
          <MandapCeremonies />

          {/* Location & Venue */}
          <MandapVenue />

          {/* Share Invitation (WhatsApp, Instagram, Link Copy) */}
          <MandapShare />

          {/* Footer */}
          <MandapFooter />

          {/* Sticky Bottom Navigation Bar */}
          <MandapBottomNav
            isPlaying={isPlayingMusic}
            onToggleMusic={toggleMusic}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
