import React from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';

export const MandapCeremonies: React.FC = () => {
  const { ceremony, preWeddingReception } = mandapWeddingData;

  return (
    <section id="events" className="py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Ceremonies
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Wedding Events
        </h2>
        <MandapDivider />

        <div className="space-y-6 mt-6">
          {/* Main Wedding Ceremony Card */}
          <div className="mandap-card-bg rounded-3xl p-6 sm:p-7 border-2 border-[#f2c06e]/40 shadow-xl text-left relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-sans tracking-widest text-[#3b0407] font-bold uppercase px-3 py-1 rounded-full bg-[#f2c06e]">
                Main Ceremony • താലികെട്ട്
              </span>
              <span className="text-xs font-sans text-[#f2c06e]">12.12.2026</span>
            </div>

            <h3 className="font-viaoda text-2xl font-bold text-[#fdf4e4]">
              {ceremony.title}
            </h3>
            <p className="font-malayalam text-xs text-[#ffdfaf]/80 mt-1">
              {mandapWeddingData.invitationNoteMl}
            </p>

            <div className="mt-5 space-y-3 text-xs border-t border-[#f2c06e]/20 pt-4">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#f2c06e] shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-bold text-[#fdf4e4] block">
                    {ceremony.dateStr}
                  </span>
                  <span className="font-malayalam text-[#ffdfaf]/80 block">
                    {mandapWeddingData.weddingDateMl} ({mandapWeddingData.dayOfWeekMl})
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#f2c06e] shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-bold text-[#f2c06e] block">
                    Muhurtham: {ceremony.muhurthamTime}
                  </span>
                  <span className="font-sans text-[#f6e3c1]/70 block">
                    Guest Reception: 9:00 AM (രാവിലെ 9.00)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f2c06e] shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-bold text-[#fdf4e4] block">
                    {ceremony.venueName}
                  </span>
                  <span className="font-sans text-[#f6e3c1]/70 block">
                    {ceremony.venueAddress}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#f2c06e]/20">
              <a
                href={ceremony.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#f2c06e] hover:bg-[#e0a94f] text-[#3b0407] font-sans font-bold text-xs tracking-wider uppercase transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#3b0407]" />
                <span>Get Directions (Google Maps)</span>
              </a>
            </div>
          </div>

          {/* Pre-wedding Reception Card */}
          <div className="mandap-card-bg rounded-3xl p-6 sm:p-7 border border-[#f2c06e]/30 shadow-xl text-left relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-sans tracking-widest text-[#f2c06e] font-bold uppercase px-3 py-1 rounded-full bg-[#f2c06e]/15 border border-[#f2c06e]/30">
                Pre-Wedding Event
              </span>
              <span className="text-xs font-sans text-[#f2c06e]">10.12.2026</span>
            </div>

            <h3 className="font-viaoda text-2xl font-bold text-[#fdf4e4]">
              {preWeddingReception.title}
            </h3>
            <p className="font-malayalam text-xs text-[#ffdfaf]/80 mt-1">
              വധൂഗൃഹത്തിലെ സ്വീകരണം : 2026 ഡിസംബർ 10 വ്യാഴം
            </p>

            <div className="mt-5 space-y-3 text-xs border-t border-[#f2c06e]/20 pt-4">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#f2c06e] shrink-0 mt-0.5" />
                <span className="font-sans font-bold text-[#fdf4e4]">
                  {preWeddingReception.dateStr} (വ്യാഴാഴ്ച)
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#f2c06e] shrink-0 mt-0.5" />
                <span className="font-sans font-bold text-[#f2c06e]">
                  {preWeddingReception.timeStr} (വൈകുന്നേരം 4.00 മുതൽ രാത്രി 9.00 വരെ)
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f2c06e] shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-bold text-[#fdf4e4] block">
                    {preWeddingReception.venueName}
                  </span>
                  <span className="font-sans text-[#f6e3c1]/70 block">
                    {preWeddingReception.venueAddress}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[11px] font-malayalam text-[#f2c06e] italic mt-4 pt-3 border-t border-[#f2c06e]/20">
              സ്നേഹോപചാരങ്ങളോടെ : ഗൗതം. എസ്. നായർ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
