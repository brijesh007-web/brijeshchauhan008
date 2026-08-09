import React from 'react';
import { GALLERY_IMAGES } from '../data/menuData';
import { CAFE_CONFIG } from '../config/cafeConfig';
import { Coffee, Heart, Award, Sparkles, Wifi } from 'lucide-react';

export const AboutAndGallery: React.FC = () => {
  return (
    <section id="about" className="py-12 bg-[#0F0E0C] border-b border-[#2A2824] text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5">
              <Coffee className="w-4 h-4" /> Welcome to {CAFE_CONFIG.name}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif italic text-[#C5A059] leading-tight">
              Crafting Coffee Moments & Good Times Since Day One
            </h2>
            <p className="text-[#8E8A82] text-xs sm:text-sm leading-relaxed font-light">
              At <strong>{CAFE_CONFIG.name}</strong>, coffee is more than just a drink—it's an art form. We source 100% Arabica coffee beans roasted locally to perfection. Whether you are catching up with friends, working remotely on our high-speed Wi-Fi, or enjoying a cozy quiet evening, we offer the warmest ambience and a full 70+ item gourmet menu.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-[#161512] p-3 border border-[#2A2824] text-center">
                <p className="text-xl font-bold text-[#C5A059] font-serif">100%</p>
                <p className="text-[10px] text-[#8E8A82] uppercase font-medium">Arabica Beans</p>
              </div>

              <div className="bg-[#161512] p-3 border border-[#2A2824] text-center">
                <p className="text-xl font-bold text-[#C5A059] font-serif">70+</p>
                <p className="text-[10px] text-[#8E8A82] uppercase font-medium">Menu Items</p>
              </div>

              <div className="bg-[#161512] p-3 border border-[#2A2824] text-center">
                <p className="text-xl font-bold text-[#C5A059] font-serif">4.9 ★</p>
                <p className="text-[10px] text-[#8E8A82] uppercase font-medium">Customer Rating</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80"
              alt="Cafe Interior"
              className="h-52 w-full object-cover border border-[#2A2824] shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
              alt="Barista Espresso"
              className="h-52 w-full object-cover border border-[#2A2824] shadow-lg mt-4"
            />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="pt-6 border-t border-[#2A2824] space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C5A059]">
              Visual Moments
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif italic text-[#C5A059]">
              Café Gallery & Ambience
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {GALLERY_IMAGES.map((img, idx) => (
              <div
                key={idx}
                className="group relative h-40 overflow-hidden border border-[#2A2824] bg-[#161512]"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end">
                  <p className="text-[11px] font-bold text-[#C5A059] truncate">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
