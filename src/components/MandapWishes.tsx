import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { mandapWeddingData, GuestBlessing } from '../data/weddingData';
import { MandapDivider } from './MandapDivider';
import { Heart, Send, Check } from 'lucide-react';

export const MandapWishes: React.FC = () => {
  const [blessings, setBlessings] = useState<GuestBlessing[]>(mandapWeddingData.initialBlessings);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newBlessing: GuestBlessing = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      timestamp: 'Just now',
    };

    setBlessings([newBlessing, ...blessings]);
    setSubmitted(true);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f2c06e', '#ffdfaf', '#f6e3c1', '#8d1c18'],
    });

    setName('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="wishes" className="py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        {/* ChungDoi Gift Note Banner */}
        <div className="mandap-surface rounded-2xl p-5 border border-[#f2c06e]/30 shadow-md mb-8">
          <Heart className="w-5 h-5 text-[#f2c06e] mx-auto mb-2 fill-[#f2c06e]/20" />
          <h3 className="font-viaoda text-xl text-[#fdf4e4] font-bold">
            Blessings Only
          </h3>
          <p className="text-xs font-sans text-[#f6e3c1]/80 mt-1 italic">
            "Your presence and warm blessings are the greatest gifts we could ask for."
          </p>
        </div>

        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Guestbook
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Wishes for the Couple
        </h2>
        <MandapDivider />

        {/* Wishes Form */}
        <div className="mandap-card-bg rounded-3xl p-6 border border-[#f2c06e]/30 shadow-xl mt-6 text-left">
          {submitted && (
            <div className="mb-4 p-3 rounded-xl bg-[#f2c06e]/20 border border-[#f2c06e] text-center text-xs font-sans text-[#fdf4e4] flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-[#f2c06e]" />
              <span>Thank you! Your heartfelt blessing has been posted below.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-sans font-bold text-[#f2c06e] uppercase tracking-wider mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Anand & Family"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#260204] border border-[#f2c06e]/30 text-[#fdf4e4] placeholder-[#f6e3c1]/40 focus:outline-none focus:border-[#f2c06e]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-sans font-bold text-[#f2c06e] uppercase tracking-wider mb-1">
                Your Blessing Message *
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your wishes and blessings for Devika & Jeevan..."
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#260204] border border-[#f2c06e]/30 text-[#fdf4e4] placeholder-[#f6e3c1]/40 focus:outline-none focus:border-[#f2c06e] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#f2c06e] hover:bg-[#e0a94f] text-[#3b0407] font-sans font-bold text-xs tracking-wider uppercase transition-colors shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Wishes</span>
            </button>
          </form>
        </div>

        {/* Live Wishes Board (Chungdoi staticComments style) */}
        <div className="mt-8 space-y-3 text-left">
          {blessings.map((b) => (
            <div
              key={b.id}
              className="mandap-surface p-4 rounded-2xl border border-[#f2c06e]/20 shadow-xs"
            >
              <p className="text-xs font-sans text-[#fdf4e4] leading-relaxed">
                "{b.message}"
              </p>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f2c06e]/15 text-[10px] text-[#f2c06e]">
                <span className="font-bold">{b.name}</span>
                <span className="text-[#ffdfaf]/60">{b.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
