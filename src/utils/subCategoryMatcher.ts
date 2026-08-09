import { MenuItem } from '../types';

export interface SubCategoryOption {
  label: string;
}

export const SUB_CATEGORIES_MAP: Record<string, SubCategoryOption[]> = {
  All: [
    { label: 'All Items' },
    { label: 'Cold Coffee' },
    { label: 'Hot Coffee' },
    { label: 'Tea & Chai' },
    { label: 'Green Tea' },
    { label: 'Burgers & Sandwiches' },
    { label: 'Pizza & Pasta' },
    { label: 'Milkshakes & Drinks' },
    { label: 'Desserts & Bakery' },
  ],
  'Hot Coffee': [
    { label: 'All Hot Coffee' },
    { label: 'Espresso & Americano' },
    { label: 'Cappuccino & Latte' },
    { label: 'Mocha & Flavors' },
  ],
  'Cold Coffee': [
    { label: 'All Cold Coffee' },
    { label: 'Classic Cold Coffee' },
    { label: 'Frappes & Blended' },
    { label: 'Cold Brew & Iced Coffee' },
  ],
  Tea: [
    { label: 'All Tea' },
    { label: 'Masala & Milk Chai' },
    { label: 'Green Tea' },
    { label: 'Lemon & Herbal Tea' },
    { label: 'Black Tea & Earl Grey' },
  ],
  Milkshakes: [
    { label: 'All Shakes' },
    { label: 'Chocolate & Oreo' },
    { label: 'Nutty & Butterscotch' },
    { label: 'Vanilla & Berry' },
  ],
  'Mocktails & Refreshers': [
    { label: 'All Refreshers' },
    { label: 'Mojitos & Mint' },
    { label: 'Iced Teas & Lemonades' },
    { label: 'Fizzy Coolers' },
  ],
  Sandwiches: [
    { label: 'All Sandwiches' },
    { label: 'Grilled Sandwiches' },
    { label: 'Paneer & Cheese' },
    { label: 'Club & Toasties' },
  ],
  Burgers: [
    { label: 'All Burgers' },
    { label: 'Classic Veg' },
    { label: 'Paneer & Cheese' },
    { label: 'Spicy Loaded' },
  ],
  Wraps: [
    { label: 'All Wraps' },
    { label: 'Paneer Wraps' },
    { label: 'Veggie Rolls' },
    { label: 'Cheese Rolls' },
  ],
  Pasta: [
    { label: 'All Pasta' },
    { label: 'White Sauce Alfredo' },
    { label: 'Red Sauce Arrabbiata' },
    { label: 'Pink Sauce / Special' },
  ],
  Pizza: [
    { label: 'All Pizza' },
    { label: 'Margherita' },
    { label: 'Veggie Supreme' },
    { label: 'Paneer Special' },
  ],
  Sides: [
    { label: 'All Sides' },
    { label: 'French Fries' },
    { label: 'Garlic Bread' },
    { label: 'Nachos & Bites' },
  ],
  Desserts: [
    { label: 'All Desserts' },
    { label: 'Cakes & Pastries' },
    { label: 'Brownies & Waffles' },
    { label: 'Ice Creams' },
  ],
  Bakery: [
    { label: 'All Bakery' },
    { label: 'Croissants' },
    { label: 'Muffins & Cookies' },
    { label: 'Danish & Breads' },
  ],
  Breakfast: [
    { label: 'All Breakfast' },
    { label: 'Pancakes & Waffles' },
    { label: 'Toast & Avocado' },
    { label: 'Healthy Bowls' },
  ],
  'Signature Specials': [
    { label: 'All Specials' },
    { label: 'Special Coffee' },
    { label: 'Gourmet Bites' },
  ],
  'Combo Offers': [
    { label: 'All Combos' },
    { label: 'Coffee & Snack Combos' },
    { label: 'Meal Combos' },
  ],
};

