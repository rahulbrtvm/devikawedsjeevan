import React from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';

export const MandapTimeline: React.FC = () => {
  const { timelineEvents } = mandapWeddingData;

  return (
    <section id="timeline" className="py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Order of Events
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Wedding Schedule
        </h2>
        <MandapDivider />

        {/* Vertical Timeline matching Chungdoi structure */}
        <div className="relative border-l-2 border-[#f2c06e]/40 ml-4 sm:ml-8 space-y-8 mt-8 text-left py-2">
          {timelineEvents.map((event) => (
            <div key={event.id} className="relative pl-6 sm:pl-8 group">
              {/* Glowing Gold Pin */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#f2c06e] border-2 border-[#3b0407] shadow-mandap-glow group-hover:scale-125 transition-transform" />

              <div className="mandap-card-bg p-4 sm:p-5 rounded-2xl border border-[#f2c06e]/25 shadow-md">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans font-bold text-xs text-[#f2c06e] bg-[#f2c06e]/10 px-2.5 py-0.5 rounded-full border border-[#f2c06e]/20">
                    {event.time}
                  </span>
                  {event.tag && (
                    <span className="text-[10px] font-sans uppercase tracking-wider text-[#ffdfaf]/70">
                      {event.tag}
                    </span>
                  )}
                </div>

                <h3 className="font-viaoda text-lg sm:text-xl font-bold text-[#fdf4e4] mt-1">
                  {event.title}
                </h3>
                {event.titleMl && (
                  <p className="font-malayalam text-xs text-[#f2c06e] mt-0.5">
                    {event.titleMl}
                  </p>
                )}

                <p className="font-sans text-xs text-[#f6e3c1]/80 mt-2 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
