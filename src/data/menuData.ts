import { MenuItem, CategoryType } from '../types';

export const CATEGORIES: { id: CategoryType; label: string; icon: string; image: string }[] = [
  { id: 'All', label: 'All Items', icon: 'Utensils', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80' },
  { id: 'Hot Coffee', label: 'Hot Coffee', icon: 'Coffee', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' },
  { id: 'Cold Coffee', label: 'Cold Coffee', icon: 'CupSoda', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80' },
  { id: 'Tea', label: 'Tea', icon: 'Bean', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
  { id: 'Milkshakes', label: 'Milkshakes', icon: 'Milk', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80' },
  { id: 'Mocktails & Refreshers', label: 'Mocktails', icon: 'GlassWater', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
  { id: 'Sandwiches', label: 'Sandwiches', icon: 'Sandwich', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80' },
  { id: 'Burgers', label: 'Burgers', icon: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 'Wraps', label: 'Wraps', icon: 'Wrap', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80' },
  { id: 'Pasta', label: 'Pasta', icon: 'CookingPot', image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?auto=format&fit=crop&w=600&q=80' },
  { id: 'Pizza', label: 'Pizza', icon: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { id: 'Sides', label: 'Sides & Fries', icon: 'Popcorn', image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80' },
  { id: 'Desserts', label: 'Desserts', icon: 'Cake', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
  { id: 'Bakery', label: 'Bakery & Croissants', icon: 'Croissant', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
  { id: 'Breakfast', label: 'Breakfast', icon: 'Egg', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80' },
  { id: 'Signature Specials', label: 'Specials ⭐', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80' },
  { id: 'Combo Offers', label: 'Combos 🎉', icon: 'Gift', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80' },
];

export const MENU_ITEMS: MenuItem[] = [
  // ☕ Hot Coffee
  {
    id: 'hc-1',
    name: 'Espresso',
    price: 120,
    category: 'Hot Coffee',
    description: 'Rich, intense single shot of pure dark roasted Arabica beans.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80',
    tags: ['Intense', 'Pure Arabica']
  },
  {
    id: 'hc-2',
    name: 'Double Espresso',
    price: 160,
    category: 'Hot Coffee',
    description: 'Double shot of concentrated dark espresso for an extra energy boost.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
    tags: ['Strong', 'Double Shot']
  },
  {
    id: 'hc-3',
    name: 'Americano',
    price: 150,
    category: 'Hot Coffee',
    description: 'Espresso diluted with hot water for a crisp, smooth espresso flavor.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=80',
    tags: ['Classic', 'Black Coffee']
  },
  {
    id: 'hc-4',
    name: 'Cappuccino',
    price: 190,
    category: 'Hot Coffee',
    description: 'Equal parts espresso, steamed milk, and deep velvet micro-foam dusting with cocoa.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80',
    tags: ['Best Seller', 'Velvety']
  },
  {
    id: 'hc-5',
    name: 'Café Latte',
    price: 210,
    category: 'Hot Coffee',
    description: 'Smooth espresso balanced with generous steamed milk and light foam cap.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=80',
    tags: ['Creamy', 'Smooth']
  },
  {
    id: 'hc-6',
    name: 'Flat White',
    price: 220,
    category: 'Hot Coffee',
    description: 'Double shot ristretto topped with silky microfoam milk.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=500&q=80',
    tags: ['Artisanal', 'Strong Milk Coffee']
  },
  {
    id: 'hc-7',
    name: 'Mocha',
    price: 240,
    category: 'Hot Coffee',
    description: 'Rich dark espresso blended with Dutch cocoa and hot texturized milk.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=80',
    tags: ['Chocolate', 'Indulgent']
  },
  {
    id: 'hc-8',
    name: 'Caramel Latte',
    price: 250,
    category: 'Hot Coffee',
    description: 'Classic latte infused with signature homemade golden caramel drizzle.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1599398054066-846f28917f38?auto=format&fit=crop&w=500&q=80',
    tags: ['Sweet', 'Caramel']
  },
  {
    id: 'hc-9',
    name: 'Hazelnut Latte',
    price: 260,
    category: 'Hot Coffee',
    description: 'Espresso and steamed milk swirled with fragrant toasted hazelnut syrup.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=500&q=80',
    tags: ['Nutty', 'Aromatic']
  },
  {
    id: 'hc-10',
    name: 'Hot Chocolate',
    price: 230,
    category: 'Hot Coffee',
    description: 'Decadent Belgian dark chocolate melted into velvety warm milk with marshmallow.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=500&q=80',
    tags: ['Decadent', 'Non-Coffee']
  },

  // 🧊 Cold Coffee
  {
    id: 'cc-1',
    name: 'Classic Cold Coffee',
    price: 220,
    category: 'Cold Coffee',
    description: 'Creamy, chilled blended coffee served over ice with thick foam.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80',
    tags: ['Refreshing', 'Classic']
  },
  {
    id: 'cc-2',
    name: 'Cold Coffee with Ice Cream',
    price: 260,
    category: 'Cold Coffee',
    description: 'Thick blended cold coffee topped with a huge scoop of French Vanilla ice cream.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
    tags: ['Favorite', 'Thick']
  },
  {
    id: 'cc-3',
    name: 'Vanilla Frappe',
    price: 280,
    category: 'Cold Coffee',
    description: 'Blended espresso with Madagascar vanilla bean paste, crushed ice and whipped cream.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=80',
    tags: ['Whipped Cream', 'Vanilla']
  },
  {
    id: 'cc-4',
    name: 'Mocha Frappe',
    price: 290,
    category: 'Cold Coffee',
    description: 'Ice-blended dark chocolate coffee topped with whipped cream and chocolate fudge drizzle.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1589396575653-c09c794ff6a6?auto=format&fit=crop&w=500&q=80',
    tags: ['Choco Love', 'Blended']
  },
  {
    id: 'cc-5',
    name: 'Caramel Frappe',
    price: 300,
    category: 'Cold Coffee',
    description: 'Blended coffee with rich buttery caramel syrup, whipped cream and butterscotch crunch.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80',
    tags: ['Butterscotch', 'Caramel']
  },
  {
    id: 'cc-6',
    name: 'Oreo Frappe',
    price: 320,
    category: 'Cold Coffee',
    description: 'Chilled coffee frappe loaded with crushed Oreo cookies and chocolate whip.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=500&q=80',
    tags: ['Oreo Loaded', 'Kids Favorite']
  },
  {
    id: 'cc-7',
    name: 'Cold Brew',
    price: 240,
    category: 'Cold Coffee',
    description: '18-hour steep dark Arabica cold brew. Smooth, low-acidity, naturally sweet flavor.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80',
    tags: ['18h Steeped', 'Clean Energy']
  },
  {
    id: 'cc-8',
    name: 'Iced Americano',
    price: 180,
    category: 'Cold Coffee',
    description: 'Fresh espresso poured over cold purified water and ice cubes.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=80',
    tags: ['Low Calorie', 'Chilled']
  },
  {
    id: 'cc-9',
    name: 'Iced Latte',
    price: 220,
    category: 'Cold Coffee',
    description: 'Chilled fresh milk and espresso served over ice.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80',
    tags: ['Refreshing', 'Layered']
  },

  // 🍵 Tea
  {
    id: 't-1',
    name: 'Masala Chai',
    price: 90,
    category: 'Tea',
    description: 'Traditional Assam tea boiled with fresh cardamom, cinnamon, clove, and ginger.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80',
    tags: ['Indian Classic', 'Spiced']
  },
  {
    id: 't-2',
    name: 'Ginger Tea',
    price: 100,
    category: 'Tea',
    description: 'Aromatic milk tea brewed with freshly crushed ginger root.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=500&q=80',
    tags: ['Soothing', 'Fresh Ginger']
  },
  {
    id: 't-3',
    name: 'Green Tea',
    price: 120,
    category: 'Tea',
    description: 'Antioxidant-rich whole leaf organic green tea brewed fresh.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=500&q=80',
    tags: ['Detox', 'Healthy']
  },
  {
    id: 't-4',
    name: 'Lemon Tea',
    price: 110,
    category: 'Tea',
    description: 'Refreshing hot tea infused with fresh citrus lemon and honey.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80',
    tags: ['Citrus', 'Light']
  },
  {
    id: 't-5',
    name: 'Earl Grey',
    price: 150,
    category: 'Tea',
    description: 'Classic black tea infused with natural bergamot oil.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=500&q=80',
    tags: ['Bergamot', 'Premium']
  },
  {
    id: 't-6',
    name: 'Chamomile Tea',
    price: 160,
    category: 'Tea',
    description: 'Caffeine-free herbal tea with whole chamomile flowers for relaxation.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80',
    tags: ['Herbal', 'Calming']
  },
  {
    id: 't-7',
    name: 'English Breakfast Tea',
    price: 150,
    category: 'Tea',
    description: 'Full-bodied, robust black tea brew perfect with milk.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=80',
    tags: ['Robust', 'Classic']
  },

  // 🥤 Milkshakes
  {
    id: 'ms-1',
    name: 'Chocolate Shake',
    price: 240,
    category: 'Milkshakes',
    description: 'Rich dark chocolate syrup blended with ice cream and creamy milk.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
    tags: ['Creamy', 'Choco']
  },
  {
    id: 'ms-2',
    name: 'Oreo Shake',
    price: 260,
    category: 'Milkshakes',
    description: 'Crunchy Oreo cookies blended into thick vanilla ice cream milk shake.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=500&q=80',
    tags: ['Cookie Crunch', 'Best Seller']
  },
  {
    id: 'ms-3',
    name: 'KitKat Shake',
    price: 280,
    category: 'Milkshakes',
    description: 'Thick shake loaded with blended KitKat wafer fingers and chocolate whip.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
    tags: ['Wafer Crunch', 'Loaded']
  },
  {
    id: 'ms-4',
    name: 'Vanilla Shake',
    price: 220,
    category: 'Milkshakes',
    description: 'Classic velvety vanilla bean ice cream blended shake.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=80',
    tags: ['Simple & Sweet']
  },
  {
    id: 'ms-5',
    name: 'Strawberry Shake',
    price: 230,
    category: 'Milkshakes',
    description: 'Real farm strawberry crush blended with cream and chilled milk.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1543573852-1a71a6ce013b?auto=format&fit=crop&w=500&q=80',
    tags: ['Fruity', 'Pink Delight']
  },
  {
    id: 'ms-6',
    name: 'Mango Shake',
    price: 240,
    category: 'Milkshakes',
    description: 'Alphonso mango pulp blended smooth with ice cream.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80',
    tags: ['Alphonso', 'Tropical']
  },
  {
    id: 'ms-7',
    name: 'Brownie Shake',
    price: 300,
    category: 'Milkshakes',
    description: 'Fresh baked chocolate brownie chunk blended right into thick dark chocolate shake.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
    tags: ['Heavy Dessert', 'Choco Fudge']
  },

  // 🍹 Mocktails & Refreshers
  {
    id: 'm-1',
    name: 'Virgin Mojito',
    price: 220,
    category: 'Mocktails & Refreshers',
    description: 'Muddled fresh mint leaves, key lime juice, cane sugar, topped with sparkling soda.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80',
    tags: ['Minty', 'Refreshing']
  },
  {
    id: 'm-2',
    name: 'Blue Lagoon',
    price: 240,
    category: 'Mocktails & Refreshers',
    description: 'Electric blue curacao syrup, crushed ice, lemon juice, and sprite sparkler.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80',
    tags: ['Vibrant Blue', 'Citrus']
  },
  {
    id: 'm-3',
    name: 'Watermelon Cooler',
    price: 220,
    category: 'Mocktails & Refreshers',
    description: 'Freshly pressed red watermelon juice served over crushed ice with black salt.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=500&q=80',
    tags: ['100% Juice', 'Summer Special']
  },
  {
    id: 'm-4',
    name: 'Lemon Mint Cooler',
    price: 190,
    category: 'Mocktails & Refreshers',
    description: 'Zesty lemon and fresh garden mint blended with chilled sparkling water.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80',
    tags: ['Zesty', 'Low Sugar']
  },
  {
    id: 'm-5',
    name: 'Peach Iced Tea',
    price: 210,
    category: 'Mocktails & Refreshers',
    description: 'Chilled brewed black tea swirled with sweet peach nectar and lemon slice.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80',
    tags: ['Peach Infused', 'Iced Tea']
  },
  {
    id: 'm-6',
    name: 'Fresh Lime Soda',
    price: 160,
    category: 'Mocktails & Refreshers',
    description: 'Freshly squeezed lime juice with choice of Sweet, Salted, or Mixed club soda.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80',
    tags: ['Classic Hydrator']
  },

  // 🥪 Sandwiches
  {
    id: 'sw-1',
    name: 'Veg Grilled Sandwich',
    price: 220,
    category: 'Sandwiches',
    description: 'Crispy butter toasted jumbo bread stuffed with cucumber, tomato, onion & green chutney.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80',
    tags: ['Crispy', 'Classic']
  },
  {
    id: 'sw-2',
    name: 'Cheese Sandwich',
    price: 240,
    category: 'Sandwiches',
    description: 'Loaded with melted double mozzarella & cheddar cheese with herbs.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=500&q=80',
    tags: ['Cheesy Melt']
  },
  {
    id: 'sw-3',
    name: 'Corn & Cheese Sandwich',
    price: 250,
    category: 'Sandwiches',
    description: 'Golden sweet corn kernels mixed in creamy mayo cheese sauce between toasted bread.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80',
    tags: ['Sweet Corn', 'Creamy']
  },
  {
    id: 'sw-4',
    name: 'Paneer Tikka Sandwich',
    price: 280,
    category: 'Sandwiches',
    description: 'Spiced tandoori marinated cottage cheese cubes with peppers and mint mayo.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80',
    tags: ['Spicy Tandoori', 'High Protein']
  },
  {
    id: 'sw-5',
    name: 'Club Sandwich',
    price: 320,
    category: 'Sandwiches',
    description: 'Triple decker toast packed with veggies, coleslaw, cheese slice, and potato crisps.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1567236539591-9ca7707099b5?auto=format&fit=crop&w=500&q=80',
    tags: ['Triple Layer', 'Filling']
  },
  {
    id: 'sw-6',
    name: 'Chicken Grilled Sandwich',
    price: 340,
    category: 'Sandwiches',
    description: 'Shredded roasted chicken tossed in herb garlic mayo grilled in crispy sourdough bread.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Roasted Chicken']
  },

  // 🍔 Burgers
  {
    id: 'b-1',
    name: 'Classic Veg Burger',
    price: 220,
    category: 'Burgers',
    description: 'Crispy herb potato patty topped with lettuce, onion, tomato, and house burger sauce.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80',
    tags: ['Crispy Patty']
  },
  {
    id: 'b-2',
    name: 'Cheese Burger',
    price: 260,
    category: 'Burgers',
    description: 'Crispy veggie patty layered with melted cheddar cheese slice and thousand island dressing.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
    tags: ['Extra Cheese']
  },
  {
    id: 'b-3',
    name: 'Paneer Burger',
    price: 280,
    category: 'Burgers',
    description: 'Thick spicy fried paneer patty with spicy mayo and slaw in toasted sesame bun.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80',
    tags: ['Crispy Paneer']
  },
  {
    id: 'b-4',
    name: 'Crispy Chicken Burger',
    price: 340,
    category: 'Burgers',
    description: 'Golden fried crispy chicken breast fillet with jalapeños and spicy garlic sauce.',
    isVeg: false,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Crispy Chicken']
  },
  {
    id: 'b-5',
    name: 'Double Chicken Burger',
    price: 420,
    category: 'Burgers',
    description: 'Double crunchy chicken fillets, double cheese, caramelized onions and spicy bbq glaze.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1583032015879-e5022addd23a?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Monster Size']
  },

  // 🌯 Wraps
  {
    id: 'w-1',
    name: 'Veg Wrap',
    price: 220,
    category: 'Wraps',
    description: 'Soft tortilla packed with crispy veg fingers, shredded lettuce and garlic mint dip.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80',
    tags: ['Fresh Roll']
  },
  {
    id: 'w-2',
    name: 'Paneer Wrap',
    price: 260,
    category: 'Wraps',
    description: 'Tandoori paneer strips, bell peppers, and onion wrapped in grilled tortilla roll.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80',
    tags: ['Tandoori Paneer']
  },
  {
    id: 'w-3',
    name: 'Mexican Wrap',
    price: 280,
    category: 'Wraps',
    description: 'Spicy kidney beans, sweet corn, crushed nachos, salsa and cheese blend in tortilla.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80',
    tags: ['Spicy Salsa']
  },
  {
    id: 'w-4',
    name: 'Chicken Wrap',
    price: 320,
    category: 'Wraps',
    description: 'Grilled spiced chicken strips wrapped with lettuce, cucumber pickles, and chipotle sauce.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Chipotle Chicken']
  },

  // 🍝 Pasta
  {
    id: 'p-1',
    name: 'White Sauce Pasta',
    price: 320,
    category: 'Pasta',
    description: 'Penne pasta tossed in rich parmesan cream white sauce with broccoli, mushrooms & corn.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?auto=format&fit=crop&w=500&q=80',
    tags: ['Creamy Alfredo', 'Bestseller']
  },
  {
    id: 'p-2',
    name: 'Red Sauce Pasta',
    price: 300,
    category: 'Pasta',
    description: 'Penne pasta cooked in tangy Italian plum tomato arrabbiata sauce with basil & chili flakes.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80',
    tags: ['Tangy Arrabbiata', 'Italian Herbs']
  },
  {
    id: 'p-3',
    name: 'Pink Sauce Pasta',
    price: 330,
    category: 'Pasta',
    description: 'Perfect harmony of creamy white sauce and tangy tomato red sauce with veggies.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?auto=format&fit=crop&w=500&q=80',
    tags: ['Rosa Blend', 'Popular']
  },
  {
    id: 'p-4',
    name: 'Alfredo Pasta',
    price: 350,
    category: 'Pasta',
    description: 'Traditional fettuccine pasta coated in authentic garlic butter & heavy parmesan cream.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?auto=format&fit=crop&w=500&q=80',
    tags: ['Rich Parmesan']
  },
  {
    id: 'p-5',
    name: 'Chicken Alfredo',
    price: 420,
    category: 'Pasta',
    description: 'Creamy Alfredo pasta loaded with tender grilled chicken breast chunks and parsley.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Grilled Chicken']
  },

  // 🍕 Pizza
  {
    id: 'pz-1',
    name: 'Margherita',
    price: 320,
    category: 'Pizza',
    description: 'Classic hand-tossed pizza with fresh tomato sauce, 100% mozzarella cheese & fresh basil leaves.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
    tags: ['Classic Italian', 'Mozzarella']
  },
  {
    id: 'pz-2',
    name: 'Farm Fresh',
    price: 380,
    category: 'Pizza',
    description: 'Loaded with onion, capsicum, tomato, sweet corn, black olives, and melted mozzarella.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    tags: ['Veggie Loaded']
  },
  {
    id: 'pz-3',
    name: 'Paneer Tikka Pizza',
    price: 420,
    category: 'Pizza',
    description: 'Spiced paneer tikka, red onion, green capsicum, cilantro with tandoori pizza sauce.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80',
    tags: ['Desi Tandoori', 'Bestseller']
  },
  {
    id: 'pz-4',
    name: 'Veg Supreme',
    price: 450,
    category: 'Pizza',
    description: 'Paneer, mushrooms, jalapenos, olives, corn, capsicum, onions & double cheese layer.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
    tags: ['Supreme Toppings']
  },
  {
    id: 'pz-5',
    name: 'BBQ Chicken Pizza',
    price: 520,
    category: 'Pizza',
    description: 'Smoky BBQ glazed chicken chunks, red onions, jalapenos, and mozzarella blend.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Smoky BBQ']
  },
  {
    id: 'pz-6',
    name: 'Pepperoni Pizza',
    price: 560,
    category: 'Pizza',
    description: 'Authentic sliced chicken pepperoni over rich mozzarella cheese and zesty tomato sauce.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Pepperoni']
  },

  // 🍟 Sides
  {
    id: 'sd-1',
    name: 'French Fries',
    price: 170,
    category: 'Sides',
    description: 'Golden salted crisp potato fries served with tomato ketchup.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=500&q=80',
    tags: ['Classic Snack']
  },
  {
    id: 'sd-2',
    name: 'Peri Peri Fries',
    price: 210,
    category: 'Sides',
    description: 'Crispy fries tossed in hot spicy African peri-peri seasoning dust.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=500&q=80',
    tags: ['Spicy Peri Peri', 'Favorite']
  },
  {
    id: 'sd-3',
    name: 'Cheese Fries',
    price: 240,
    category: 'Sides',
    description: 'Hot crisp fries smothered in melted liquid cheddar cheese sauce & jalapeno bits.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=500&q=80',
    tags: ['Loaded Cheese']
  },
  {
    id: 'sd-4',
    name: 'Garlic Bread',
    price: 180,
    category: 'Sides',
    description: 'Toasted baguette slices brushed with homemade fresh herb garlic butter.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=500&q=80',
    tags: ['Garlic Herb']
  },
  {
    id: 'sd-5',
    name: 'Cheese Garlic Bread',
    price: 230,
    category: 'Sides',
    description: 'Warm garlic bread topped with gooey melted mozzarella cheese.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=500&q=80',
    tags: ['Gooey Cheese']
  },
  {
    id: 'sd-6',
    name: 'Potato Wedges',
    price: 220,
    category: 'Sides',
    description: 'Seasoned skin-on potato wedges baked crispy and served with creamy sour dip.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=500&q=80',
    tags: ['Herb Seasoned']
  },
  {
    id: 'sd-7',
    name: 'Nachos with Cheese',
    price: 260,
    category: 'Sides',
    description: 'Crispy corn tortilla chips served with warm melted cheddar dip & spicy tomato salsa.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=500&q=80',
    tags: ['Crunchy', 'Salsa Dip']
  },

  // 🧇 Desserts
  {
    id: 'ds-1',
    name: 'Chocolate Brownie',
    price: 180,
    category: 'Desserts',
    description: 'Fudgy, dense Belgian dark chocolate baked brownie slice.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80',
    tags: ['Warm Fudgy']
  },
  {
    id: 'ds-2',
    name: 'Brownie with Ice Cream',
    price: 260,
    category: 'Desserts',
    description: 'Hot sizzling chocolate brownie topped with a big scoop of vanilla ice cream & hot fudge.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=500&q=80',
    tags: ['Hot & Cold', 'Favorite']
  },
  {
    id: 'ds-3',
    name: 'Belgian Waffle',
    price: 320,
    category: 'Desserts',
    description: 'Golden crispy waffle drizzled with real Nutella, banana slices and icing powder.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=500&q=80',
    tags: ['Nutella Drizzle']
  },
  {
    id: 'ds-4',
    name: 'Cheesecake',
    price: 320,
    category: 'Desserts',
    description: 'New York style creamy baked cheesecake with blueberry reduction topping.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=500&q=80',
    tags: ['New York Style', 'Blueberry']
  },
  {
    id: 'ds-5',
    name: 'Chocolate Lava Cake',
    price: 260,
    category: 'Desserts',
    description: 'Warm chocolate cake with molten oozing dark chocolate ganache center.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80',
    tags: ['Molten Lava']
  },
  {
    id: 'ds-6',
    name: 'Red Velvet Cake',
    price: 280,
    category: 'Desserts',
    description: 'Moist red velvet sponge layers layered with smooth cream cheese frosting.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=500&q=80',
    tags: ['Cream Cheese']
  },
  {
    id: 'ds-7',
    name: 'Tiramisu',
    price: 350,
    category: 'Desserts',
    description: 'Classic Italian dessert with espresso soaked savoiardi biscuit and mascarpone cream.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80',
    tags: ['Authentic Italian', 'Espresso']
  },

  // 🥐 Bakery
  {
    id: 'bk-1',
    name: 'Butter Croissant',
    price: 160,
    category: 'Bakery',
    description: 'Flaky, buttery French golden pastry baked fresh every morning.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80',
    tags: ['Flaky Layered', 'Fresh Baked']
  },
  {
    id: 'bk-2',
    name: 'Chocolate Croissant',
    price: 190,
    category: 'Bakery',
    description: 'Pain au chocolat filled with dark French chocolate bars.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1530610478694-d7694f9c11da?auto=format&fit=crop&w=500&q=80',
    tags: ['Pain Au Chocolat']
  },
  {
    id: 'bk-3',
    name: 'Blueberry Muffin',
    price: 180,
    category: 'Bakery',
    description: 'Soft vanilla muffin stuffed with wild blueberry compote.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=500&q=80',
    tags: ['Wild Blueberry']
  },
  {
    id: 'bk-4',
    name: 'Chocolate Muffin',
    price: 180,
    category: 'Bakery',
    description: 'Double chocolate muffin topped with dark chocolate chips.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=500&q=80',
    tags: ['Double Choco']
  },
  {
    id: 'bk-5',
    name: 'Cinnamon Roll',
    price: 200,
    category: 'Bakery',
    description: 'Warm fluffy swirled dough infused with Korintje cinnamon & cream glaze.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80',
    tags: ['Warm Glaze']
  },
  {
    id: 'bk-6',
    name: 'Banana Bread',
    price: 170,
    category: 'Bakery',
    description: 'Moist slice of toasted banana walnut loaf cake.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1605291443697-7509d385517e?auto=format&fit=crop&w=500&q=80',
    tags: ['Walnut Crunch']
  },

  // 🍳 Breakfast
  {
    id: 'bf-1',
    name: 'Avocado Toast',
    price: 320,
    category: 'Breakfast',
    description: 'Mashed fresh hass avocado on toasted artisan sourdough with chili flakes, seeds & microgreens.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=500&q=80',
    tags: ['Healthy', 'Hass Avocado']
  },
  {
    id: 'bf-2',
    name: 'Cheese Omelette',
    price: 240,
    category: 'Breakfast',
    description: '3-egg fluffy omelette stuffed with melted cheddar cheese and herbs, served with butter toast.',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', '3-Egg Fluffy']
  },
  {
    id: 'bf-3',
    name: 'Veg Breakfast Combo',
    price: 380,
    category: 'Breakfast',
    description: 'Avocado toast slice, grilled tomato, hash brown, sauteed mushrooms and small juice or tea.',
    isVeg: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=500&q=80',
    tags: ['Full Meal', 'Complete Breakfast']
  },
  {
    id: 'bf-4',
    name: 'Pancakes with Maple Syrup',
    price: 340,
    category: 'Breakfast',
    description: 'Stack of 3 fluffy buttermilk pancakes served with Canadian maple syrup & butter pad.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=500&q=80',
    tags: ['Maple Syrup', 'Stack of 3']
  },
  {
    id: 'bf-5',
    name: 'Belgian Waffles',
    price: 360,
    category: 'Breakfast',
    description: 'Warm crispy waffles served with whipped butter, berry compote & maple syrup.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=500&q=80',
    tags: ['Crispy Waffle']
  },
  {
    id: 'bf-6',
    name: 'Granola Bowl',
    price: 320,
    category: 'Breakfast',
    description: 'Greek yogurt topped with toasted honey oats granola, fresh berries and chia seeds.',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=500&q=80',
    tags: ['Greek Yogurt', 'Healthy']
  },

  // ⭐ Signature Specials
  {
    id: 'ss-1',
    name: 'Brijesh Cafe Special Coffee',
    price: 340,
    category: 'Signature Specials',
    description: 'Our house-special double shot iced coffee infused with dark chocolate, hazelnut & gold shimmer.',
    isVeg: true,
    isSpecial: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=80',
    tags: ['House Special ⭐', 'Gold Shimmer']
  },
  {
    id: 'ss-2',
    name: 'Nutella Frappe',
    price: 350,
    category: 'Signature Specials',
    description: 'Thick hazelnut cocoa frappe made with authentic Ferrero Nutella spooned generously.',
    isVeg: true,
    isSpecial: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
    tags: ['Real Nutella', 'Super Thick']
  },
  {
    id: 'ss-3',
    name: 'Loaded Nachos',
    price: 380,
    category: 'Signature Specials',
    description: 'Huge platter of tortilla chips baked with Mexican beans, jalapenos, olives, salsa & cheese sauce.',
    isVeg: true,
    isSpecial: true,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=500&q=80',
    tags: ['Share Platter', 'Triple Cheese']
  },
  {
    id: 'ss-4',
    name: 'Signature Chicken Burger',
    price: 480,
    category: 'Signature Specials',
    description: 'Flame grilled double chicken patty, crispy bacon strip, double cheese, fried egg & truffle mayo.',
    isVeg: false,
    isSpecial: true,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80',
    tags: ['Non-Veg', 'Truffle Mayo', 'Chef Special']
  },
  {
    id: 'ss-5',
    name: 'Triple Cheese Pizza',
    price: 620,
    category: 'Signature Specials',
    description: 'Artisanal sourdough crust topped with Mozzarella, Cheddar & Smoked Gouda cheese drizzle.',
    isVeg: true,
    isSpecial: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    tags: ['3 Cheeses', 'Gourmet Sourdough']
  },

  // 🎉 Combo Offers
  {
    id: 'cb-1',
    name: 'Cappuccino + Croissant',
    price: 320,
    category: 'Combo Offers',
    description: 'Hot velvety Cappuccino paired with a fresh golden French Butter Croissant. Save ₹30!',
    isVeg: true,
    isCombo: true,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80',
    tags: ['Save ₹30', 'Morning Deal']
  },
  {
    id: 'cb-2',
    name: 'Cold Coffee + Fries',
    price: 360,
    category: 'Combo Offers',
    description: 'Chilled Classic Cold Coffee paired with crisp salted French Fries. Save ₹30!',
    isVeg: true,
    isCombo: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80',
    tags: ['Save ₹30', 'Snack Combo']
  },
  {
    id: 'cb-3',
    name: 'Burger + Fries + Coke',
    price: 520,
    category: 'Combo Offers',
    description: 'Classic Veg Burger + Large Peri Peri Fries + Chilled Soft Drink canned. Save ₹70!',
    isVeg: true,
    isCombo: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
    tags: ['Save ₹70', 'Full Meal Combo']
  },
  {
    id: 'cb-4',
    name: 'Pasta + Garlic Bread',
    price: 460,
    category: 'Combo Offers',
    description: 'Choice of White or Red Sauce Pasta served with 2 pcs Cheese Garlic Bread. Save ₹70!',
    isVeg: true,
    isCombo: true,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?auto=format&fit=crop&w=500&q=80',
    tags: ['Save ₹70', 'Italian Feast']
  },
  {
    id: 'cb-5',
    name: 'Pizza + 2 Soft Drinks',
    price: 720,
    category: 'Combo Offers',
    description: 'Medium Farm Fresh Pizza paired with 2 cold cans of Sprite / Coke. Save ₹80!',
    isVeg: true,
    isCombo: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    tags: ['Save ₹80', 'Couple Combo']
  },
  {
    id: 'cb-6',
    name: 'Coffee + Brownie',
    price: 360,
    category: 'Combo Offers',
    description: 'Your choice of Cappuccino or Latte served with a warm Fudgy Chocolate Brownie.',
    isVeg: true,
    isCombo: true,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80',
    tags: ['Sweet Duo', 'Popular']
  },
];

export const REVIEWS = [
  {
    id: 'r-1',
    name: 'Aarav Sharma',
    rating: 5,
    date: 'Yesterday',
    comment: 'The Hazelnut Latte & Paneer Tikka Sandwich here are unbeatable! Direct ordering via table QR on WhatsApp made service super fast.',
    favoriteItem: 'Hazelnut Latte',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r-2',
    name: 'Priya Mehta',
    rating: 5,
    date: '3 days ago',
    comment: 'Brijesh Cafe Special Coffee is pure gold! Loving the UPI QR payment flow at table no 4. Highly recommended cafe in town.',
    favoriteItem: 'Brijesh Cafe Special Coffee',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r-3',
    name: 'Rohan Gupta',
    rating: 5,
    date: '1 week ago',
    comment: 'Amazing place for remote work. Fast Wi-Fi, fantastic White Sauce Pasta, and great cold coffee. Table ordering is so convenient!',
    favoriteItem: 'White Sauce Pasta',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r-4',
    name: 'Ananya Roy',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Loved the Blueberry Muffin and Hot Chocolate! Cozy ambience, friendly staff and seamless online payment option.',
    favoriteItem: 'Blueberry Muffin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80'
  }
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    title: 'Cozy Interior & Seating'
  },
  {
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    title: 'Freshly Brewed Espresso'
  },
  {
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    title: 'Morning Artisanal Bakery'
  },
  {
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    title: 'Fresh Woodfired Pizza'
  },
  {
    url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    title: 'Signature Frappes'
  },
  {
    url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
    title: 'Barista Corner'
  }
];