export function matchSubCategory(item: MenuItem, subCategory: string): boolean {
  if (!subCategory || subCategory === 'All' || subCategory.startsWith('All ')) {
    return true;
  }

  const name = item.name.toLowerCase();
  const desc = (item.description || '').toLowerCase();
  const tags = (item.tags || []).map((t) => t.toLowerCase());
  const category = item.category;

  // Tea options
  if (subCategory === 'Masala & Milk Chai') {
    return name.includes('chai') || name.includes('masala') || name.includes('ginger') || name.includes('elaichi');
  }
  if (subCategory === 'Green Tea' || subCategory === 'Green Tea & Chai') {
    return name.includes('green tea') || tags.includes('detox') || desc.includes('green tea') || name.includes('chai');
  }
  if (subCategory === 'Lemon & Herbal Tea') {
    return name.includes('lemon') || name.includes('chamomile') || name.includes('herbal') || tags.includes('herbal');
  }
  if (subCategory === 'Black Tea & Earl Grey') {
    return name.includes('earl grey') || name.includes('english breakfast') || name.includes('black tea');
  }

  // Coffee options
  if (subCategory === 'Cold Coffee') {
    return category === 'Cold Coffee' || name.includes('cold') || name.includes('iced') || name.includes('frappe') || name.includes('brew');
  }
  if (subCategory === 'Hot Coffee') {
    return category === 'Hot Coffee' || name.includes('hot') || name.includes('espresso') || name.includes('cappuccino') || name.includes('latte');
  }
  if (subCategory === 'Tea & Chai') {
    return category === 'Tea' || name.includes('tea') || name.includes('chai');
  }
  if (subCategory === 'Espresso & Americano') {
    return name.includes('espresso') || name.includes('americano');
  }
  if (subCategory === 'Cappuccino & Latte') {
    return name.includes('cappuccino') || name.includes('latte') || name.includes('macchiato') || name.includes('flat white');
  }
  if (subCategory === 'Mocha & Flavors') {
    return name.includes('mocha') || name.includes('caramel') || name.includes('hazelnut') || name.includes('vanilla') || name.includes('chocolate');
  }
  if (subCategory === 'Classic Cold Coffee') {
    return name.includes('classic cold coffee') || name.includes('cold coffee with ice cream');
  }
  if (subCategory === 'Frappes & Blended') {
    return name.includes('frappe') || desc.includes('blended');
  }
  if (subCategory === 'Cold Brew & Iced Coffee') {
    return name.includes('cold brew') || name.includes('iced') || name.includes('iced latte');
  }

  // Shakes & Drinks
  if (subCategory === 'Milkshakes & Drinks' || subCategory === 'All Shakes') {
    return category === 'Milkshakes' || category === 'Mocktails & Refreshers';
  }
  if (subCategory === 'Chocolate & Oreo') {
    return name.includes('chocolate') || name.includes('oreo') || name.includes('nutella') || name.includes('brownie');
  }
  if (subCategory === 'Nutty & Butterscotch') {
    return name.includes('hazelnut') || name.includes('nut') || name.includes('butterscotch') || name.includes('caramel');
  }
  if (subCategory === 'Vanilla & Berry') {
    return name.includes('vanilla') || name.includes('strawberry') || name.includes('berry') || name.includes('mango');
  }
  if (subCategory === 'Mojitos & Mint') {
    return name.includes('mojito') || name.includes('mint');
  }
  if (subCategory === 'Iced Teas & Lemonades') {
    return name.includes('iced tea') || name.includes('lemonade') || name.includes('citrus');
  }
  if (subCategory === 'Fizzy Coolers') {
    return name.includes('cooler') || name.includes('soda') || name.includes('fizzy') || name.includes('bull');
  }

  // Food
  if (subCategory === 'Burgers & Sandwiches') {
    return category === 'Burgers' || category === 'Sandwiches';
  }
  if (subCategory === 'Pizza & Pasta') {
    return category === 'Pizza' || category === 'Pasta';
  }
  if (subCategory === 'Desserts & Bakery') {
    return category === 'Desserts' || category === 'Bakery' || category === 'Breakfast';
  }
  if (subCategory === 'Grilled Sandwiches') {
    return name.includes('grilled') || desc.includes('grilled');
  }
  if (subCategory === 'Paneer & Cheese') {
    return name.includes('paneer') || name.includes('cheese');
  }
  if (subCategory === 'Club & Toasties') {
    return name.includes('club') || name.includes('toast') || name.includes('toastie');
  }
  if (subCategory === 'Classic Veg') {
    return name.includes('classic') || name.includes('veg');
  }
  if (subCategory === 'Spicy Loaded') {
    return name.includes('spicy') || name.includes('loaded') || name.includes('schezwan') || tags.includes('spicy');
  }
  if (subCategory === 'Paneer Wraps') {
    return name.includes('paneer');
  }
  if (subCategory === 'Veggie Rolls' || subCategory === 'Cheese Rolls') {
    return name.includes('veg') || name.includes('cheese');
  }
  if (subCategory === 'White Sauce Alfredo') {
    return name.includes('white') || name.includes('alfredo') || desc.includes('cream');
  }
  if (subCategory === 'Red Sauce Arrabbiata') {
    return name.includes('red') || name.includes('arrabbiata') || desc.includes('tomato');
  }
  if (subCategory === 'Pink Sauce / Special') {
    return name.includes('pink') || name.includes('mix') || name.includes('special');
  }
  if (subCategory === 'Margherita') {
    return name.includes('margherita');
  }
  if (subCategory === 'Veggie Supreme') {
    return name.includes('veggie') || name.includes('farm') || name.includes('garden');
  }
  if (subCategory === 'Paneer Special') {
    return name.includes('paneer');
  }
  if (subCategory === 'French Fries') {
    return name.includes('fries') || name.includes('fry');
  }
  if (subCategory === 'Garlic Bread') {
    return name.includes('garlic bread');
  }
  if (subCategory === 'Nachos & Bites') {
    return name.includes('nachos') || name.includes('nuggets') || name.includes('bites') || name.includes('cheese balls');
  }
  if (subCategory === 'Cakes & Pastries') {
    return name.includes('cake') || name.includes('pastry') || name.includes('cheesecake');
  }
  if (subCategory === 'Brownies & Waffles') {
    return name.includes('brownie') || name.includes('waffle');
  }
  if (subCategory === 'Ice Creams') {
    return name.includes('ice cream') || name.includes('sundae') || name.includes('scoop');
  }
  if (subCategory === 'Croissants') {
    return name.includes('croissant');
  }
  if (subCategory === 'Muffins & Cookies') {
    return name.includes('muffin') || name.includes('cookie');
  }
  if (subCategory === 'Danish & Breads') {
    return name.includes('danish') || name.includes('bread') || name.includes('bun');
  }
  if (subCategory === 'Pancakes & Waffles') {
    return name.includes('pancake') || name.includes('waffle');
  }
  if (subCategory === 'Toast & Avocado') {
    return name.includes('toast') || name.includes('avocado');
  }
  if (subCategory === 'Healthy Bowls') {
    return name.includes('bowl') || name.includes('oatmeal') || name.includes('fruit');
  }
  if (subCategory === 'Special Coffee') {
    return name.includes('coffee') || name.includes('brew');
  }
  if (subCategory === 'Gourmet Bites') {
    return !name.includes('coffee');
  }
  if (subCategory === 'Coffee & Snack Combos') {
    return name.includes('coffee') || name.includes('tea');
  }
  if (subCategory === 'Meal Combos') {
    return !name.includes('coffee');
  }

  // Fallback substring matching
  const target = subCategory.toLowerCase();
  return name.includes(target) || desc.includes(target) || tags.some((t) => t.includes(target));
}
