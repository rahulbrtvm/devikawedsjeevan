import React from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';

export const MandapCouple: React.FC = () => {
  return (
    <section id="couple" className="py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        {/* Section Title */}
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          The Couple
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Bride &amp; Groom
        </h2>
        <MandapDivider />

        <div className="space-y-8 mt-6">
          {/* Bride Card */}
          <div className="mandap-card-bg rounded-3xl p-6 sm:p-7 border border-[#f2c06e]/30 shadow-xl text-center relative overflow-hidden group">
            {/* Arch frame for photo */}
            <div className="relative w-48 h-60 sm:w-52 sm:h-64 mx-auto rounded-t-[120px] rounded-b-2xl overflow-hidden p-[2.5px] bg-gradient-to-b from-[#f2c06e] via-[#d4a250] to-[#761214] shadow-xl mb-5">
              <div className="w-full h-full rounded-t-[116px] rounded-b-[13px] overflow-hidden bg-[#260204] relative">
                {/* Inner fine gold line */}
                <div className="absolute inset-1 rounded-t-[112px] rounded-b-lg border border-[#f2c06e]/40 pointer-events-none z-10" />

                <img
                  src={mandapWeddingData.bridePhoto}
                  alt={mandapWeddingData.brideFullName}
                  className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-700"
                />

                {/* Soft bottom vignette */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#260204]/70 to-transparent pointer-events-none z-10" />
              </div>
            </div>

            <span className="text-[10px] font-sans tracking-widest text-[#f2c06e] uppercase font-bold px-3 py-1 rounded-full bg-[#f2c06e]/10 border border-[#f2c06e]/20">
              The Bride • വധു
            </span>

            <h3 className="font-viaoda text-2xl sm:text-3xl text-[#fdf4e4] font-bold mt-2">
              {mandapWeddingData.brideFullName}
            </h3>
            <p className="font-malayalam text-sm sm:text-base text-[#f2c06e] font-semibold mt-0.5">
              {mandapWeddingData.brideNameMl}
            </p>

            {/* Parents & Lineage from letter */}
            <div className="mt-4 pt-4 border-t border-[#f2c06e]/20 text-xs space-y-2">
              <p className="font-sans text-[#f6e3c1]/90">
                {mandapWeddingData.brideParents}
              </p>
              <p className="font-malayalam text-[#ffdfaf]/80">
                {mandapWeddingData.brideParentsMl}
              </p>
              <p className="font-sans text-[#f6e3c1]/70 italic pt-1">
                {mandapWeddingData.brideResidence}
              </p>
              <p className="font-malayalam text-xs text-[#ffdfaf]/70">
                {mandapWeddingData.brideResidenceMl}
              </p>
            </div>
          </div>

          {/* Groom Card */}
          <div className="mandap-card-bg rounded-3xl p-6 sm:p-7 border border-[#f2c06e]/30 shadow-xl text-center relative overflow-hidden group">
            {/* Arch frame for photo */}
            <div className="relative w-48 h-60 sm:w-52 sm:h-64 mx-auto rounded-t-[120px] rounded-b-2xl overflow-hidden p-[2.5px] bg-gradient-to-b from-[#f2c06e] via-[#d4a250] to-[#761214] shadow-xl mb-5">
              <div className="w-full h-full rounded-t-[116px] rounded-b-[13px] overflow-hidden bg-[#260204] relative">
                {/* Inner fine gold line */}
                <div className="absolute inset-1 rounded-t-[112px] rounded-b-lg border border-[#f2c06e]/40 pointer-events-none z-10" />

                <img
                  src={mandapWeddingData.groomPhoto}
                  alt={mandapWeddingData.groomFullName}
                  className="w-full h-full object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-700"
                />

                {/* Soft bottom vignette */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#260204]/70 to-transparent pointer-events-none z-10" />
              </div>
            </div>

            <span className="text-[10px] font-sans tracking-widest text-[#f2c06e] uppercase font-bold px-3 py-1 rounded-full bg-[#f2c06e]/10 border border-[#f2c06e]/20">
              The Groom • വരൻ
            </span>

            <h3 className="font-viaoda text-2xl sm:text-3xl text-[#fdf4e4] font-bold mt-2">
              {mandapWeddingData.groomFullName}
            </h3>
            <p className="font-malayalam text-sm sm:text-base text-[#f2c06e] font-semibold mt-0.5">
              {mandapWeddingData.groomNameMl}
            </p>

            {/* Parents & Lineage from letter */}
            <div className="mt-4 pt-4 border-t border-[#f2c06e]/20 text-xs space-y-2">
              <p className="font-sans text-[#f6e3c1]/90">
                {mandapWeddingData.groomParents}
              </p>
              <p className="font-malayalam text-[#ffdfaf]/80">
                {mandapWeddingData.groomParentsMl}
              </p>
              <p className="font-sans text-[#f6e3c1]/70 italic pt-1">
                {mandapWeddingData.groomResidence}
              </p>
              <p className="font-malayalam text-xs text-[#ffdfaf]/70">
                {mandapWeddingData.groomResidenceMl}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
