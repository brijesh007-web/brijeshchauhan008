import React, { useState } from 'react';
import { MenuItem } from '../types';
import { X, Search, ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw, LogOut, SlidersHorizontal } from 'lucide-react';

interface AdminManageModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  soldOutItemIds: string[];
  onToggleSoldOut: (itemId: string) => void;
  onResetAllAvailable: () => void;
  onLogout: () => void;
}

export const AdminManageModal: React.FC<AdminManageModalProps> = ({
  isOpen,
  onClose,
  menuItems,
  soldOutItemIds,
  onToggleSoldOut,
  onResetAllAvailable,
  onLogout,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'soldOut' | 'available'>('all');

  if (!isOpen) return null;

  const soldOutSet = new Set(soldOutItemIds);

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const isSoldOut = soldOutSet.has(item.id);

    if (filterMode === 'soldOut') return matchesSearch && isSoldOut;
    if (filterMode === 'available') return matchesSearch && !isSoldOut;
    return matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#12110E] border border-[#C5A059] max-w-3xl w-full h-[85vh] flex flex-col shadow-2xl relative overflow-hidden">
        
        {/* Top Header */}
        <div className="p-4 bg-[#1A1815] border-b border-[#2A2824] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#C5A059] text-black font-bold flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-[#C5A059] leading-tight">Admin Menu Manager</h2>
              <p className="text-[11px] text-[#8E8A82]">
                Logged in as Admin • <strong className="text-red-400">{soldOutItemIds.length}</strong> items marked Sold Out
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onLogout}
              className="px-2.5 py-1.5 bg-red-950/60 border border-red-800 text-red-300 hover:bg-red-900 font-bold text-xs flex items-center gap-1 transition-colors"
              title="Logout from Admin"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#8E8A82] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="p-4 bg-[#12110E] border-b border-[#2A2824] space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8E8A82] absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search menu items or categories..."
                className="w-full bg-[#1A1815] border border-[#3A3732] pl-9 pr-3 py-2 text-xs text-white placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex gap-1.5 text-xs font-bold shrink-0">
              <button
                onClick={() => setFilterMode('all')}
                className={`px-3 py-2 border transition-all ${
                  filterMode === 'all'
                    ? 'bg-[#C5A059] text-black border-[#C5A059]'
                    : 'bg-[#1A1815] text-[#8E8A82] border-[#2A2824] hover:bg-[#25221E]'
                }`}
              >
                All ({menuItems.length})
              </button>
              <button
                onClick={() => setFilterMode('soldOut')}
                className={`px-3 py-2 border transition-all flex items-center gap-1 ${
                  filterMode === 'soldOut'
                    ? 'bg-red-600 text-white border-red-500'
                    : 'bg-[#1A1815] text-red-400 border-[#2A2824] hover:bg-[#25221E]'
                }`}
              >
                Sold Out ({soldOutItemIds.length})
              </button>
              <button
                onClick={() => setFilterMode('available')}
                className={`px-3 py-2 border transition-all ${
                  filterMode === 'available'
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-[#1A1815] text-emerald-400 border-[#2A2824] hover:bg-[#25221E]'
                }`}
              >
                Available ({menuItems.length - soldOutItemIds.length})
              </button>
            </div>
          </div>

          {soldOutItemIds.length > 0 && (
            <div className="flex justify-between items-center text-xs">
              <span className="text-amber-400 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Regular customers cannot add sold out items to cart.
              </span>
              <button
                onClick={onResetAllAvailable}
                className="text-xs text-[#C5A059] hover:underline font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Mark All Items Available
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-[#8E8A82] space-y-2">
              <SlidersHorizontal className="w-8 h-8 text-[#6B665E] mx-auto" />
              <p className="text-sm font-semibold">No items match your search or filter.</p>
            </div>
          ) : (
            filteredItems.map((item) => {
              const isSoldOut = soldOutSet.has(item.id);

              return (
                <div
                  key={item.id}
                  className={`p-3 border flex items-center justify-between gap-3 transition-colors ${
                    isSoldOut
                      ? 'bg-red-950/20 border-red-900/50'
                      : 'bg-[#1A1815] border-[#2A2824] hover:border-[#3A3732]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`w-12 h-12 object-cover border border-[#3A3732] ${isSoldOut ? 'opacity-40 grayscale' : ''}`}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                        <h4 className="text-sm font-bold text-[#E5E5E5]">{item.name}</h4>
                        <span className="text-xs font-mono font-bold text-[#C5A059]">₹{item.price}</span>
                      </div>
                      <p className="text-[11px] text-[#8E8A82]">Category: {item.category}</p>
                    </div>
                  </div>

                  {/* Toggle Button */}
                  <button
                    onClick={() => onToggleSoldOut(item.id)}
                    className={`px-3 py-1.5 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                      isSoldOut
                        ? 'bg-red-600 hover:bg-red-500 text-white'
                        : 'bg-emerald-600/20 hover:bg-emerald-600 hover:text-white text-emerald-400 border border-emerald-600/50'
                    }`}
                  >
                    {isSoldOut ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" /> Sold Out
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Available
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#1A1815] border-t border-[#2A2824] text-center text-[11px] text-[#8E8A82] shrink-0">
          Changes take effect instantly on the digital menu for all customers.
        </div>

      </div>
    </div>
  );
};
