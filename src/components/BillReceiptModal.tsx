import React from 'react';
import { OrderDetails } from '../types';
import { CAFE_CONFIG, getWhatsAppDirectUrl, buildWhatsAppOrderMessage } from '../config/cafeConfig';
import { X, Printer, Share2, CheckCircle2, Coffee, Download, Phone, MapPin } from 'lucide-react';

interface BillReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderDetails | null;
}

export const BillReceiptModal: React.FC<BillReceiptModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleSendToWhatsApp = () => {
    const itemsFormatted = order.items.map(i => ({
      name: i.item.name,
      price: i.item.price,
      quantity: i.quantity,
    }));

    const text = buildWhatsAppOrderMessage(
      order.orderId,
      order.customerName,
      order.customerPhone,
      order.orderType,
      order.tableNumber,
      order.deliveryAddress || '',
      itemsFormatted,
      order.subtotal,
      order.tax,
      order.discount,
      order.totalAmount,
      order.paymentMethod,
      order.paymentStatus,
      order.notes
    );

    window.open(getWhatsAppDirectUrl(text), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#161512] border border-[#2A2824] text-[#E5E5E5] max-w-md w-full p-5 sm:p-6 shadow-2xl relative space-y-4 print:p-0 print:border-0 print:bg-white print:text-black">
        
        {/* Top Control Bar (Hidden on print) */}
        <div className="flex items-center justify-between border-b border-[#2A2824] pb-3 print:hidden">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold font-serif italic text-[#C5A059]">Official Bill / Digital Receipt</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A1815] text-[#8E8A82] hover:text-white border border-[#2A2824]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Paper Receipt Card Container */}
        <div className="bg-amber-50 text-stone-900 p-5 rounded-2xl shadow-xl font-mono text-xs space-y-4 border border-stone-300 relative print:shadow-none print:border-0">
          
          {/* Header */}
          <div className="text-center space-y-1 border-b border-dashed border-stone-400 pb-3">
            <div className="w-8 h-8 rounded-full bg-stone-900 text-amber-400 flex items-center justify-center mx-auto mb-1">
              <Coffee className="w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold font-serif tracking-wider text-stone-900 uppercase">
              {CAFE_CONFIG.name}
            </h1>
            <p className="text-[10px] text-stone-600 leading-tight">
              {CAFE_CONFIG.address}
            </p>
            <p className="text-[10px] text-stone-600">
              Ph: {CAFE_CONFIG.whatsAppNumber} | GSTIN: 27AAABC1234F1Z0
            </p>
          </div>

          {/* Metadata */}
          <div className="space-y-1 border-b border-dashed border-stone-400 pb-3 text-[11px]">
            <div className="flex justify-between">
              <span className="text-stone-600">Order ID:</span>
              <strong className="text-stone-900">#{order.orderId}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Date/Time:</span>
              <span>{order.timestamp}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Customer:</span>
              <strong className="text-stone-900">{order.customerName} ({order.customerPhone})</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Order Type / Location:</span>
              <strong className="text-stone-900 uppercase">
                {order.orderType === 'dine_in' ? `Dine In (${order.tableNumber})` : order.orderType}
              </strong>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="space-y-2 border-b border-dashed border-stone-400 pb-3">
            <div className="flex justify-between font-bold text-stone-900 border-b border-stone-300 pb-1">
              <span className="w-1/2">Item Name</span>
              <span className="w-1/6 text-center">Qty</span>
              <span className="w-1/6 text-right">Price</span>
              <span className="w-1/6 text-right">Amt</span>
            </div>

            {order.items.map((ci, index) => (
              <div key={index} className="flex justify-between text-stone-800">
                <span className="w-1/2 font-semibold truncate pr-1">{ci.item.name}</span>
                <span className="w-1/6 text-center">{ci.quantity}</span>
                <span className="w-1/6 text-right">₹{ci.item.price}</span>
                <span className="w-1/6 text-right font-bold">₹{ci.item.price * ci.quantity}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-1 border-b border-dashed border-stone-400 pb-3 text-[11px]">
            <div className="flex justify-between text-stone-700">
              <span>Subtotal:</span>
              <span>₹{order.subtotal.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Discount:</span>
                <span>-₹{order.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-700">
              <span>GST (5%):</span>
              <span>₹{order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-stone-900 pt-1 border-t border-stone-300">
              <span>TOTAL PAYABLE:</span>
              <span>₹{order.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Status & VPA Info */}
          <div className="text-center space-y-1 pt-1">
            <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-full font-bold text-[10px] uppercase">
              PAYMENT METHOD: {order.paymentMethod.toUpperCase()} (UPI: {CAFE_CONFIG.paymentUpiPhone})
            </div>
            <p className="text-[10px] text-stone-600 italic">
              Thank you for visiting Brijesh Cafe! Enjoy your coffee ☕
            </p>
          </div>

        </div>

        {/* Action Buttons (Hidden on print) */}
        <div className="grid grid-cols-2 gap-2 pt-2 print:hidden">
          <button
            onClick={handlePrint}
            className="py-2.5 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-200 font-bold text-xs border border-amber-800/40 flex items-center justify-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-amber-400" /> Print Bill
          </button>

          <button
            onClick={handleSendToWhatsApp}
            className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <Share2 className="w-4 h-4" /> Send via WhatsApp
          </button>
        </div>

      </div>
    </div>
  );
};
