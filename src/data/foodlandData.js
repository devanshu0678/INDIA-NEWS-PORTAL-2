export const foodCategories = [
  { id: 'all', name: 'All Items', icon: '🍽️' },
  { id: 'burger', name: 'Burgers', icon: '🍔' },
  { id: 'momos', name: 'Momos', icon: '🥟' },
  { id: 'wrap', name: 'Wraps', icon: '🌯' },
  { id: 'drinks', name: 'Drinks & Shakes', icon: '🥤' },
  { id: 'pizza', name: 'Pizzas', icon: '🍕' },
  { id: 'combo', name: 'High Five Combos', icon: '🔥' }
];

export const foodItems = [
  // BURGERS
  {
    id: 'b1',
    name: 'Veg Aloo Tikki Burger',
    category: 'burger',
    price: 49,
    rating: 4.8,
    reviews: 120,
    badge: 'Bestseller',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy aloo tikki patty topped with fresh lettuce, onions, and creamy mayo in a toasted bun.'
  },
  {
    id: 'b2',
    name: 'Veg Cheese Aloo Tikki',
    category: 'burger',
    price: 65,
    rating: 4.9,
    reviews: 95,
    badge: 'Popular',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy tikki patty layered with a slice of rich melted cheddar cheese and tangy house sauce.'
  },
  {
    id: 'b3',
    name: 'Spicy Paneer Burger',
    category: 'burger',
    price: 69,
    rating: 4.7,
    reviews: 84,
    badge: 'Spicy 🌶️',
    spicy: true,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
    description: 'Marinated crispy paneer block coated in peri-peri spices, jalapenos, and spicy sriracha mayo.'
  },
  {
    id: 'b4',
    name: 'Cheese Burst Burger',
    category: 'burger',
    price: 79,
    rating: 4.9,
    reviews: 140,
    badge: 'Must Try',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    description: 'Double cheese core patty that bursts melted cheese with every single bite.'
  },
  {
    id: 'b5',
    name: 'Foodland Special Burger',
    category: 'burger',
    price: 99,
    rating: 5.0,
    reviews: 210,
    badge: 'Chef Special ⭐',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    description: 'Chef signature burger stacked with double patty, extra cheese, onion rings, and secret spice blend.'
  },
  {
    id: 'b6',
    name: 'Double Patty Burger',
    category: 'burger',
    price: 99,
    rating: 4.8,
    reviews: 110,
    badge: 'Loaded',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1583796859345-2f567b4582f3?auto=format&fit=crop&w=800&q=80',
    description: 'Two golden grilled patties topped with caramelized onions, gherkins, and smoked bbq dressing.'
  },
  {
    id: 'b7',
    name: 'Spicy Mexican Burger',
    category: 'burger',
    price: 109,
    rating: 4.7,
    reviews: 78,
    badge: 'Spicy 🌶️',
    spicy: true,
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=800&q=80',
    description: 'Loaded with Mexican salsa, fiery jalapenos, crispy nachos, and spicy chipotle sauce.'
  },
  {
    id: 'b8',
    name: 'Peri Peri Burger',
    category: 'burger',
    price: 119,
    rating: 4.9,
    reviews: 165,
    badge: 'Hot Seller',
    spicy: true,
    image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=800&q=80',
    description: 'African red chili peri-peri dusted patty with liquid cheese and crunchy iceberg lettuce.'
  },

  // MOMOS
  {
    id: 'm1',
    name: 'Steam Momos (8 Pcs)',
    category: 'momos',
    price: 40,
    rating: 4.8,
    reviews: 190,
    badge: 'Classic',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    description: 'Soft steamed dumplings stuffed with finely chopped fresh vegetables & served with spicy chutney.'
  },
  {
    id: 'm2',
    name: 'Fried Momos (8 Pcs)',
    category: 'momos',
    price: 50,
    rating: 4.9,
    reviews: 230,
    badge: 'Crunchy',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80',
    description: 'Deep fried golden crisp momos served with red chili garlic chutney and mayonnaise.'
  },
  {
    id: 'm3',
    name: 'Paneer Steam Momos',
    category: 'momos',
    price: 60,
    rating: 4.8,
    reviews: 115,
    badge: 'Rich Paneer',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    description: 'Stuffed with soft shredded cottage cheese, herbs, and mild aromatic spices.'
  },
  {
    id: 'm4',
    name: 'Paneer Fried Momos',
    category: 'momos',
    price: 69,
    rating: 4.9,
    reviews: 145,
    badge: 'Popular',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80',
    description: 'Golden fried paneer stuffed momos with extra crisp coating and spicy red dip.'
  },
  {
    id: 'm5',
    name: 'Kurkure Momos',
    category: 'momos',
    price: 75,
    rating: 5.0,
    reviews: 310,
    badge: 'Super Bestseller ⭐',
    spicy: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-crunchy cornflake crusted momos tossed in chatpata masala and liquid cheese sauce.'
  },
  {
    id: 'm6',
    name: 'Afghani Momos',
    category: 'momos',
    price: 99,
    rating: 4.9,
    reviews: 180,
    badge: 'Creamy Delicacy',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    description: 'Tandoori roasted momos tossed in rich rich cashew malai cream, butter, and oregano.'
  },

  // WRAPS
  {
    id: 'w1',
    name: 'Veg Loaded Wrap',
    category: 'wrap',
    price: 40,
    rating: 4.7,
    reviews: 65,
    badge: 'Quick Bite',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    description: 'Warm tortilla wrapped with crisp veggies, mint mayo, and tangy tomato dressing.'
  },
  {
    id: 'w2',
    name: 'Aloo Tikki Wrap',
    category: 'wrap',
    price: 50,
    rating: 4.8,
    reviews: 90,
    badge: 'Crispy',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1604908176997-4319c4e2eaa7?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy aloo tikki wrapped with sliced onions, crunchy cabbage, and chipotle sauce.'
  },
  {
    id: 'w3',
    name: 'Paneer Tikka Wrap',
    category: 'wrap',
    price: 80,
    rating: 4.9,
    reviews: 140,
    badge: 'Protein Packed',
    spicy: true,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    description: 'Grilled paneer cubes marinated in tandoori spices, wrapped in a soft warm roll.'
  },

  // DRINKS & SHAKES
  {
    id: 'd1',
    name: 'Chilled Cold Drink',
    category: 'drinks',
    price: 30,
    rating: 4.9,
    reviews: 200,
    badge: 'Chilled ❄️',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=800&q=80',
    description: 'Choice of Coca-Cola, Thums Up, Sprite, or Fanta served ice-chilled. Price as per MRP.'
  },
  {
    id: 'd2',
    name: 'Oreo Thick Shake',
    category: 'drinks',
    price: 60,
    rating: 4.9,
    reviews: 280,
    badge: 'Customer Fav',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    description: 'Rich vanilla ice cream blended with crushed Oreo cookies, topped with chocolate drizzle.'
  },
  {
    id: 'd3',
    name: 'KitKat Chocolate Shake',
    category: 'drinks',
    price: 70,
    rating: 4.9,
    reviews: 210,
    badge: 'Choco Delight',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1625944525533-473f1b3d54b3?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy KitKat wafer bars blended into thick chocolate fudge shake with whipped cream.'
  },
  {
    id: 'd4',
    name: 'Dark Chocolate Shake',
    category: 'drinks',
    price: 79,
    rating: 5.0,
    reviews: 195,
    badge: 'Indulgent',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80',
    description: 'Pure 70% dark Belgian cocoa blended into a velvety rich gourmet milkshake.'
  },

  // PIZZAS (Supports multiple sizes!)
  {
    id: 'p1',
    name: 'Classic Margherita Pizza',
    category: 'pizza',
    hasSizes: true,
    sizes: [
      { name: 'Small (7")', price: 99 },
      { name: 'Medium (9")', price: 149 }
    ],
    price: 99,
    rating: 4.8,
    reviews: 150,
    badge: 'Italian Classic',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80',
    description: 'Hand-tossed crust loaded with 100% real mozzarella cheese, basil, and San Marzano tomato sauce.'
  },
  {
    id: 'p2',
    name: 'Cheese Onion Pizza',
    category: 'pizza',
    hasSizes: true,
    sizes: [
      { name: 'Small (7")', price: 99 },
      { name: 'Medium (9")', price: 149 }
    ],
    price: 99,
    rating: 4.7,
    reviews: 110,
    badge: 'Crispy Onion',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1601924928376-0a9a3a3a73f0?auto=format&fit=crop&w=800&q=80',
    description: 'Topped with crunchy red onions, garlic seasoning, and extra mozzarella cheese.'
  },
  {
    id: 'p3',
    name: 'Cheese Corn Pizza',
    category: 'pizza',
    hasSizes: true,
    sizes: [
      { name: 'Small (7")', price: 99 },
      { name: 'Medium (9")', price: 149 }
    ],
    price: 99,
    rating: 4.9,
    reviews: 185,
    badge: 'Sweet & Cheesy',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1601924638867-3ec3c2f9b7c5?auto=format&fit=crop&w=800&q=80',
    description: 'Juicy golden sweet corn kernels spread over a thick layer of stringy mozzarella cheese.'
  },
  {
    id: 'p4',
    name: 'Deluxe Sweet Corn Pizza',
    category: 'pizza',
    hasSizes: false,
    price: 120,
    rating: 4.8,
    reviews: 95,
    badge: 'Deluxe',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1548365328-8b849e99f8b4?auto=format&fit=crop&w=800&q=80',
    description: 'Loaded sweet corn with herbs, garlic butter crust, and creamy cheese blend.'
  },
  {
    id: 'p5',
    name: 'Fresh Paneer Special Pizza',
    category: 'pizza',
    hasSizes: false,
    price: 129,
    rating: 4.9,
    reviews: 210,
    badge: 'Paneer Loaded',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    description: 'Soft tandoori marinated paneer cubes, capsicum, onions, and red paprika.'
  },
  {
    id: 'p6',
    name: 'Onion Tomato Paneer Pizza',
    category: 'pizza',
    hasSizes: false,
    price: 149,
    rating: 4.8,
    reviews: 130,
    badge: 'Trio Toppings',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    description: 'Triple topping combo of fresh tomatoes, crunchy onions, and spiced paneer chunks.'
  },
  {
    id: 'p7',
    name: 'Foodland Special Pizza',
    category: 'pizza',
    hasSizes: true,
    sizes: [
      { name: 'Small (7")', price: 99 },
      { name: 'Medium (9")', price: 149 }
    ],
    price: 99,
    rating: 5.0,
    reviews: 320,
    badge: 'Ultimate Special ⭐',
    spicy: false,
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80',
    description: 'All-star pizza loaded with paneer, corn, capsicum, olives, double cheese, and secret dip.'
  },

  // HIGH FIVE COMBOS
  {
    id: 'c1',
    name: 'Foodland High Five Combo',
    category: 'combo',
    price: 199,
    rating: 5.0,
    reviews: 450,
    badge: '🔥 BEST VALUE COMBO',
    spicy: false,
    isCombo: true,
    comboItems: ['🍔 1x Veg Burger', '🍕 1x Personal Pizza', '🥟 4x Steam Momos', '🌯 1x Veg Wrap', '🥤 1x Chilled Drink'],
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80',
    description: 'The ultimate feast! Get a Burger + Pizza + Momos + Wrap + Chilled Drink all in one mega combo deal at just ₹199!'
  }
];
