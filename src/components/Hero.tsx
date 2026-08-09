import React from 'react';
import { Coffee, Smartphone, QrCode, Sparkles, Clock, Wifi, Star, ArrowRight, ShieldCheck, Utensils } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenTableModal: () => void;
  onOpenReservation: () => void;
  currentTable: string;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreMenu,
  onOpenTableModal,
  onOpenReservation,
  currentTable,
}) => {
  return (
    <div className="relative overflow-hidden bg-[#0F0E0C] text-[#E5E5E5] py-12 lg:py-20 border-b border-[#2A2824]">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                Artisanal Coffee & Gourmet Bistro
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-ping"></span>
                WhatsApp Direct Ordering: {CAFE_CONFIG.whatsAppNumber}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif italic tracking-tight leading-tight text-[#E5E5E5]">
              Sip the Craft, <br />
              <span className="text-[#C5A059] not-italic">
                Savor the Vibe.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#8E8A82] max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Welcome to <strong className="text-[#C5A059] font-semibold">{CAFE_CONFIG.name}</strong>. Enjoy over 70+ handcrafted coffees, woodfired pizzas, creamy pastas, sizzling combos, and fresh desserts. Order directly from your table via WhatsApp!
            </p>

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="bg-[#1A1815] border border-[#2A2824] p-3 flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[#6B665E] uppercase font-bold tracking-wider">WhatsApp</p>
                  <p className="text-xs font-bold text-[#E5E5E5]">Table Order</p>
                </div>
              </div>

              <div className="bg-[#1A1815] border border-[#2A2824] p-3 flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[#6B665E] uppercase font-bold tracking-wider">Instant UPI</p>
                  <p className="text-xs font-bold font-mono text-[#C5A059]">{CAFE_CONFIG.paymentUpiVpa}</p>
                </div>
              </div>

              <div className="bg-[#1A1815] border border-[#2A2824] p-3 flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[#6B665E] uppercase font-bold tracking-wider">Hours</p>
                  <p className="text-xs font-bold text-[#E5E5E5]">8 AM – 11 PM</p>
                </div>
              </div>

              <div className="bg-[#1A1815] border border-[#2A2824] p-3 flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Wifi className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[#6B665E] uppercase font-bold tracking-wider">Free Wi-Fi</p>
                  <p className="text-xs font-bold text-[#E5E5E5]">High Speed</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onExploreMenu}
                className="px-6 py-3.5 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-bold text-sm shadow-xl transition-transform active:scale-95 flex items-center gap-2"
              >
                <Utensils className="w-4 h-4" />
                Explore 70+ Item Menu
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenTableModal}
                className="px-5 py-3.5 bg-[#1A1815] hover:bg-[#25221E] text-[#C5A059] font-bold text-sm border border-[#3A3732] transition-colors flex items-center gap-2 font-mono"
              >
                <QrCode className="w-4 h-4 text-[#C5A059]" />
                Select Table ({currentTable})
              </button>

              <button
                onClick={onOpenReservation}
                className="px-5 py-3.5 bg-[#161512] hover:bg-[#1A1815] text-[#8E8A82] hover:text-[#E5E5E5] font-semibold text-sm border border-[#2A2824] transition-colors"
              >
                Reserve Table
              </button>
            </div>

          </div>

          {/* Right Visual Image & Live Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Card Container */}
              <div className="relative bg-[#161512] border border-[#2A2824] p-4 shadow-2xl overflow-hidden">
                
                {/* Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden mb-4 border border-[#2A2824]">
                  <img
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
                    alt="Brijesh Cafe Ambience"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0C] via-transparent to-transparent"></div>

                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <span className="bg-[#0F0E0C]/90 text-[#C5A059] text-xs px-2.5 py-1 border border-[#3A3732] flex items-center gap-1 font-medium">
                      <Star className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
                      4.9 (500+ Reviews)
                    </span>
                    <span className="bg-[#25D366]/20 text-[#25D366] text-xs px-2.5 py-1 border border-[#25D366]/40 font-medium">
                      Live Table Ordering Active
                    </span>
                  </div>
                </div>

                {/* Live Ordering Info Box */}
                <div className="bg-[#0F0E0C] p-3 border border-[#2A2824] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8E8A82] flex items-center gap-1">
                      <Smartphone className="w-3.5 h-3.5 text-[#C5A059]" /> WhatsApp Direct Order:
                    </span>
                    <span className="font-mono text-[#C5A059] font-bold">8433600283</span>
                  </div>

                  <div className="flex items-center justify-between text-xs border-t border-[#2A2824] pt-2">
                    <span className="text-[#8E8A82] flex items-center gap-1">
                      💳 Accepted UPI (GPay/PhonePe):
                    </span>
                    <span className="font-mono text-[#25D366] font-bold">{CAFE_CONFIG.paymentUpiVpa}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
