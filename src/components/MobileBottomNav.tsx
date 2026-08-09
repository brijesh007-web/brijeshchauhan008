import React from 'react';
import { Utensils, Table, ShoppingBag, Calendar, Home } from 'lucide-react';

interface MobileBottomNavProps {
  cartItemCount: number;
  cartTotal: number;
  currentTable: string;
  onOpenCart: () => void;
  onOpenTableModal: () => void;
  onOpenReservation: () => void;
  onNavigateMenu: () => void;
  onNavigateHome: () => void;
  activeSection: string;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cartItemCount,
  cartTotal,
  currentTable,
  onOpenCart,
  onOpenTableModal,
  onOpenReservation,
  onNavigateMenu,
  onNavigateHome,
  activeSection,
}) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#161512]/95 backdrop-blur-md border-t border-[#2A2824] px-3 py-2 text-[#E5E5E5] shadow-2xl">
      <div className="flex items-center justify-around">
        
        <button
          onClick={onNavigateHome}
          className={`flex flex-col items-center gap-1 text-[11px] font-medium ${
            activeSection === 'home' ? 'text-[#C5A059] font-bold' : 'text-[#8E8A82]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={onNavigateMenu}
          className={`flex flex-col items-center gap-1 text-[11px] font-medium ${
            activeSection === 'menu' ? 'text-[#C5A059] font-bold' : 'text-[#8E8A82]'
          }`}
        >
          <Utensils className="w-5 h-5" />
          <span>Menu</span>
        </button>

        <button
          onClick={onOpenTableModal}
          className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#8E8A82]"
        >
          <Table className="w-5 h-5 text-[#C5A059]" />
          <span className="text-[10px] font-mono text-[#C5A059] font-bold">{currentTable}</span>
        </button>

        <button
          onClick={onOpenReservation}
          className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#8E8A82]"
        >
          <Calendar className="w-5 h-5" />
          <span>Reserve</span>
        </button>

        {/* Big Floating Cart Button */}
        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-1.5 px-3.5 py-2 bg-[#C5A059] text-black font-bold text-xs shadow-lg active:scale-95"
        >
          <ShoppingBag className="w-4 h-4 text-black" />
          <span>Basket</span>
          {cartItemCount > 0 && (
            <span className="bg-black text-[#C5A059] text-[10px] font-mono px-1.5 py-0.2 font-bold">
              {cartItemCount}
            </span>
          )}
        </button>

      </div>
    </div>
  );
};
