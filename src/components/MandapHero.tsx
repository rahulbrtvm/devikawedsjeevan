import React, { useState, useEffect } from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { Calendar, Clock, MapPin, CalendarPlus, X } from 'lucide-react';

export const MandapHero: React.FC = () => {
  const { weddingTimestamp } = mandapWeddingData;

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isPast: boolean;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  const [showCalendarModal, setShowCalendarModal] = useState(false);

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'Devika & Jeevan Wedding Ceremony (ദേവിക & ജീവൻ വിവാഹം)'
  )}&dates=20261212T033000Z/20261212T093000Z&details=${encodeURIComponent(
    'The sacred wedding ceremony (താലികെട്ട്) of Devika S. Nair & Jeevan Sarathi.\n\nMuhurtham: 12:05 PM – 12:45 PM (പകൽ 12.05 നും 12.45 നും മധ്യേ)\nGuest Reception: 9:00 AM (രാവിലെ 9.00)\n\nVenue: Rajashree Convention Centre, Ariyottukonam, Pothencode, Thiruvananthapuram\n\nInvitation: https://devikawedsjeevan.vercel.app/'
  )}&location=${encodeURIComponent(
    'Rajashree Convention Centre, Ariyottukonam, Pothencode, Thiruvananthapuram'
  )}`;

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date().getTime();
      const diff = weddingTimestamp - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds, isPast: false });
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, [weddingTimestamp]);

  return (
    <section id="hero" className="relative pt-6 pb-16 px-4 text-center">
      {/* Subtle Arch Inscription */}
      <div className="mb-4">
        <span className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          We Are Getting Married
        </span>
      </div>

      {/* Royal Mandap Arch Photo Frame (Chungdoi signature style) */}
      <div className="relative max-w-[310px] sm:max-w-[340px] mx-auto my-7">
        {/* Subtle decorative glow */}
        <div className="absolute inset-0 rounded-t-[140px] rounded-b-2xl bg-[#f2c06e]/20 blur-xl -z-10" />

        {/* Ornate Arch Frame with Gold & Deep Crimson Trim */}
        <div className="relative rounded-t-[145px] rounded-b-2xl p-[3px] bg-gradient-to-b from-[#f2c06e] via-[#d4a250] to-[#761214] shadow-2xl">
          {/* Inner gold accent matting */}
          <div className="rounded-t-[142px] rounded-b-[14px] p-1.5 bg-gradient-to-b from-[#4f070b] via-[#330406] to-[#260204]">
            <div className="w-full h-[390px] sm:h-[430px] rounded-t-[136px] rounded-b-xl overflow-hidden bg-[#FAF7F0] relative">
              {/* Fine gold inner line */}
              <div className="absolute inset-1.5 rounded-t-[130px] rounded-b-lg border border-[#f2c06e]/50 pointer-events-none z-10" />

              {/* Front Couple Hero Image */}
              <img
                src={mandapWeddingData.heroPhoto}
                alt="Devika & Jeevan"
                className="w-full h-full object-cover object-[center_12%] transform hover:scale-103 transition-transform duration-700"
              />

              {/* Bottom gentle gradient blend so the image melts seamlessly into the dark red card */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#260204] via-[#260204]/40 to-transparent pointer-events-none z-10" />

              {/* Soft top-corner vignette for a dreamy painted look */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#f2c06e]/10 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Traditional decorative crest at the apex of the arch */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center justify-center w-7 h-7 rounded-full bg-[#3b0407] border border-[#f2c06e] shadow-md text-[#f2c06e]">
          <span className="text-xs leading-none select-none">❦</span>
        </div>
      </div>

      {/* Couple Grand Typography */}
      <div className="my-6">
        <h1 className="font-viaoda text-4xl sm:text-5xl md:text-6xl text-[#fdf4e4] tracking-wide">
          {mandapWeddingData.brideName}
        </h1>
        <span className="font-script text-3xl sm:text-4xl text-[#f2c06e] block my-1 leading-none">
          &amp;
        </span>
        <h1 className="font-viaoda text-4xl sm:text-5xl md:text-6xl text-[#fdf4e4] tracking-wide">
          {mandapWeddingData.groomName}
        </h1>
        <p className="font-malayalam text-base sm:text-lg text-[#ffdfaf]/90 font-medium mt-2">
          {mandapWeddingData.brideNameMl} &amp; {mandapWeddingData.groomNameMl}
        </p>
      </div>

      <MandapDivider />

      {/* Date & Muhurtham Summary */}
      <div className="space-y-1.5 mb-8">
        <p className="text-sm sm:text-base font-sans tracking-widest uppercase text-[#f2c06e] font-semibold">
          {mandapWeddingData.weddingDate}
        </p>
        <p className="text-xs sm:text-sm font-malayalam text-[#ffdfaf]">
          {mandapWeddingData.weddingDateMl} • {mandapWeddingData.dayOfWeek}
        </p>
        <p className="text-xs sm:text-sm font-serif italic text-[#f6e3c1]/80">
          Muhurtham: {mandapWeddingData.muhurthamTime} ({mandapWeddingData.muhurthamTimeMl})
        </p>
        <p className="text-xs font-sans text-[#f6e3c1]/70">
          {mandapWeddingData.ceremony.venueName}, Pothencode, Thiruvananthapuram
        </p>
      </div>

      {/* ChungDoi Style Live Countdown Timer */}
      <div className="max-w-md mx-auto mb-8">
        <span className="text-[11px] font-sans tracking-widest text-[#f2c06e] uppercase block mb-3 font-semibold">
          {timeLeft.isPast ? 'Celebrating The Sacred Day' : 'Countdown to the Muhurtham'}
        </span>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {/* Days */}
          <div className="mandap-surface p-3 rounded-2xl border border-[#f2c06e]/30 shadow-md">
            <span className="font-viaoda text-2xl sm:text-3xl font-bold text-[#fdf4e4] block">
              {timeLeft.days.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] font-sans tracking-wider uppercase text-[#f2c06e] block mt-0.5">
              Days
            </span>
          </div>

          {/* Hours */}
          <div className="mandap-surface p-3 rounded-2xl border border-[#f2c06e]/30 shadow-md">
            <span className="font-viaoda text-2xl sm:text-3xl font-bold text-[#fdf4e4] block">
              {timeLeft.hours.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] font-sans tracking-wider uppercase text-[#f2c06e] block mt-0.5">
              Hours
            </span>
          </div>

          {/* Minutes */}
          <div className="mandap-surface p-3 rounded-2xl border border-[#f2c06e]/30 shadow-md">
            <span className="font-viaoda text-2xl sm:text-3xl font-bold text-[#fdf4e4] block">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] font-sans tracking-wider uppercase text-[#f2c06e] block mt-0.5">
              Mins
            </span>
          </div>

          {/* Seconds */}
          <div className="mandap-surface p-3 rounded-2xl border border-[#f2c06e]/30 shadow-md">
            <span className="font-viaoda text-2xl sm:text-3xl font-bold text-[#f2c06e] block">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] font-sans tracking-wider uppercase text-[#f2c06e] block mt-0.5">
              Secs
            </span>
          </div>
        </div>

        {/* Add to Calendar Button */}
        <div className="mt-6">
          <button
            onClick={() => setShowCalendarModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#f2c06e]/40 bg-[#4f070b]/60 hover:bg-[#4f070b] text-[#f6e3c1] text-xs font-sans font-semibold tracking-wider uppercase transition-all shadow-md hover:border-[#f2c06e] active:scale-95"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#f2c06e]" />
            <span>Add to My Calendar</span>
          </button>
        </div>
      </div>

      {/* Calendar Choice Modal */}
      {showCalendarModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in"
          onClick={() => setShowCalendarModal(false)}
        >
          <div
            className="relative w-full max-w-sm mandap-card-bg border-2 border-[#f2c06e]/50 rounded-3xl p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowCalendarModal(false)}
              className="absolute top-4 right-4 text-[#ffdfaf]/60 hover:text-[#f2c06e] p-1.5 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-sans tracking-widest text-[#f2c06e] uppercase block font-semibold">
              Save The Date
            </span>
            <h3 className="font-viaoda text-2xl text-[#fdf4e4] mt-1 mb-1">
              Add to Calendar
            </h3>
            <p className="text-xs font-sans text-[#ffdfaf]/75 mb-6">
              Select your calendar app to open and save the wedding reminder directly:
            </p>

            <div className="space-y-3">
              {/* Google Calendar Link (Opens Google Calendar app / web directly) */}
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowCalendarModal(false)}
                className="w-full flex items-center justify-between py-3.5 px-4 rounded-2xl bg-[#f2c06e]/20 hover:bg-[#f2c06e]/30 border border-[#f2c06e]/50 text-[#fdf4e4] font-sans font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Calendar className="w-4 h-4 text-[#4285F4]" />
                  </div>
                  <div>
                    <span className="block font-bold text-sm text-[#fdf4e4]">Google Calendar</span>
                    <span className="block text-[11px] text-[#ffdfaf]/70 font-normal">Direct for Android, Gmail & Web</span>
                  </div>
                </div>
                <span className="text-[11px] text-[#f2c06e] group-hover:translate-x-0.5 transition-transform font-bold">→</span>
              </a>

              {/* Apple Calendar Link (Directly triggers iOS native Calendar add sheet) */}
              <a
                href="/devika-jeevan-wedding.ics"
                onClick={() => setShowCalendarModal(false)}
                className="w-full flex items-center justify-between py-3.5 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-[#fdf4e4] font-sans font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0 shadow-sm text-sm">
                    📅
                  </div>
                  <div>
                    <span className="block font-bold text-sm text-[#fdf4e4]">Apple Calendar</span>
                    <span className="block text-[11px] text-[#ffdfaf]/70 font-normal">Direct for iPhone, iPad & Mac</span>
                  </div>
                </div>
                <span className="text-[11px] text-[#f2c06e] group-hover:translate-x-0.5 transition-transform font-bold">→</span>
              </a>
            </div>

            <button
              onClick={() => setShowCalendarModal(false)}
              className="mt-5 text-xs font-sans text-[#ffdfaf]/60 hover:text-[#f2c06e] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
