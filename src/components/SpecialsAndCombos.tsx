import React from 'react';
import { MenuItem } from '../types';
import { MenuItemCard } from './MenuItemCard';
import { Sparkles, Gift, ArrowRight } from 'lucide-react';

interface SpecialsAndCombosProps {
  specials: MenuItem[];
  combos: MenuItem[];
  cartItemsMap: Record<string, number>;
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  onExploreFullMenu: () => void;
  isAdmin?: boolean;
  onToggleSoldOut?: (itemId: string) => void;
}

export const SpecialsAndCombos: React.FC<SpecialsAndCombosProps> = ({
  specials,
  combos,
  cartItemsMap,
  onAddToCart,
  onRemoveFromCart,
  onExploreFullMenu,
  isAdmin,
  onToggleSoldOut,
}) => {
  return (
    <section id="specials" className="py-12 bg-[#0F0E0C] border-b border-[#2A2824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Today's Signature Specials Header */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4" /> Chef's Recommendations
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif italic text-[#C5A059]">
                Today's Signature Specials ⭐
              </h2>
              <p className="text-[#8E8A82] text-xs sm:text-sm mt-1 max-w-xl">
                Exclusive house coffee blends, artisan sourdough pizzas, and gourmet creations crafted fresh daily.
              </p>
            </div>

            <button
              onClick={onExploreFullMenu}
              className="text-[#C5A059] hover:text-white font-bold text-xs flex items-center gap-1 bg-[#1A1815] px-3.5 py-2 border border-[#2A2824] self-start md:self-auto"
            >
              View All Categories <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {specials.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                quantityInCart={cartItemsMap[item.id] || 0}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                isAdmin={isAdmin}
                onToggleSoldOut={onToggleSoldOut}
              />
            ))}
          </div>
        </div>

        {/* Combo Offers Header */}
        <div className="pt-6 border-t border-[#2A2824]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400 flex items-center gap-1.5 mb-1">
                <Gift className="w-4 h-4" /> Super Saver Meal Bundles
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif italic text-[#C5A059]">
                Combo Deals & Offers 🎉
              </h2>
              <p className="text-[#8E8A82] text-xs sm:text-sm mt-1 max-w-xl">
                Get more value! Pair your favorite coffees, sides, pasta, and desserts for maximum savings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {combos.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                quantityInCart={cartItemsMap[item.id] || 0}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                isAdmin={isAdmin}
                onToggleSoldOut={onToggleSoldOut}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
