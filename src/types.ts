export type CategoryType = 
  | 'All'
  | 'Hot Coffee'
  | 'Cold Coffee'
  | 'Tea'
  | 'Milkshakes'
  | 'Mocktails & Refreshers'
  | 'Sandwiches'
  | 'Burgers'
  | 'Wraps'
  | 'Pasta'
  | 'Pizza'
  | 'Sides'
  | 'Desserts'
  | 'Bakery'
  | 'Breakfast'
  | 'Signature Specials'
  | 'Combo Offers';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: CategoryType;
  description?: string;
  isVeg: boolean;
  isPopular?: boolean;
  isSpecial?: boolean;
  isCombo?: boolean;
  isSoldOut?: boolean;
  image: string;
  tags?: string[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  specialNotes?: string;
}

export type OrderType = 'dine_in' | 'takeaway';

export type PaymentMethod = 'gpay' | 'phonepe' | 'paytm' | 'upi_qr' | 'cash';

export interface OrderDetails {
  orderId: string;
  timestamp: string;
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  tableNumber: string;
  deliveryAddress?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid';
  transactionRef?: string;
  notes?: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  favoriteItem?: string;
  avatar: string;
}

export interface TableReservation {
  id: string;
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: 'Indoor AC' | 'Outdoor Garden' | 'Rooftop Lounge' | 'Cozy Corner';
  specialRequest?: string;
  createdAt: string;
}
