import React, { useState } from 'react';
import { mandapWeddingData, GalleryPhoto } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export const MandapGallery: React.FC = () => {
  const { galleryImages } = mandapWeddingData;
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const currentIndex = selectedPhoto
    ? galleryImages.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setSelectedPhoto(galleryImages[currentIndex - 1]);
    } else {
      setSelectedPhoto(galleryImages[galleryImages.length - 1]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < galleryImages.length - 1) {
      setSelectedPhoto(galleryImages[currentIndex + 1]);
    } else {
      setSelectedPhoto(galleryImages[0]);
    }
  };

  return (
    <section id="gallery" className="py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Memories
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Photo Gallery
        </h2>
        <p className="text-xs font-sans text-[#ffdfaf]/60 mt-1 italic">
          (Sample photography preview — customizable)
        </p>
        <MandapDivider />

        {/* Gallery Cards matching Chungdoi Card Grid */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          {galleryImages.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative cursor-pointer mandap-card-bg rounded-2xl overflow-hidden border border-[#f2c06e]/30 shadow-md hover:border-[#f2c06e] transition-all"
            >
              <div className="relative h-44 sm:h-52 overflow-hidden bg-[#1e0204]">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#260204]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                  <p className="text-[11px] font-sans text-[#fdf4e4] font-medium leading-tight text-left">
                    {photo.caption}
                  </p>
                </div>
                <div className="absolute top-2 right-2 p-1 rounded-full bg-black/50 text-[#f2c06e] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-10 right-0 p-1.5 text-white/80 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="rounded-2xl overflow-hidden border-2 border-[#f2c06e]/50 shadow-2xl bg-[#1e0204] max-h-[75vh]">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="max-h-[75vh] w-auto object-contain mx-auto"
                />
              </div>

              <div className="mt-3 px-4 py-1.5 rounded-full bg-[#3b0407] border border-[#f2c06e]/40 text-xs font-sans text-[#fdf4e4]">
                {selectedPhoto.caption}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
