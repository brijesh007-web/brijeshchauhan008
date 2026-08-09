import React from 'react';
import { CAFE_CONFIG } from '../config/cafeConfig';
import { Coffee, Heart, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F0E0C] text-[#8E8A82] text-xs border-t border-[#2A2824] pt-10 pb-20 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#C5A059] text-black flex items-center justify-center font-bold">
                <Coffee className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-serif italic text-[#C5A059]">{CAFE_CONFIG.name}</h3>
            </div>
            <p className="text-[#8E8A82] font-light leading-relaxed">
              {CAFE_CONFIG.tagline}. Serving 70+ handcrafted coffees, woodfired pizzas, creamy pasta & desserts.
            </p>
          </div>

          {/* Contact Numbers */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">Contact & Orders</h4>
            <p className="font-mono text-[#E5E5E5]">WhatsApp Order: <strong className="text-[#25D366]">{CAFE_CONFIG.whatsAppNumber}</strong></p>
            <p className="font-mono text-[#E5E5E5]">UPI Payment: <strong className="text-[#C5A059]">{CAFE_CONFIG.paymentUpiPhone}</strong></p>
            <p className="text-[#8E8A82]">{CAFE_CONFIG.hours}</p>
          </div>

          {/* Features */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">Café Amenities</h4>
            <p>• High-Speed Free Wi-Fi</p>
            <p>• Table QR Code WhatsApp Orders</p>
            <p>• Instant UPI (GPay/PhonePe/Paytm)</p>
            <p>• Dine In, Takeaway & Home Delivery</p>
          </div>

          {/* Social */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">Connect With Us</h4>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={CAFE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1A1815] border border-[#2A2824] hover:border-[#C5A059] text-[#C5A059] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span className="font-mono text-xs font-bold">{CAFE_CONFIG.socialLinks.instagramHandle}</span>
              </a>
              <a
                href={CAFE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1A1815] border border-[#2A2824] hover:border-[#C5A059] text-[#C5A059] hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4 shrink-0" />
                <span className="text-xs font-medium">Brijesh Cafe</span>
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-[#2A2824] pt-6 text-center text-[11px] text-[#6B665E] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 {CAFE_CONFIG.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-[#C5A059] fill-[#C5A059]" /> for coffee lovers everywhere.
          </p>
        </div>

      </div>
    </footer>
  );
};
