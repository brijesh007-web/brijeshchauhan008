import React from 'react';
import { MenuItem } from '../types';
import { Plus, Minus, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  quantityInCart: number;
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  isAdmin?: boolean;
  onToggleSoldOut?: (itemId: string) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  quantityInCart,
  onAddToCart,
  onRemoveFromCart,
  isAdmin = false,
  onToggleSoldOut,
}) => {
  const isSoldOut = !!item.isSoldOut;

  return (
    <div className={`group relative bg-[#1A1815] border transition-all duration-300 hover:shadow-2xl flex flex-col justify-between ${
      isSoldOut ? 'border-red-900/50 opacity-90' : item.isSpecial ? 'border-[#C5A059]/80' : 'border-[#2A2824] hover:border-[#C5A059]/60'
    }`}>
      
      {/* Top Image Container */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-[#0F0E0C]">
        <img
          src={item.image}
          alt={item.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isSoldOut ? 'grayscale opacity-50' : 'group-hover:scale-110'
          }`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815] via-transparent to-transparent"></div>

        {/* SOLD OUT Overlay Banner */}
        {isSoldOut && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-2 text-center">
            <div className="bg-red-600 text-white border border-red-400 px-3 py-1 text-xs font-black uppercase tracking-widest shadow-2xl flex items-center gap-1.5 animate-pulse">
              <AlertTriangle className="w-4 h-4 text-white" /> SOLD OUT
            </div>
          </div>
        )}

        {/* Admin Quick Sold Out Switch Button overlay on card image */}
        {isAdmin && onToggleSoldOut && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSoldOut(item.id);
            }}
            className={`absolute top-2 right-2 z-10 px-2 py-1 text-[10px] font-black uppercase tracking-wider border shadow-xl flex items-center gap-1 transition-transform active:scale-95 ${
              isSoldOut
                ? 'bg-red-600 hover:bg-red-500 text-white border-white'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-white'
            }`}
            title="Click to toggle Sold Out status"
          >
            <ShieldCheck className="w-3 h-3" />
            {isSoldOut ? 'Mark Available' : 'Mark Sold Out'}
          </button>
        )}

        {/* Veg / Non-Veg Indicator Badge */}
        <div className="absolute top-2.5 left-2.5 bg-[#0F0E0C]/90 backdrop-blur-md px-2 py-1 border border-[#2A2824] flex items-center gap-1.5 shadow-md">
          <div className={`w-3.5 h-3.5 border flex items-center justify-center p-0.5 ${
            item.isVeg ? 'border-emerald-500' : 'border-red-500'
          }`}>
            <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
          </div>
          <span className={`text-[10px] font-bold ${item.isVeg ? 'text-emerald-400' : 'text-red-400'}`}>
            {item.isVeg ? 'VEG' : 'NON-VEG'}
          </span>
        </div>

        {/* Special / Popular Tag (if not sold out, or positioned left) */}
        {!isAdmin && (item.isPopular || item.isSpecial || item.isCombo) && (
          <div className="absolute top-2.5 right-2.5">
            {item.isSpecial ? (
              <span className="bg-[#C5A059] text-black text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider flex items-center gap-1 shadow-md">
                <Sparkles className="w-3 h-3" /> Special
              </span>
            ) : item.isCombo ? (
              <span className="bg-purple-950/90 text-purple-300 border border-purple-700/50 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider shadow-md">
                Combo Offer
              </span>
            ) : (
              <span className="bg-[#0F0E0C]/90 text-[#C5A059] text-[10px] font-bold px-2 py-0.5 border border-[#C5A059]/40 shadow-md">
                ⭐ Bestseller
              </span>
            )}
          </div>
        )}

        {/* Price Tag Overlay */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className="text-lg font-bold text-[#C5A059] bg-[#0F0E0C]/90 backdrop-blur-md px-2.5 py-0.5 border border-[#3A3732] shadow-md font-mono">
            ₹{item.price}
          </span>
        </div>
      </div>

      {/* Item Body Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className={`text-base font-bold font-serif italic transition-colors leading-snug ${
              isSoldOut ? 'text-[#8E8A82] line-through' : 'text-[#E5E5E5] group-hover:text-[#C5A059]'
            }`}>
              {item.name}
            </h3>
          </div>

          <p className="text-xs text-[#8E8A82] font-light line-clamp-2 mt-1 leading-relaxed">
            {item.description}
          </p>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {item.tags.map((t, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 bg-[#12110E] text-[#6B665E] font-medium border border-[#2A2824]"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="pt-2 border-t border-[#2A2824] flex items-center justify-between gap-2">
          <span className="text-[11px] text-[#6B665E] font-medium truncate">
            Category: <strong className="text-[#8E8A82]">{item.category}</strong>
          </span>

          {isSoldOut ? (
            <div className="px-3 py-1.5 bg-red-950/40 border border-red-800/80 text-red-400 font-bold text-xs cursor-not-allowed flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Sold Out
            </div>
          ) : quantityInCart > 0 ? (
            <div className="flex items-center bg-[#C5A059] p-0.5 shadow-md">
              <button
                onClick={() => onRemoveFromCart(item)}
                className="w-7 h-7 bg-[#C5A059] text-black hover:bg-[#D6B26A] flex items-center justify-center font-bold transition-colors"
                title="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-3 font-mono font-bold text-black text-sm">
                {quantityInCart}
              </span>
              <button
                onClick={() => onAddToCart(item)}
                className="w-7 h-7 bg-[#C5A059] text-black hover:bg-[#D6B26A] flex items-center justify-center font-bold transition-colors"
                title="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onAddToCart(item)}
              className="px-3.5 py-1.5 bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#C5A059] hover:text-black font-bold text-xs border border-[#C5A059] transition-all duration-200 flex items-center gap-1 active:scale-95 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
