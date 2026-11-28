import React, { useState, useEffect } from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { Calendar, Clock, MapPin, CalendarPlus, Check } from 'lucide-react';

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

  const [calendarDownloaded, setCalendarDownloaded] = useState(false);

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

  const handleDownloadICS = () => {
    const title = 'Devika & Jeevan Wedding Ceremony';
    const description = 'The sacred wedding ceremony of Devika S. Nair and Jeevan Sarathi at Rajashree Convention Centre, Pothencode.';
    const location = 'Rajashree Convention Centre, Ariyottukonam, Pothencode, Thiruvananthapuram';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mandap Dark Red Invitation//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'DTSTART:20261212T090000',
      'DTEND:20261212T150000',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Devika-Jeevan-Wedding.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCalendarDownloaded(true);
    setTimeout(() => setCalendarDownloaded(false), 3000);
  };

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
            onClick={handleDownloadICS}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#f2c06e]/40 bg-[#4f070b]/60 hover:bg-[#4f070b] text-[#f6e3c1] text-xs font-sans font-semibold tracking-wider uppercase transition-all shadow-md hover:border-[#f2c06e]"
          >
            {calendarDownloaded ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-400" />
                <span>Added to Calendar</span>
              </>
            ) : (
              <>
                <CalendarPlus className="w-3.5 h-3.5 text-[#f2c06e]" />
                <span>Add to My Calendar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
