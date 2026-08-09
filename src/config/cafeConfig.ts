export const CAFE_CONFIG = {
  name: 'Brijesh Cafe',
  tagline: 'Artisanal Coffee, Gourmet Bites & Cozy Vibes',
  whatsAppNumber: '8433600283',
  formattedWhatsAppPhone: '+91 8433600283',
  paymentUpiPhone: '8689953371',
  paymentUpiVpa: '8689953371@ybl',
  paymentUpiName: 'Brijesh Cafe',
  
  hours: '8:00 AM – 11:00 PM (Mon - Sun)',
  address: 'Shop 12-B, Ground Floor, Central Park Boulevard, Bandra West, Mumbai - 400050',
  phone: '+91 8433600283',
  email: 'hello@brijeshcafe.com',
  wifiName: 'BrijeshCafe_Guest_5G',
  wifiPassword: 'coffee&code2026',
  
  taxRate: 0.05, // 5% GST
  freeDeliveryThreshold: 499,
  deliveryFee: 40,
  
  socialLinks: {
    instagram: 'https://instagram.com/iimtolate',
    instagramHandle: '@iimtolate',
    facebook: 'https://facebook.com/brijeshcafe',
    maps: 'https://maps.google.com/?q=Brijesh+Cafe',
  }
};

/**
 * Generate UPI URL for GPay, PhonePe, Paytm, or QR scanning
 */
export function generateUpiUrl(amount: number, orderId: string, note: string = 'Brijesh Cafe Order'): string {
  const vpa = CAFE_CONFIG.paymentUpiVpa;
  const name = encodeURIComponent(CAFE_CONFIG.paymentUpiName);
  const formattedNote = encodeURIComponent(`${note} #${orderId}`);
  
  return `upi://pay?pa=${vpa}&pn=${name}&am=${amount.toFixed(2)}&cu=INR&tn=${formattedNote}`;
}

/**
 * Formats WhatsApp text message for sending order directly to café WhatsApp number
 */
export function buildWhatsAppOrderMessage(
  orderId: string,
  customerName: string,
  customerPhone: string,
  orderType: 'dine_in' | 'takeaway',
  tableNumber: string,
  deliveryAddress: string,
  items: Array<{ name: string; price: number; quantity: number }>,
  subtotal: number,
  tax: number,
  discount: number,
  totalAmount: number,
  paymentMethod: string,
  paymentStatus: string,
  notes?: string
): string {
  const orderTypeLabel = 
    orderType === 'dine_in' ? `Dine In (${tableNumber})` : `Takeaway / Self Pickup`;

  const itemLines = items
    .map(i => `⁓ ${i.quantity}x ${i.name} - ₹${(i.price * i.quantity).toFixed(2)}`)
    .join('\n');

  const text = `*NEW ORDER - BRIJESH CAFE*
--------------------------------
⁓ Order ID: #${orderId}
⁓ Name: ${customerName}
⁓ Phone: ${customerPhone}
⁓ Order Type: ${orderTypeLabel}
${orderType === 'dine_in' ? `⁓ Table No: ${tableNumber}\n` : ''}
⁓ ORDER BREAKDOWN:
${itemLines}

--------------------------------
⁓ Subtotal: ₹${subtotal.toFixed(2)}
⁓ GST (5%): ₹${tax.toFixed(2)}
${discount > 0 ? `⁓ Discount: -₹${discount.toFixed(2)}\n` : ''}⁓ TOTAL AMOUNT: ₹${totalAmount.toFixed(2)}
⁓ Payment: ${paymentMethod.toUpperCase()} (${paymentStatus.toUpperCase()})
⁓ Paid to UPI: ${CAFE_CONFIG.paymentUpiPhone}
--------------------------------
${notes ? `⁓ Notes: ${notes}\n--------------------------------\n` : ''}Thank you for choosing Brijesh Cafe!`;

  return encodeURIComponent(text);
}

/**
 * Creates direct WhatsApp url
 */
export function getWhatsAppDirectUrl(messageText: string): string {
  return `https://wa.me/91${CAFE_CONFIG.whatsAppNumber}?text=${messageText}`;
}
