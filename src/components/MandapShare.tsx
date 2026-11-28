import React, { useState } from 'react';
import { MandapDivider } from './MandapDivider';
import { Copy, Check, Share2, Instagram } from 'lucide-react';
import confetti from 'canvas-confetti';

export const MandapShare: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [igCopied, setIgCopied] = useState(false);

  const getShareUrl = () => {
    return typeof window !== 'undefined' ? window.location.href : 'http://localhost:3000/';
  };

  const shareText = "✨ Devika & Jeevan are getting married! 💍\n\nYou are cordially invited to celebrate our wedding ceremony on Saturday, December 12, 2026 at Rajashree Convention Centre, Pothencode.\n\nClick to view our digital wedding invitation:\n";

  // Handle WhatsApp Share
  const handleWhatsAppShare = () => {
    const url = getShareUrl();
    const message = encodeURIComponent(`${shareText}${url}`);
    window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
  };

  // Handle Instagram Share
  const handleInstagramShare = () => {
    const url = getShareUrl();
    const caption = `💍 Devika & Jeevan Wedding Invitation\n📅 December 12, 2026 | Rajashree Convention Centre, Pothencode\n👉 View Invitation: ${url}`;
    
    // Copy caption for Instagram story / bio
    if (navigator.clipboard) {
      navigator.clipboard.writeText(caption);
      setIgCopied(true);
      setTimeout(() => setIgCopied(false), 3000);
    }
    
    // Open Instagram in new tab / app
    setTimeout(() => {
      window.open('https://www.instagram.com/', '_blank');
    }, 600);
  };

  // Handle Direct Link Copy
  const handleCopyLink = () => {
    const url = getShareUrl();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }

    setCopied(true);

    // Light celebratory gold sparkle
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#f2c06e', '#ffdfaf', '#f6e3c1'],
    });

    setTimeout(() => setCopied(false), 3000);
  };

  // Native Web Share API if available
  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Devika & Jeevan Wedding Invitation',
          text: 'You are cordially invited to celebrate the wedding of Devika & Jeevan!',
          url,
        });
      } catch {
        // User cancelled or share failed silently
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <section id="share" className="py-14 px-4">
      <div className="max-w-md mx-auto text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] text-[#f2c06e] uppercase font-semibold block">
          Spread the Joy
        </span>
        <h2 className="font-viaoda text-3xl sm:text-4xl text-[#fdf4e4] mt-1">
          Share Invitation
        </h2>
        <p className="text-xs font-sans text-[#ffdfaf]/80 mt-1">
          Share this digital invitation with your beloved family and friends
        </p>
        <MandapDivider />

        {/* Share Action Card */}
        <div className="mandap-card-bg rounded-3xl p-6 border border-[#f2c06e]/30 shadow-xl mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* WhatsApp Share Button */}
            <button
              onClick={handleWhatsAppShare}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-[#fdf4e4] font-sans font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md group"
            >
              {/* WhatsApp Icon SVG */}
              <svg className="w-4 h-4 text-[#25D366] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 2C6.516 2 2.031 6.484 2.031 12C2.031 13.766 2.484 15.422 3.281 16.891L2 22L7.266 20.734C8.703 21.516 10.328 21.969 12.031 21.969C17.547 21.969 22.031 17.484 22.031 12C22.031 6.484 17.547 2 12.031 2ZM17.156 16.422C16.938 17.031 16.063 17.563 15.391 17.656C14.938 17.719 14.344 17.766 12.359 16.938C9.828 15.891 8.188 13.313 8.063 13.141C7.938 12.969 7.031 11.766 7.031 10.516C7.031 9.266 7.672 8.656 7.922 8.391C8.172 8.125 8.469 8.063 8.688 8.063C8.844 8.063 8.984 8.063 9.109 8.078C9.359 8.094 9.484 8.125 9.641 8.5C9.844 8.984 10.328 10.188 10.391 10.313C10.453 10.438 10.516 10.594 10.422 10.766C10.328 10.938 10.266 11.031 10.141 11.172C10.016 11.313 9.875 11.484 9.766 11.594C9.641 11.719 9.516 11.859 9.656 12.094C9.797 12.328 10.281 13.125 11 13.766C11.938 14.594 12.703 14.859 12.938 14.984C13.172 15.109 13.313 15.078 13.453 14.922C13.594 14.766 14.047 14.234 14.219 13.984C14.391 13.734 14.563 13.781 14.797 13.859C15.031 13.938 16.297 14.563 16.547 14.688C16.797 14.813 16.969 14.875 17.031 14.984C17.094 15.094 17.094 15.656 16.875 16.266L17.156 16.422Z" />
              </svg>
              <span>WhatsApp</span>
            </button>

            {/* Instagram Share Button */}
            <button
              onClick={handleInstagramShare}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#E1306C]/20 hover:bg-[#E1306C]/30 border border-[#E1306C]/50 text-[#fdf4e4] font-sans font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md group"
            >
              <Instagram className="w-4 h-4 text-[#E1306C] shrink-0" />
              <span>{igCopied ? 'Caption Copied!' : 'Instagram'}</span>
            </button>

            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border text-xs font-sans font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md ${
                copied
                  ? 'bg-[#f2c06e] border-[#f2c06e] text-[#3b0407]'
                  : 'bg-[#f2c06e]/15 hover:bg-[#f2c06e]/25 border-[#f2c06e]/40 text-[#fdf4e4]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#3b0407]" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#f2c06e]" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          {/* Quick status toast */}
          {copied && (
            <div className="mt-3.5 p-2 rounded-xl bg-[#f2c06e]/20 border border-[#f2c06e] text-center text-[11px] font-sans text-[#fdf4e4] animate-in fade-in">
              ✓ Invitation URL copied to clipboard! Ready to paste and share.
            </div>
          )}

          {igCopied && (
            <div className="mt-3.5 p-2 rounded-xl bg-[#E1306C]/20 border border-[#E1306C] text-center text-[11px] font-sans text-[#fdf4e4] animate-in fade-in">
              ✓ Instagram story caption & link copied to clipboard!
            </div>
          )}

          {/* Mobile Native Share Trigger (if supported) */}
          <div className="mt-4 pt-3 border-t border-[#f2c06e]/20">
            <button
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 text-xs font-sans text-[#ffdfaf]/80 hover:text-[#f2c06e] transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#f2c06e]" />
              <span>More sharing options</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
