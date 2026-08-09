import React, { useState } from 'react';
import { Coffee, ShoppingBag, MapPin, Phone, Search, Sparkles, Filter, Table, Menu as MenuIcon, X, ShieldCheck, Lock } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

interface HeaderProps {
  cartItemCount: number;
  cartTotal: number;
  currentTable: string;
  onOpenCart: () => void;
  onOpenTableModal: () => void;
  onOpenReservation: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  vegOnlyFilter: boolean;
  onToggleVegOnly: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isAdminLoggedIn?: boolean;
  onOpenAdminLogin?: () => void;
  onOpenAdminManage?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItemCount,
  cartTotal,
  currentTable,
  onOpenCart,
  onOpenTableModal,
  onOpenReservation,
  searchQuery,
  onSearchChange,
  vegOnlyFilter,
  onToggleVegOnly,
  activeSection,
  onNavigate,
  isAdminLoggedIn,
  onOpenAdminLogin,
  onOpenAdminManage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'specials', label: 'Specials & Combos' },
    { id: 'reservation', label: 'Book Table' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'reservation') {
      onOpenReservation();
    } else {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#161512]/95 backdrop-blur-md text-[#E5E5E5] border-b border-[#2A2824] shadow-2xl transition-all">
      {/* Top Banner Bar */}
      <div className="bg-[#0F0E0C] text-[#8E8A82] text-xs py-1.5 px-4 border-b border-[#2A2824]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Open Now: {CAFE_CONFIG.hours}
            </span>
            <span className="hidden sm:inline-block text-[#3A3732]">|</span>
            <span className="hidden sm:flex items-center gap-1 text-[#8E8A82]">
              <MapPin className="w-3 h-3 text-[#C5A059]" />
              Free Wi-Fi Available
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Admin Portal Button */}
            {isAdminLoggedIn ? (
              <button
                onClick={onOpenAdminManage}
                className="flex items-center gap-1 text-xs font-bold text-amber-300 bg-amber-950/70 border border-amber-500/60 px-2.5 py-0.5 animate-pulse"
                title="Manage Sold Out items"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                Admin Mode Active (Edit Items)
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="flex items-center gap-1 text-xs font-semibold text-[#8E8A82] hover:text-[#C5A059] transition-colors bg-[#1A1815] border border-[#2A2824] px-2 py-0.5"
                title="Admin Login for Sold Out editing"
              >
                <Lock className="w-3 h-3 text-[#C5A059]" />
                Admin Login
              </button>
            )}

            <a 
              href={`https://wa.me/91${CAFE_CONFIG.whatsAppNumber}`}
              target="_blank" 
              rel="noreferrer"
              className="hover:opacity-90 transition-opacity flex items-center gap-1 text-xs font-semibold text-[#25D366] bg-[#25D366]/10 px-2.5 py-0.5 rounded border border-[#25D366]/30"
            >
              <Phone className="w-3 h-3" /> WhatsApp Order: {CAFE_CONFIG.whatsAppNumber}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-3">

          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-sm bg-[#C5A059]/10 border border-[#C5A059] flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-all">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold font-serif italic text-[#C5A059] leading-tight tracking-tight">
                BRIJESH CAFE
              </h1>
              <p className="text-[10px] tracking-[0.2em] text-[#6B665E] uppercase font-medium -mt-1">
                Artisanal Café
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  activeSection === link.id ? 'text-[#C5A059] font-bold border-b border-[#C5A059] pb-0.5' : 'text-[#8E8A82]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Tools & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Table Badge Selector */}
            <button
              onClick={onOpenTableModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A1815] hover:bg-[#25221E] border border-[#3A3732] text-xs text-[#C5A059] transition-colors font-mono"
              title="Select Table Number"
            >
              <Table className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="font-bold">{currentTable}</span>
            </button>

            {/* Veg Toggle */}
            <button
              onClick={onToggleVegOnly}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold transition-all border ${
                vegOnlyFilter
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-600/50'
                  : 'bg-[#1A1815] text-[#8E8A82] border-[#2A2824] hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${vegOnlyFilter ? 'bg-emerald-400' : 'bg-[#6B665E]'}`}></span>
              Veg Only
            </button>

            {/* Search Toggle */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-[#12110E] border border-[#3A3732] px-2.5 py-1">
                  <Search className="w-4 h-4 text-[#C5A059] mr-1.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search coffee, burger, pasta..."
                    className="w-32 sm:w-48 bg-transparent text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none"
                    autoFocus
                  />
                  <button onClick={() => setShowSearchInput(false)} className="text-[#6B665E] hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearchInput(true)}
                  className="p-2 bg-[#1A1815] hover:bg-[#25221E] text-[#C5A059] border border-[#2A2824] transition-colors"
                  title="Search Menu"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-1.5 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-bold text-xs transition-all active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-black" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-black text-[#C5A059] text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-[#C5A059]">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-bold font-mono">
                ₹{cartTotal.toFixed(0)}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 bg-[#1A1815] text-[#C5A059] border border-[#2A2824]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161512] border-b border-[#2A2824] px-4 pt-2 pb-4 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-[#2A2824]">
            <button
              onClick={onToggleVegOnly}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold ${
                vegOnlyFilter ? 'bg-emerald-950 text-emerald-300 border border-emerald-600' : 'bg-[#1A1815] text-[#8E8A82]'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${vegOnlyFilter ? 'bg-emerald-400' : 'bg-[#6B665E]'}`}></span>
              Filter Veg Only
            </button>

            <button
              onClick={() => {
                onOpenTableModal();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A1815] text-[#C5A059] text-xs border border-[#3A3732] font-mono"
            >
              <Table className="w-3.5 h-3.5" />
              {currentTable}
            </button>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="block w-full text-left px-3 py-2 text-sm font-medium text-[#E5E5E5] hover:bg-[#1A1815] hover:text-[#C5A059] transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
