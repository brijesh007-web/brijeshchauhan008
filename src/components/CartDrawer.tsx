import React from 'react';
import { CartItem, OrderType } from '../types';
import { CAFE_CONFIG } from '../config/cafeConfig';
import { ShoppingBag, X, Plus, Minus, Trash2, Utensils, Table, Package, Smartphone, Receipt, AlertCircle, Send } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  orderType: OrderType;
  onOrderTypeChange: (type: OrderType) => void;
  tableNumber: string;
  onTableNumberChange: (table: string) => void;
  customerName: string;
  onCustomerNameChange: (name: string) => void;
  customerPhone: string;
  onCustomerPhoneChange: (phone: string) => void;
  deliveryAddress?: string;
  onDeliveryAddressChange?: (address: string) => void;
  specialNotes: string;
  onSpecialNotesChange: (notes: string) => void;
  onProceedToPayment: () => void;
  onViewBillReceipt: () => void;
  onDirectOrder: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
  orderType,
  onOrderTypeChange,
  tableNumber,
  onTableNumberChange,
  customerName,
  onCustomerNameChange,
  customerPhone,
  onCustomerPhoneChange,
  specialNotes,
  onSpecialNotesChange,
  onProceedToPayment,
  onViewBillReceipt,
  onDirectOrder,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, ci) => acc + ci.item.price * ci.quantity, 0);
  const tax = subtotal * CAFE_CONFIG.taxRate;
  const total = subtotal + tax;

  const isFormValid = customerName.trim().length > 0 && customerPhone.trim().length >= 10;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="w-full max-w-md bg-[#161512] border-l border-[#2A2824] text-[#E5E5E5] h-full flex flex-col justify-between shadow-2xl relative">
        
        {/* Header */}
        <div className="p-4 border-b border-[#2A2824] bg-[#0F0E0C] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#C5A059] text-black flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif italic text-[#C5A059]">Your Basket</h2>
              <p className="text-[11px] text-[#8E8A82]">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-red-400 hover:text-red-300 px-2 py-1 bg-[#1A1815] border border-red-900/40 flex items-center gap-1"
                title="Clear all"
              >
                <Trash2 className="w-3 h-3" /> Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 bg-[#1A1815] text-[#8E8A82] hover:text-white border border-[#2A2824]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">

          {cartItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-[#1A1815] text-[#C5A059] border border-[#2A2824] flex items-center justify-center mx-auto">
                <Utensils className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-[#C5A059]">Your basket is empty</h3>
              <p className="text-xs text-[#8E8A82] max-w-xs mx-auto">
                Explore our 70+ handcrafted coffee, food, and combo offerings to add items!
              </p>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-[#C5A059]">Selected Items</h3>
                <div className="space-y-2">
                  {cartItems.map((ci) => (
                    <div
                      key={ci.item.id}
                      className="bg-[#12110E] p-3 border border-[#2A2824] flex items-center justify-between gap-3"
                    >
                      <img
                        src={ci.item.image}
                        alt={ci.item.name}
                        className="w-12 h-12 object-cover bg-[#0F0E0C] border border-[#2A2824] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${ci.item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                          <h4 className="text-xs font-bold text-[#E5E5E5] truncate font-serif italic">{ci.item.name}</h4>
                        </div>
                        <p className="text-[11px] font-mono text-[#C5A059] mt-0.5">
                          ₹{ci.item.price} x {ci.quantity} = <strong>₹{ci.item.price * ci.quantity}</strong>
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center bg-[#1A1815] p-0.5 border border-[#3A3732]">
                        <button
                          onClick={() => onUpdateQuantity(ci.item.id, -1)}
                          className="w-6 h-6 bg-[#25221E] hover:bg-[#3A3732] flex items-center justify-center text-[#E5E5E5]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-mono text-xs font-bold text-[#C5A059]">{ci.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(ci.item.id, 1)}
                          className="w-6 h-6 bg-[#25221E] hover:bg-[#3A3732] flex items-center justify-center text-[#E5E5E5]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Type Selector */}
              <div className="bg-[#12110E] p-3.5 border border-[#2A2824] space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-[#C5A059] flex items-center justify-between">
                  <span>Order Type</span>
                  <span className="text-[10px] text-[#6B665E] font-normal">Choose location</span>
                </h3>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onOrderTypeChange('dine_in')}
                    className={`p-2.5 border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      orderType === 'dine_in'
                        ? 'bg-[#C5A059] text-black border-[#C5A059]'
                        : 'bg-[#1A1815] text-[#8E8A82] border-[#2A2824] hover:bg-[#25221E]'
                    }`}
                  >
                    <Table className="w-4 h-4" />
                    Dine In
                  </button>

                  <button
                    onClick={() => onOrderTypeChange('takeaway')}
                    className={`p-2.5 border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      orderType === 'takeaway'
                        ? 'bg-[#C5A059] text-black border-[#C5A059]'
                        : 'bg-[#1A1815] text-[#8E8A82] border-[#2A2824] hover:bg-[#25221E]'
                    }`}
                  >
                    <Package className="w-4 h-4" />
                    Takeaway
                  </button>
                </div>

                {/* Table Number Field */}
                {orderType === 'dine_in' && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-[#8E8A82] flex items-center justify-between">
                      <span>Table Number / Sitting Area</span>
                      <span className="text-[#C5A059] text-[10px]">e.g. Table 04</span>
                    </label>
                    <input
                      type="text"
                      value={tableNumber}
                      onChange={(e) => onTableNumberChange(e.target.value)}
                      placeholder="e.g. Table 04 or Garden Section"
                      className="w-full bg-[#1A1815] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                )}
              </div>

              {/* Customer Info Form */}
              <div className="bg-[#12110E] p-3.5 border border-[#2A2824] space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-[#C5A059]">Customer Details</h3>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] text-[#8E8A82] font-medium block mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => onCustomerNameChange(e.target.value)}
                      placeholder="e.g. Rahul Verma"
                      className="w-full bg-[#1A1815] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-[#8E8A82] font-medium block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => onCustomerPhoneChange(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-[#1A1815] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-[#8E8A82] font-medium block mb-1">Kitchen / Special Notes</label>
                  <input
                    type="text"
                    value={specialNotes}
                    onChange={(e) => onSpecialNotesChange(e.target.value)}
                    placeholder="e.g. Extra hot coffee, less spicy pasta"
                    className="w-full bg-[#1A1815] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              {/* Bill Summary Breakdown */}
              <div className="bg-[#12110E] p-4 border border-[#2A2824] space-y-2 text-xs">
                <div className="flex justify-between text-[#8E8A82]">
                  <span>Subtotal</span>
                  <span className="font-mono font-medium text-[#E5E5E5]">₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-[#8E8A82]">
                  <span>GST (5%)</span>
                  <span className="font-mono font-medium text-[#E5E5E5]">₹{tax.toFixed(2)}</span>
                </div>

                <div className="border-t border-[#2A2824] pt-2 flex justify-between items-center text-sm font-bold text-[#E5E5E5]">
                  <span>Total Amount</span>
                  <span className="text-lg font-mono text-[#C5A059]">₹{total.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Footer Actions (3 Options: Itemized Bill, Pay UPI, Order) */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-[#2A2824] bg-[#0F0E0C] space-y-2">
            {!isFormValid && (
              <p className="text-[11px] text-[#C5A059] flex items-center justify-center gap-1">
                <AlertCircle className="w-3 h-3" /> Please enter your Name & 10-digit Phone
              </p>
            )}

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={onViewBillReceipt}
                disabled={!isFormValid}
                className="py-2.5 px-1.5 bg-[#1A1815] hover:bg-[#25221E] text-[#C5A059] font-bold text-xs border border-[#3A3732] flex flex-col items-center justify-center gap-1 transition-colors disabled:opacity-50"
              >
                <Receipt className="w-4 h-4 text-[#C5A059]" />
                <span className="text-[11px]">Itemized Bill</span>
              </button>

              <button
                onClick={onProceedToPayment}
                disabled={!isFormValid}
                className="py-2.5 px-1.5 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-extrabold text-xs flex flex-col items-center justify-center gap-1 transition-opacity active:scale-95 disabled:opacity-50"
              >
                <Smartphone className="w-4 h-4 text-black" />
                <span className="text-[11px]">Pay UPI</span>
              </button>

              <button
                onClick={onDirectOrder}
                disabled={!isFormValid}
                className="py-2.5 px-1.5 bg-[#25D366] hover:bg-[#22c35e] text-black font-extrabold text-xs flex flex-col items-center justify-center gap-1 transition-opacity active:scale-95 disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-black" />
                <span className="text-[11px]">Order</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
