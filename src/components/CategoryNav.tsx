import React from 'react';
import { CATEGORIES } from '../data/menuData';
import { CategoryType } from '../types';
import { SUB_CATEGORIES_MAP } from '../utils/subCategoryMatcher';
import { 
  Coffee, CupSoda, Bean, Milk, GlassWater, Sandwich, Beef, 
  Package, CookingPot, Pizza, Popcorn, Cake, Croissant, Egg, 
  Sparkles, Gift, Utensils, Filter
} from 'lucide-react';

interface CategoryNavProps {
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  selectedSubCategory: string;
  onSelectSubCategory: (subCategory: string) => void;
  categoryCounts: Record<CategoryType | 'All', number>;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedSubCategory,
  onSelectSubCategory,
  categoryCounts,
}) => {
  // Helper icon renderer
  const getCategoryIcon = (id: CategoryType) => {
    const className = "w-4 h-4 shrink-0";
    switch (id) {
      case 'Hot Coffee': return <Coffee className={className} />;
      case 'Cold Coffee': return <CupSoda className={className} />;
      case 'Tea': return <Bean className={className} />;
      case 'Milkshakes': return <Milk className={className} />;
      case 'Mocktails & Refreshers': return <GlassWater className={className} />;
      case 'Sandwiches': return <Sandwich className={className} />;
      case 'Burgers': return <Beef className={className} />;
      case 'Wraps': return <Package className={className} />;
      case 'Pasta': return <CookingPot className={className} />;
      case 'Pizza': return <Pizza className={className} />;
      case 'Sides': return <Popcorn className={className} />;
      case 'Desserts': return <Cake className={className} />;
      case 'Bakery': return <Croissant className={className} />;
      case 'Breakfast': return <Egg className={className} />;
      case 'Signature Specials': return <Sparkles className={className} />;
      case 'Combo Offers': return <Gift className={className} />;
      default: return <Utensils className={className} />;
    }
  };

  const currentSubCategories = SUB_CATEGORIES_MAP[selectedCategory] || [];

  return (
    <div className="sticky top-[69px] z-30 bg-[#161512]/95 backdrop-blur-md border-b border-[#2A2824] py-2.5 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
        
        {/* Main Category Horizontal Scroll bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-0.5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  onSelectSubCategory('All');
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 shrink-0 border ${
                  isSelected
                    ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-lg font-bold'
                    : 'bg-[#1A1815] hover:bg-[#25221E] text-[#8E8A82] border-[#2A2824] hover:text-[#E5E5E5]'
                }`}
              >
                <span className={isSelected ? 'text-black' : 'text-[#C5A059]'}>
                  {getCategoryIcon(cat.id)}
                </span>
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.2 text-[10px] font-mono font-bold ${
                    isSelected ? 'bg-black/20 text-black' : 'bg-[#12110E] text-[#C5A059] border border-[#2A2824]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Sub-Category Specific Pills Row */}
        {currentSubCategories.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth pt-1.5 border-t border-[#2A2824]/60">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#C5A059]" /> Specific Options:
            </span>
            {currentSubCategories.map((sub) => {
              const isSubSelected =
                selectedSubCategory === sub.label ||
                (selectedSubCategory === 'All' && sub.label.startsWith('All '));

              return (
                <button
                  key={sub.label}
                  onClick={() => onSelectSubCategory(sub.label)}
                  className={`px-3 py-1 text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 border ${
                    isSubSelected
                      ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059] font-bold shadow-sm'
                      : 'bg-[#12110E] hover:bg-[#1A1815] text-[#8E8A82] border-[#2A2824] hover:text-[#E5E5E5]'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

