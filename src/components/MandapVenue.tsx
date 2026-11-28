import React from 'react';
import { mandapWeddingData } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { MapPin, Navigation } from 'lucide-react';

export const MandapVenue: React.FC = () => {
  const { ceremony } = mandapWeddingData;

  return (
    <section id="venue" className="py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Location
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Wedding Venue
        </h2>
        <MandapDivider />

        <div className="mandap-card-bg rounded-3xl p-6 border border-[#f2c06e]/30 shadow-xl mt-6 text-left overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-[#f2c06e] shrink-0" />
            <h3 className="font-viaoda text-2xl font-bold text-[#fdf4e4]">
              {ceremony.venueName}
            </h3>
          </div>

          <p className="font-malayalam text-xs text-[#ffdfaf]/90 font-medium">
            രാജശ്രീ കൺവെൻഷൻ സെന്റർ, അരിയോട്ടുകോണം, പോത്തൻകോട്
          </p>
          <p className="font-sans text-xs text-[#f6e3c1]/70 mt-1">
            {ceremony.venueAddress}
          </p>

          {/* Interactive Google Map embed */}
          <div className="mt-5 rounded-2xl overflow-hidden border border-[#f2c06e]/30 shadow-inner h-56 bg-[#1a0102] relative">
            <iframe
              title="Venue Google Map"
              src="https://maps.google.com/maps?q=Rajashree+Convention+Centre+Pothencode+Thiruvananthapuram&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>

          {/* Get Directions Button */}
          <div className="mt-5">
            <a
              href={ceremony.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#f2c06e] hover:bg-[#e0a94f] text-[#3b0407] font-sans font-bold text-xs tracking-wider uppercase transition-colors shadow-md"
            >
              <Navigation className="w-4 h-4 text-[#3b0407]" />
              <span>Get Directions (Google Maps)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
