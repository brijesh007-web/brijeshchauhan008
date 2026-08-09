import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CAFE_CONFIG, generateUpiUrl } from '../config/cafeConfig';
import { PaymentMethod, CartItem, OrderType } from '../types';
import { X, Copy, Check, Smartphone, QrCode, ShieldCheck, ArrowRight, DollarSign, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  orderId: string;
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  tableNumber: string;
  deliveryAddress: string;
  cartItems: CartItem[];
  notes: string;
  onOrderCompleted: (paymentMethod: PaymentMethod, paymentStatus: 'paid' | 'pending', transactionRef: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  totalAmount,
  orderId,
  customerName,
  customerPhone,
  orderType,
  tableNumber,
  deliveryAddress,
  cartItems,
  notes,
  onOrderCompleted,
}) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('phonepe');
  const [transactionRef, setTransactionRef] = useState('');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  if (!isOpen) return null;

  const upiUrl = generateUpiUrl(totalAmount, orderId);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(CAFE_CONFIG.paymentUpiVpa);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleFinalizeAndSendWhatsApp = () => {
    triggerConfetti();
    setPaymentConfirmed(true);

    const isCash = selectedMethod === 'cash';
    const status = isCash ? 'pending' : 'paid';

    onOrderCompleted(selectedMethod, status, transactionRef);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#161512] border border-[#2A2824] text-[#E5E5E5] max-w-lg w-full p-5 sm:p-6 shadow-2xl relative space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A2824] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-[#25D366] text-black flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif italic text-[#C5A059]">UPI Payment Section</h2>
              <p className="text-xs text-[#8E8A82]">Order #{orderId} • {customerName}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A1815] text-[#8E8A82] hover:text-white border border-[#2A2824]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Amount Banner */}
        <div className="bg-[#0F0E0C] p-4 border border-[#3A3732] text-center space-y-1">
          <p className="text-xs text-[#6B665E] uppercase tracking-widest font-bold">Total Payable Amount</p>
          <p className="text-3xl font-extrabold font-mono text-[#C5A059]">₹{totalAmount.toFixed(2)}</p>
          <p className="text-[11px] text-[#8E8A82]">
            {orderType === 'dine_in' ? `Table: ${tableNumber}` : orderType.toUpperCase()}
          </p>
        </div>

        {/* Dedicated UPI Number Box as explicitly requested by user */}
        <div className="bg-[#12110E] p-3.5 border border-[#25D366]/40 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#25D366] font-bold flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> Official Café Payment Number
            </span>
            <span className="text-[10px] text-[#8E8A82] font-mono">Instant UPI</span>
          </div>

          <div className="flex items-center justify-between bg-[#1A1815] px-3.5 py-2.5 border border-[#2A2824]">
            <div>
              <p className="text-[10px] text-[#6B665E]">Pay on GPay / PhonePe / Paytm to:</p>
              <p className="text-base font-extrabold font-mono text-[#C5A059]">{CAFE_CONFIG.paymentUpiPhone}</p>
              <p className="text-[10px] text-[#8E8A82] font-mono">VPA: {CAFE_CONFIG.paymentUpiVpa}</p>
            </div>

            <button
              onClick={handleCopyUpi}
              className="px-3 py-1.5 bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#C5A059] hover:text-black font-bold text-xs border border-[#C5A059] transition-colors flex items-center gap-1"
            >
              {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedUpi ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* All Payments QR Code Section */}
        <div className="bg-[#12110E] p-4 border border-[#C5A059]/40 space-y-3 flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#C5A059]">
            <QrCode className="w-4 h-4 text-[#C5A059]" />
            <span>ALL PAYMENTS ACCEPTED HERE VIA THIS QR CODE</span>
          </div>
          
          <div className="p-3 bg-white border-2 border-[#C5A059] inline-block shadow-lg">
            <QRCodeSVG
              value={upiUrl}
              size={170}
              level="H"
              includeMargin={false}
              imageSettings={{
                src: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%23000000" stroke="%23ffffff" stroke-width="4"/><text x="50" y="66" font-size="52" font-family="Arial, sans-serif" font-weight="900" fill="%23ffffff" text-anchor="middle">पे</text></svg>`,
                height: 40,
                width: 40,
                excavate: true,
              }}
            />
          </div>

          <p className="text-xs font-medium text-[#E5E5E5] max-w-xs">
            Scan using <strong className="text-[#C5A059]">PhonePe, Google Pay, Paytm, BHIM, Amazon Pay</strong> or any UPI App
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-[10px] font-bold">
            <span className="px-2 py-0.5 bg-[#5f259f]/30 border border-[#5f259f] text-purple-300">
              PhonePe
            </span>
            <span className="px-2 py-0.5 bg-blue-950/40 border border-blue-500/40 text-blue-300">
              Google Pay
            </span>
            <span className="px-2 py-0.5 bg-cyan-950/40 border border-cyan-500/40 text-cyan-300">
              Paytm
            </span>
            <span className="px-2 py-0.5 bg-amber-950/40 border border-amber-500/40 text-amber-300">
              BHIM / UPI
            </span>
          </div>
        </div>

        {/* Payment App Options */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#C5A059]">Or Tap directly to Open UPI App on Mobile</p>
          
          <div className="grid grid-cols-2 gap-2">
            <a
              href={upiUrl}
              onClick={() => setSelectedMethod('phonepe')}
              className={`p-2.5 border text-xs font-bold flex items-center justify-between transition-all ${
                selectedMethod === 'phonepe'
                  ? 'bg-[#C5A059] text-black border-[#C5A059]'
                  : 'bg-[#12110E] text-[#8E8A82] border-[#2A2824] hover:bg-[#1A1815]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                PhonePe
              </span>
              <span className="text-[10px] font-mono">{CAFE_CONFIG.paymentUpiVpa}</span>
            </a>

            <a
              href={upiUrl}
              onClick={() => setSelectedMethod('gpay')}
              className={`p-2.5 border text-xs font-bold flex items-center justify-between transition-all ${
                selectedMethod === 'gpay'
                  ? 'bg-[#C5A059] text-black border-[#C5A059]'
                  : 'bg-[#12110E] text-[#8E8A82] border-[#2A2824] hover:bg-[#1A1815]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                Google Pay
              </span>
              <span className="text-[10px] font-mono">{CAFE_CONFIG.paymentUpiVpa}</span>
            </a>

            <a
              href={upiUrl}
              onClick={() => setSelectedMethod('paytm')}
              className={`p-2.5 border text-xs font-bold flex items-center justify-between transition-all ${
                selectedMethod === 'paytm'
                  ? 'bg-[#C5A059] text-black border-[#C5A059]'
                  : 'bg-[#12110E] text-[#8E8A82] border-[#2A2824] hover:bg-[#1A1815]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                Paytm / BHIM
              </span>
              <span className="text-[10px] font-mono">{CAFE_CONFIG.paymentUpiVpa}</span>
            </a>

            <button
              onClick={() => setSelectedMethod('cash')}
              className={`p-2.5 border text-xs font-bold flex items-center justify-between transition-all ${
                selectedMethod === 'cash'
                  ? 'bg-[#C5A059] text-black border-[#C5A059]'
                  : 'bg-[#12110E] text-[#8E8A82] border-[#2A2824] hover:bg-[#1A1815]'
              }`}
            >
              <span className="flex items-center gap-2">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                Pay Cash
              </span>
              <span className="text-[10px]">At Table</span>
            </button>
          </div>
        </div>

        {/* Transaction Ref Input */}
        {selectedMethod !== 'cash' && (
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#8E8A82] block">
              UPI Transaction ID / Ref No. (Optional):
            </label>
            <input
              type="text"
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              placeholder="e.g. 423982019482 (12 digits)"
              className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
            />
          </div>
        )}

        {/* Confirmation & WhatsApp Trigger */}
        <div className="pt-2">
          <button
            onClick={handleFinalizeAndSendWhatsApp}
            className="w-full py-3.5 px-4 bg-[#25D366] text-black font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 transition-opacity hover:opacity-90 active:scale-95"
          >
            <Send className="w-4 h-4" />
            Confirm Payment & Send Order to WhatsApp ({CAFE_CONFIG.whatsAppNumber})
          </button>
          
          <p className="text-[10px] text-[#6B665E] text-center mt-2">
            Clicking this formats your complete order & table details and sends it straight to Brijesh Cafe WhatsApp!
          </p>
        </div>

      </div>
    </div>
  );
};
