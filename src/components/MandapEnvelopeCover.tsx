import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';

interface MandapEnvelopeCoverProps {
  onOpen: () => void;
}

export const MandapEnvelopeCover: React.FC<MandapEnvelopeCoverProps> = ({ onOpen }) => {
  const [isOpenAnimation, setIsOpenAnimation] = useState(false);

  const handleOpenClick = () => {
    setIsOpenAnimation(true);

    // Festive royal golden & crimson confetti burst
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#f2c06e', '#ffdfaf', '#f6e3c1', '#8d1c18', '#c9332e'],
    });

    setTimeout(() => {
      onOpen();
    }, 700);
  };

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(74, 7, 10, 0.98) 0%, rgba(38, 2, 4, 0.99) 50%, rgba(59, 4, 7, 0.98) 100%)',
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden transition-all duration-700 ${
        isOpenAnimation ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
    >
      {/* Floating Sparkles and Ambient Lights */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#f2c06e]/10 blur-3xl pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#8d1c18]/30 blur-3xl pointer-events-none animate-pulse-subtle" />

      {/* Main Envelope / Royal Card Container */}
      <div className="relative max-w-sm sm:max-w-md w-full mandap-card-bg rounded-3xl p-7 sm:p-9 shadow-2xl border-2 border-[#f2c06e]/40 overflow-hidden text-center transition-transform">
        {/* Ornate Gold Border Inner Inset */}
        <div className="absolute inset-2 sm:inset-3 border border-[#f2c06e]/30 rounded-2xl pointer-events-none" />
        <div className="absolute inset-3 sm:inset-4 border border-[#f2c06e]/15 rounded-xl pointer-events-none" />

        {/* Top Auspicious Inscription */}
        <div className="relative z-10 pt-2 mb-2">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase font-sans text-[#f2c06e]/90 font-medium">
            Cordially Invites
          </span>
          <p className="text-[11px] font-malayalam text-[#ffdfaf]/70 mt-0.5">
            || ശ്രീ ഗണേശായ നമഃ ||
          </p>
        </div>

        {/* Mandap Arch Motif */}
        <div className="flex justify-center my-3 text-[#f2c06e]">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 2C7 6 7 10 12 14C17 10 17 6 12 2Z" fill="#f2c06e" fillOpacity="0.2" />
            <path d="M12 2V14" />
            <path d="M4 14C4 18 8 21 12 21C16 21 20 18 20 14" />
            <circle cx="12" cy="7" r="1.5" fill="#f2c06e" />
          </svg>
        </div>

        {/* Couple Names Styled exactly like Chungdoi Mandap-DarkRed */}
        <div className="my-5">
          <h1 className="font-viaoda text-3xl sm:text-4xl tracking-wide text-[#fdf4e4] drop-shadow-md">
            {mandapWeddingData.brideName}
          </h1>
          <span className="font-script text-2xl sm:text-3xl text-[#f2c06e] block my-1">
            &amp;
          </span>
          <h1 className="font-viaoda text-3xl sm:text-4xl tracking-wide text-[#fdf4e4] drop-shadow-md">
            {mandapWeddingData.groomName}
          </h1>
          <p className="font-malayalam text-xs sm:text-sm text-[#ffdfaf]/80 font-medium mt-2">
            {mandapWeddingData.brideNameMl} &amp; {mandapWeddingData.groomNameMl}
          </p>
        </div>

        {/* Elegant Divider */}
        <MandapDivider className="my-4" />

        {/* Wedding Date */}
        <div className="space-y-1 mb-8">
          <p className="text-xs sm:text-sm font-sans tracking-widest uppercase text-[#ffdfaf] font-semibold">
            {mandapWeddingData.weddingDate}
          </p>
          <p className="text-xs font-serif italic text-[#f6e3c1]/70">
            {mandapWeddingData.ceremony.venueName}, Pothencode
          </p>
        </div>

        {/* Center Animated Gold Seal "Open" Button */}
        <div className="flex flex-col items-center justify-center pb-2">
          <button
            onClick={handleOpenClick}
            className="group relative flex flex-col items-center justify-center w-20 h-20 sm:w-22 sm:h-22 rounded-full gold-seal-btn transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none"
            aria-label="Open wedding invitation"
          >
            {/* Concentric Gold Rings */}
            <div className="absolute inset-1 rounded-full border border-[#fdf4e4]/60 pointer-events-none" />
            <div className="absolute inset-2.5 rounded-full border border-[#b88628]/40 pointer-events-none" />

            <span className="font-serif font-bold text-xs tracking-wider text-[#3b0407] uppercase">
              Open
            </span>
            <span className="text-[9px] font-sans text-[#4f070b]/90 uppercase tracking-widest mt-0.5">
              ക്ഷണക്കത്ത്
            </span>
          </button>

          <span className="mt-3 text-[11px] font-sans text-[#ffdfaf]/60 tracking-wider">
            Tap seal to open invitation
          </span>
        </div>
      </div>
    </div>
  );
};
