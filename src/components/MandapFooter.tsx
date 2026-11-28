import React from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { Heart } from 'lucide-react';

export const MandapFooter: React.FC = () => {
  return (
    <footer className="pt-12 pb-24 px-4 text-center mandap-bg border-t border-[#f2c06e]/20">
      <div className="max-w-md mx-auto">
        <p className="font-serif italic text-xs text-[#f6e3c1]/70 mb-5">
          "May love, harmony, and prosperity forever illuminate their path together."
        </p>

        <h3 className="font-viaoda text-2xl text-[#fdf4e4]">
          {mandapWeddingData.brideName} &amp; {mandapWeddingData.groomName}
        </h3>
        <p className="font-malayalam text-sm text-[#f2c06e] font-medium mt-0.5">
          {mandapWeddingData.brideNameMl} &amp; {mandapWeddingData.groomNameMl}
        </p>

        <p className="text-xs font-sans text-[#ffdfaf]/70 tracking-widest uppercase mt-2">
          {mandapWeddingData.weddingDate} • {mandapWeddingData.ceremony.venueName}
        </p>

        <MandapDivider className="my-5" />

        <div className="text-[11px] font-sans text-[#f6e3c1]/60 flex items-center justify-center gap-1.5">
          <span>Crafted with</span>
          <Heart className="w-3 h-3 text-[#f2c06e] fill-[#f2c06e] inline" />
          <span>for Devika &amp; Jeevan's Wedding</span>
        </div>
      </div>
    </footer>
  );
};
