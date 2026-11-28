import React from 'react';
import { Home, Users, Calendar, MapPin, Share2 } from 'lucide-react';

export const MandapBottomNav: React.FC = () => {
  const navItems = [
    { href: '#hero', label: 'Home', icon: Home },
    { href: '#couple', label: 'Couple', icon: Users },
    { href: '#events', label: 'Events', icon: Calendar },
    { href: '#venue', label: 'Venue', icon: MapPin },
    { href: '#share', label: 'Share', icon: Share2 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#260204]/95 backdrop-blur-md border-t border-[#f2c06e]/30 py-2 px-4 shadow-2xl">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center py-1 px-2 text-[#ffdfaf]/70 hover:text-[#f2c06e] transition-colors active:scale-95"
            >
              <IconComponent className="w-4 h-4 mb-1" />
              <span className="text-[10px] font-sans font-medium tracking-tight">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
