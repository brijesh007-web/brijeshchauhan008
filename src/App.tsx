import React, { useState, useMemo, useEffect } from 'react';
import { MENU_ITEMS, CATEGORIES } from './data/menuData';
import { MenuItem, CartItem, OrderType, PaymentMethod, OrderDetails, CategoryType } from './types';
import { CAFE_CONFIG, buildWhatsAppOrderMessage, getWhatsAppDirectUrl } from './config/cafeConfig';
import { matchSubCategory } from './utils/subCategoryMatcher';

// Components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryNav } from './components/CategoryNav';
import { MenuItemCard } from './components/MenuItemCard';
import { SpecialsAndCombos } from './components/SpecialsAndCombos';
import { CartDrawer } from './components/CartDrawer';
import { PaymentModal } from './components/PaymentModal';
import { BillReceiptModal } from './components/BillReceiptModal';
import { TableSelectorModal } from './components/TableSelectorModal';
import { ReservationModal } from './components/ReservationModal';
import { ReviewsSection } from './components/ReviewsSection';
import { AboutAndGallery } from './components/AboutAndGallery';
import { ContactSection } from './components/ContactSection';
import { BaristaAiModal } from './components/BaristaAiModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminManageModal } from './components/AdminManageModal';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

import { Sparkles, Coffee, Search, Utensils, MessageCircle, Bot, ShieldCheck, SlidersHorizontal, AlertTriangle, X } from 'lucide-react';

