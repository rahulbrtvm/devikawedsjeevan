import React from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';

export const MandapDresscode: React.FC = () => {
  const { dresscode } = mandapWeddingData;

  return (
    <section id="dresscode" className="py-14 px-4">
      <div className="max-w-md mx-auto text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Attire
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          {dresscode.title}
        </h2>
        <p className="text-xs font-sans text-[#f6e3c1]/80 mt-1 max-w-xs mx-auto">
          {dresscode.subtitle}
        </p>
        <MandapDivider />

        {/* Color Palette Swatches (Chungdoi signature design) */}
        <div className="mandap-card-bg rounded-3xl p-6 border border-[#f2c06e]/30 shadow-xl mt-6">
          <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-4">
            {dresscode.colors.map((c, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  style={{ backgroundColor: c.hex }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#f2c06e]/50 shadow-md transform hover:scale-105 transition-transform"
                />
                <span className="text-[10px] font-sans text-[#fdf4e4] font-semibold mt-2 text-center leading-tight">
                  {c.name}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs font-sans text-[#ffdfaf]/70 italic mt-3 pt-3 border-t border-[#f2c06e]/20">
            Traditional Kerala Kasavu, Silk Sarees, Dhotis/Mundu or Indian Festive Attire are warmly welcomed.
          </p>
        </div>
      </div>
    </section>
  );
};
