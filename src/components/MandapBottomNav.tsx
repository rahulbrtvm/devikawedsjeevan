import React from 'react';
import { Home, Users, Calendar, MapPin, Share2, Volume2, VolumeX } from 'lucide-react';

interface MandapBottomNavProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

export const MandapBottomNav: React.FC<MandapBottomNavProps> = ({ isPlaying, onToggleMusic }) => {
  const navItems = [
    { href: '#hero', label: 'Home', icon: Home },
    { href: '#couple', label: 'Couple', icon: Users },
    { href: '#events', label: 'Events', icon: Calendar },
    { href: '#venue', label: 'Venue', icon: MapPin },
    { href: '#share', label: 'Share', icon: Share2 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#260204]/95 backdrop-blur-md border-t border-[#f2c06e]/30 py-1.5 px-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center py-1 px-1.5 text-[#ffdfaf]/70 hover:text-[#f2c06e] transition-colors"
            >
              <IconComponent className="w-4 h-4 mb-0.5" />
              <span className="text-[9px] font-sans tracking-tight">{item.label}</span>
            </a>
          );
        })}

        {/* Music Button */}
        <button
          onClick={onToggleMusic}
          className={`flex flex-col items-center justify-center py-1 px-1.5 transition-colors ${
            isPlaying ? 'text-[#f2c06e] font-bold' : 'text-[#ffdfaf]/60 hover:text-[#f2c06e]'
          }`}
          title={isPlaying ? 'Mute Music' : 'Play Festive Music'}
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 mb-0.5 animate-pulse text-[#f2c06e]" />
          ) : (
            <VolumeX className="w-4 h-4 mb-0.5" />
          )}
          <span className="text-[9px] font-sans tracking-tight">Music</span>
        </button>
      </div>
    </nav>
  );
};