export default function App() {
  // App state
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnlyFilter, setVegOnlyFilter] = useState(false);
  const [currentTable, setCurrentTable] = useState('Table 01');

  // Admin & Sold Out state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('brijesh_cafe_admin') === 'true';
  });
  const [soldOutItemIds, setSoldOutItemIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('brijesh_cafe_sold_out');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Admin Modals
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminManageOpen, setIsAdminManageOpen] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('dine_in');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  // Modals visibility
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isBillOpen, setIsBillOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isBaristaAiOpen, setIsBaristaAiOpen] = useState(false);

  // Active Order & History
  const [currentOrder, setCurrentOrder] = useState<OrderDetails | null>(null);
  const [currentOrderId, setCurrentOrderId] = useState(`BC-${Math.floor(1000 + Math.random() * 9000)}`);
  const [activeSection, setActiveSection] = useState('home');

  // Sync Sold Out state to LocalStorage
  useEffect(() => {
    localStorage.setItem('brijesh_cafe_sold_out', JSON.stringify(soldOutItemIds));
  }, [soldOutItemIds]);

  // Sync Admin Login state to LocalStorage
  useEffect(() => {
    localStorage.setItem('brijesh_cafe_admin', isAdminLoggedIn ? 'true' : 'false');
  }, [isAdminLoggedIn]);

  // Toggle Sold Out status
  const handleToggleSoldOut = (itemId: string) => {
    setSoldOutItemIds((prev) => {
      if (prev.includes(itemId)) {
        return prev.filter((id) => id !== itemId);
      } else {
        return [...prev, itemId];
      }
    });
  };

  const handleResetAllAvailable = () => {
    setSoldOutItemIds([]);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setIsAdminManageOpen(false);
  };

  // Enhance MENU_ITEMS with isSoldOut status
  const allMenuItemsWithSoldOut = useMemo(() => {
    const soldOutSet = new Set(soldOutItemIds);
    return MENU_ITEMS.map((item) => ({
      ...item,
      isSoldOut: soldOutSet.has(item.id),
    }));
  }, [soldOutItemIds]);

  // Check URL table query param (e.g. ?table=Table%2004)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get('table');
    if (tableParam) {
      setCurrentTable(tableParam);
    }
  }, []);

  // Filtered Menu
  const filteredMenuItems = useMemo(() => {
    return allMenuItemsWithSoldOut.filter((item) => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // Sub-category specific option filter
      if (
        selectedSubCategory &&
        selectedSubCategory !== 'All' &&
        !selectedSubCategory.startsWith('All ')
      ) {
        if (!matchSubCategory(item, selectedSubCategory)) {
          return false;
        }
      }
      // Veg filter
      if (vegOnlyFilter && !item.isVeg) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesDesc = item.description?.toLowerCase().includes(query);
        const matchesTags = item.tags?.some((t) => t.toLowerCase().includes(query));
        return matchesName || matchesCategory || matchesDesc || matchesTags;
      }
      return true;
    });
  }, [allMenuItemsWithSoldOut, selectedCategory, selectedSubCategory, vegOnlyFilter, searchQuery]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    MENU_ITEMS.forEach((item) => {
      if (!vegOnlyFilter || item.isVeg) {
        counts['All'] = (counts['All'] || 0) + 1;
        counts[item.category] = (counts[item.category] || 0) + 1;
      }
    });
    return counts as Record<CategoryType | 'All', number>;
  }, [vegOnlyFilter]);

  // Map of itemId -> quantity in cart
  const cartItemsMap = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach(ci => {
      map[ci.item.id] = ci.quantity;
    });
    return map;
  }, [cartItems]);

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((acc, ci) => acc + ci.quantity, 0);
  }, [cartItems]);

  const cartSubtotal = useMemo(() => {
    return cartItems.reduce((acc, ci) => acc + ci.item.price * ci.quantity, 0);
  }, [cartItems]);

  // Add item to cart
  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (existing) {
        return prev.map(ci =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  // Remove item or decrease qty
  const handleRemoveFromCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter(ci => ci.item.id !== item.id);
      }
      return prev.map(ci =>
        ci.item.id === item.id ? { ...ci, quantity: ci.quantity - 1 } : ci
      );
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === itemId);
      if (!existing) return prev;
      const newQty = existing.quantity + delta;
      if (newQty <= 0) {
        return prev.filter(ci => ci.item.id !== itemId);
      }
      return prev.map(ci =>
        ci.item.id === itemId ? { ...ci, quantity: newQty } : ci
      );
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Build active order details object
  const buildCurrentOrderDetails = (
    paymentMethod: PaymentMethod = 'phonepe',
    paymentStatus: 'paid' | 'pending' = 'pending',
    transactionRef: string = ''
  ): OrderDetails => {
    const subtotal = cartSubtotal;
    const tax = subtotal * CAFE_CONFIG.taxRate;
    const totalAmount = subtotal + tax;

    return {
      orderId: currentOrderId,
      timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      customerName: customerName || 'Valued Guest',
      customerPhone: customerPhone || '9876543210',
      orderType,
      tableNumber: currentTable,
      deliveryAddress,
      items: cartItems,
      subtotal,
      tax,
      discount: 0,
      totalAmount,
      paymentMethod,
      paymentStatus,
      transactionRef,
      notes: specialNotes,
    };
  };

  const handleProceedToPayment = () => {
    setIsCartOpen(false);
    setIsPaymentOpen(true);
  };

  const handleViewBillReceipt = () => {
    const orderObj = buildCurrentOrderDetails();
    setCurrentOrder(orderObj);
    setIsCartOpen(false);
    setIsBillOpen(true);
  };

  // Final order submission trigger -> generates WhatsApp text & opens WhatsApp
  const handleOrderCompleted = (
    paymentMethod: PaymentMethod,
    paymentStatus: 'paid' | 'pending',
    transactionRef: string
  ) => {
    const orderObj = buildCurrentOrderDetails(paymentMethod, paymentStatus, transactionRef);
    setCurrentOrder(orderObj);
    setIsPaymentOpen(false);
    setIsBillOpen(true);

    // Format & launch WhatsApp
    const itemsFormatted = orderObj.items.map(i => ({
      name: i.item.name,
      price: i.item.price,
      quantity: i.quantity,
    }));

    const whatsappMsg = buildWhatsAppOrderMessage(
      orderObj.orderId,
      orderObj.customerName,
      orderObj.customerPhone,
      orderObj.orderType,
      orderObj.tableNumber,
      orderObj.deliveryAddress || '',
      itemsFormatted,
      orderObj.subtotal,
      orderObj.tax,
      orderObj.discount,
      orderObj.totalAmount,
      orderObj.paymentMethod,
      orderObj.paymentStatus,
      orderObj.notes
    );

    // Generate new order ID for next order
    setCurrentOrderId(`BC-${Math.floor(1000 + Math.random() * 9000)}`);

    setTimeout(() => {
      window.open(getWhatsAppDirectUrl(whatsappMsg), '_blank');
    }, 600);
  };

  const handleDirectOrder = () => {
    setIsCartOpen(false);
    handleOrderCompleted('cash', 'pending', '');
  };

  const specialsList = useMemo(() => allMenuItemsWithSoldOut.filter(i => i.isSpecial || i.category === 'Signature Specials'), [allMenuItemsWithSoldOut]);
  const combosList = useMemo(() => allMenuItemsWithSoldOut.filter(i => i.isCombo || i.category === 'Combo Offers'), [allMenuItemsWithSoldOut]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E5E5E5] font-sans selection:bg-[#C5A059] selection:text-black">
      
      {/* Header */}
      <Header
        cartItemCount={cartItemCount}
        cartTotal={cartSubtotal}
        currentTable={currentTable}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTableModal={() => setIsTableModalOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        vegOnlyFilter={vegOnlyFilter}
        onToggleVegOnly={() => setVegOnlyFilter(!vegOnlyFilter)}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onOpenAdminManage={() => setIsAdminManageOpen(true)}
      />

      {/* Admin Quick Notification Bar if Logged In */}
      {isAdminLoggedIn && (
        <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2 text-xs text-amber-300 flex flex-wrap items-center justify-between gap-2 z-30 sticky top-[72px] backdrop-blur-md">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Admin Mode Active:</strong> Logged in as <strong>brijeshchauhan008</strong>. Click "Mark Sold Out" on any card or open manager.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAdminManageOpen(true)}
              className="px-2.5 py-1 bg-[#C5A059] text-black font-extrabold rounded text-[11px] hover:bg-[#D6B26A] flex items-center gap-1 shadow-sm"
            >
              <SlidersHorizontal className="w-3 h-3" /> Manage All Items ({soldOutItemIds.length} Sold Out)
            </button>
            <button
              onClick={handleAdminLogout}
              className="px-2 py-1 bg-red-950/80 text-red-300 border border-red-800 text-[11px] font-bold hover:bg-red-900"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home">
        <Hero
          onExploreMenu={() => scrollToSection('menu')}
          onOpenTableModal={() => setIsTableModalOpen(true)}
          onOpenReservation={() => setIsReservationOpen(true)}
          currentTable={currentTable}
        />
      </section>

      {/* Category Horizontal Filter Bar */}
      <section id="menu">
        <CategoryNav
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedSubCategory={selectedSubCategory}
          onSelectSubCategory={setSelectedSubCategory}
          categoryCounts={categoryCounts}
        />

        {/* Menu Section Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          
          {/* Section Title */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2A2824] pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif italic text-[#C5A059] flex items-center gap-2">
                  <Coffee className="w-6 h-6 text-[#C5A059]" />
                  {selectedCategory === 'All' ? 'Complete Menu' : selectedCategory}
                </h2>
                
                {selectedSubCategory !== 'All' && !selectedSubCategory.startsWith('All ') && (
                  <div className="bg-[#C5A059]/15 border border-[#C5A059]/60 px-2.5 py-0.5 text-xs font-bold text-[#C5A059] flex items-center gap-1.5 shadow-sm">
                    <span>Option: {selectedSubCategory}</span>
                    <button
                      onClick={() => setSelectedSubCategory('All')}
                      className="hover:text-white transition-colors"
                      title="Clear specific option"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-xs text-[#8E8A82] mt-0.5">
                Showing {filteredMenuItems.length} delicious offerings {vegOnlyFilter ? '(Vegetarian Only)' : ''}
              </p>
            </div>

            {/* Quick Search Info */}
            {searchQuery && (
              <div className="bg-[#1A1815] border border-[#2A2824] px-3 py-1.5 rounded-xl text-xs text-[#C5A059] flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Results for "{searchQuery}"</span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-[#6B665E] hover:text-white font-bold ml-1"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Menu Items Grid */}
          {filteredMenuItems.length === 0 ? (
            <div className="text-center py-16 bg-[#161512] rounded-3xl border border-[#2A2824] space-y-3">
              <Utensils className="w-10 h-10 text-[#6B665E] mx-auto" />
              <h3 className="text-lg font-bold text-[#C5A059]">No items found</h3>
              <p className="text-xs text-[#8E8A82] max-w-sm mx-auto">
                Try resetting your search query or unchecking the Veg-only filter to see more items.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setVegOnlyFilter(false);
                }}
                className="px-4 py-2 bg-[#C5A059] text-black font-bold text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredMenuItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  quantityInCart={cartItemsMap[item.id] || 0}
                  onAddToCart={handleAddToCart}
                  onRemoveFromCart={handleRemoveFromCart}
                  isAdmin={isAdminLoggedIn}
                  onToggleSoldOut={handleToggleSoldOut}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Signature Specials & Super Saver Combos */}
      <SpecialsAndCombos
        specials={specialsList}
        combos={combosList}
        cartItemsMap={cartItemsMap}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onExploreFullMenu={() => {
          setSelectedCategory('All');
          scrollToSection('menu');
        }}
        isAdmin={isAdminLoggedIn}
        onToggleSoldOut={handleToggleSoldOut}
      />

      {/* Guest Reviews Section */}
      <ReviewsSection />

      {/* About & Gallery Section */}
      <AboutAndGallery />

      {/* Contact & Map Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Floating Nav */}
      <MobileBottomNav
        cartItemCount={cartItemCount}
        cartTotal={cartSubtotal}
        currentTable={currentTable}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTableModal={() => setIsTableModalOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
        onNavigateMenu={() => scrollToSection('menu')}
        onNavigateHome={() => scrollToSection('home')}
        activeSection={activeSection}
      />

      {/* Floating AI Barista Button (Desktop & Mobile) */}
      <button
        onClick={() => setIsBaristaAiOpen(true)}
        className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-30 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-bold px-4 py-3 shadow-2xl border border-black/20 flex items-center gap-2 text-xs transition-transform hover:scale-105 active:scale-95"
      >
        <Bot className="w-5 h-5 text-black" />
        <span className="hidden sm:inline font-bold">Ask AI Barista</span>
        <Sparkles className="w-3.5 h-3.5 text-black" />
      </button>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        orderType={orderType}
        onOrderTypeChange={setOrderType}
        tableNumber={currentTable}
        onTableNumberChange={setCurrentTable}
        customerName={customerName}
        onCustomerNameChange={setCustomerName}
        customerPhone={customerPhone}
        onCustomerPhoneChange={setCustomerPhone}
        specialNotes={specialNotes}
        onSpecialNotesChange={setSpecialNotes}
        onProceedToPayment={handleProceedToPayment}
        onViewBillReceipt={handleViewBillReceipt}
        onDirectOrder={handleDirectOrder}
      />

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        totalAmount={cartSubtotal + cartSubtotal * CAFE_CONFIG.taxRate}
        orderId={currentOrderId}
        customerName={customerName}
        customerPhone={customerPhone}
        orderType={orderType}
        tableNumber={currentTable}
        deliveryAddress={deliveryAddress}
        cartItems={cartItems}
        notes={specialNotes}
        onOrderCompleted={handleOrderCompleted}
      />

      <BillReceiptModal
        isOpen={isBillOpen}
        onClose={() => setIsBillOpen(false)}
        order={currentOrder}
      />

      <TableSelectorModal
        isOpen={isTableModalOpen}
        onClose={() => setIsTableModalOpen(false)}
        currentTable={currentTable}
        onSelectTable={setCurrentTable}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <BaristaAiModal
        isOpen={isBaristaAiOpen}
        onClose={() => setIsBaristaAiOpen(false)}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccessLogin={() => {
          setIsAdminLoggedIn(true);
          setIsAdminManageOpen(true);
        }}
      />

      <AdminManageModal
        isOpen={isAdminManageOpen}
        onClose={() => setIsAdminManageOpen(false)}
        menuItems={allMenuItemsWithSoldOut}
        soldOutItemIds={soldOutItemIds}
        onToggleSoldOut={handleToggleSoldOut}
        onResetAllAvailable={handleResetAllAvailable}
        onLogout={handleAdminLogout}
      />

    </div>
  );
}
