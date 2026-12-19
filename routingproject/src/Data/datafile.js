
const electronicsProducts = [
  // MOBILES (1–10)
  {
    id: 1, name: "iPhone 16 Pro", brand: "Apple",
    category: "Mobiles", price: 119900, originalPrice: 129900,
    rating: 4.8, reviewCount: 2450, stock: 15,
    color: "Natural Titanium", description: "Premium Apple smartphone with advanced camera.",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
    inStock: true
  },
  {
    id: 2, name: "Samsung Galaxy S25", brand: "Samsung",
    category: "Mobiles", price: 79999, originalPrice: 89999,
    rating: 4.7, reviewCount: 1800, stock: 20,
    color: "Blue", description: "Flagship Android smartphone.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    inStock: true
  },
  {
    id: 3, name: "OnePlus 13", brand: "OnePlus",
    category: "Mobiles", price: 69999, originalPrice: 74999,
    rating: 4.6, reviewCount: 1200, stock: 12,
    color: "Black", description: "High-performance smartphone.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    inStock: true
  },
  {
    id: 4, name: "Google Pixel 9", brand: "Google",
    category: "Mobiles", price: 74999, originalPrice: 79999,
    rating: 4.5, reviewCount: 950, stock: 8,
    color: "White", description: "Smartphone with excellent computational photography.",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    inStock: true
  },
  {
    id: 5, name: "Redmi Note 14 Pro", brand: "Xiaomi",
    category: "Mobiles", price: 24999, originalPrice: 27999,
    rating: 4.4, reviewCount: 2100, stock: 30,
    color: "Purple", description: "Feature-packed budget smartphone.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    inStock: true
  },
  {
    id: 6, name: "iPhone 15", brand: "Apple",
    category: "Mobiles", price: 59900, originalPrice: 69900,
    rating: 4.7, reviewCount: 3200, stock: 18,
    color: "Pink", description: "Apple smartphone with powerful performance.",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
    inStock: true
  },
  {
    id: 7, name: "Samsung Galaxy A55", brand: "Samsung",
    category: "Mobiles", price: 36999, originalPrice: 39999,
    rating: 4.3, reviewCount: 870, stock: 0,
    color: "Blue", description: "Mid-range smartphone with AMOLED display.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    inStock: false
  },
  {
    id: 8, name: "Nothing Phone 2a", brand: "Nothing",
    category: "Mobiles", price: 23999, originalPrice: 25999,
    rating: 4.4, reviewCount: 760, stock: 22,
    color: "White", description: "Unique smartphone with transparent design.",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    inStock: true
  },
  {
    id: 9, name: "Vivo V40", brand: "Vivo",
    category: "Mobiles", price: 34999, originalPrice: 37999,
    rating: 4.2, reviewCount: 540, stock: 10,
    color: "Silver", description: "Stylish smartphone with portrait camera.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    inStock: true
  },
  {
    id: 10, name: "Motorola Edge 50", brand: "Motorola",
    category: "Mobiles", price: 27999, originalPrice: 31999,
    rating: 4.3, reviewCount: 630, stock: 14,
    color: "Green", description: "Slim smartphone with curved display.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    inStock: true
  },

  // LAPTOPS (11–20)
  {
    id: 11, name: "MacBook Air M3", brand: "Apple",
    category: "Laptops", price: 114900, originalPrice: 124900,
    rating: 4.9, reviewCount: 1600, stock: 10,
    color: "Silver", description: "Lightweight laptop powered by Apple M3.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    inStock: true
  },
  {
    id: 12, name: "Dell Inspiron 15", brand: "Dell",
    category: "Laptops", price: 58990, originalPrice: 64990,
    rating: 4.4, reviewCount: 890, stock: 16,
    color: "Silver", description: "Everyday laptop for work and study.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    inStock: true
  },
  {
    id: 13, name: "HP Pavilion 14", brand: "HP",
    category: "Laptops", price: 62990, originalPrice: 69990,
    rating: 4.3, reviewCount: 720, stock: 12,
    color: "Blue", description: "Compact laptop for productivity.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
    inStock: true
  },
  {
    id: 14, name: "ASUS Vivobook 16", brand: "ASUS",
    category: "Laptops", price: 67990, originalPrice: 72990,
    rating: 4.5, reviewCount: 1100, stock: 9,
    color: "Black", description: "Large-screen laptop for everyday tasks.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    inStock: true
  },
  {
    id: 15, name: "Lenovo IdeaPad Slim 5", brand: "Lenovo",
    category: "Laptops", price: 54990, originalPrice: 59990,
    rating: 4.4, reviewCount: 650, stock: 20,
    color: "Grey", description: "Slim laptop for students and professionals.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
    inStock: true
  },
  {
    id: 16, name: "Acer Aspire 7", brand: "Acer",
    category: "Laptops", price: 62990, originalPrice: 68990,
    rating: 4.2, reviewCount: 510, stock: 7,
    color: "Black", description: "Performance laptop for multitasking.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    inStock: true
  },
  {
    id: 17, name: "MacBook Pro 14", brand: "Apple",
    category: "Laptops", price: 169900, originalPrice: 179900,
    rating: 4.9, reviewCount: 980, stock: 5,
    color: "Space Black", description: "Professional laptop for demanding workflows.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    inStock: true
  },
  {
    id: 18, name: "MSI Thin 15", brand: "MSI",
    category: "Laptops", price: 74990, originalPrice: 79990,
    rating: 4.5, reviewCount: 430, stock: 0,
    color: "Black", description: "Gaming laptop with dedicated graphics.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
    inStock: false
  },
  {
    id: 19, name: "HP Victus 15", brand: "HP",
    category: "Laptops", price: 79990, originalPrice: 84990,
    rating: 4.4, reviewCount: 690, stock: 8,
    color: "Blue", description: "Gaming laptop for entertainment and work.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
    inStock: true
  },
  {
    id: 20, name: "Lenovo LOQ", brand: "Lenovo",
    category: "Laptops", price: 84990, originalPrice: 89990,
    rating: 4.6, reviewCount: 560, stock: 11,
    color: "Grey", description: "Gaming laptop with powerful hardware.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
    inStock: true
  },

  // HEADPHONES (21–30)
  {
    id: 21, name: "Sony WH-1000XM5", brand: "Sony",
    category: "Headphones", price: 29990, originalPrice: 34990,
    rating: 4.8, reviewCount: 1900, stock: 14,
    color: "Black", description: "Wireless headphones with noise cancellation.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    inStock: true
  },
  {
    id: 22, name: "Apple AirPods Max", brand: "Apple",
    category: "Headphones", price: 59900, originalPrice: 64900,
    rating: 4.7, reviewCount: 1100, stock: 6,
    color: "Silver", description: "Premium over-ear wireless headphones.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
    inStock: true
  },
  {
    id: 23, name: "JBL Tune 760NC", brand: "JBL",
    category: "Headphones", price: 5999, originalPrice: 7999,
    rating: 4.3, reviewCount: 870, stock: 25,
    color: "Black", description: "Affordable noise-cancelling headphones.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
    inStock: true
  },
  {
    id: 24, name: "Bose QuietComfort", brand: "Bose",
    category: "Headphones", price: 26900, originalPrice: 29900,
    rating: 4.8, reviewCount: 940, stock: 8,
    color: "Black", description: "Comfortable headphones with noise cancellation.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    inStock: true
  },
  {
    id: 25, name: "Boat Rockerz 550", brand: "boAt",
    category: "Headphones", price: 1999, originalPrice: 3999,
    rating: 4.1, reviewCount: 2100, stock: 40,
    color: "Blue", description: "Wireless headphones with long battery life.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
    inStock: true
  },
  {
    id: 26, name: "Sennheiser HD 450BT", brand: "Sennheiser",
    category: "Headphones", price: 8990, originalPrice: 10990,
    rating: 4.5, reviewCount: 630, stock: 10,
    color: "Black", description: "Wireless headphones with detailed sound.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    inStock: true
  },
  {
    id: 27, name: "Samsung Galaxy Buds3", brand: "Samsung",
    category: "Headphones", price: 12999, originalPrice: 14999,
    rating: 4.4, reviewCount: 510, stock: 0,
    color: "White", description: "Compact wireless Bluetooth earbuds.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
    inStock: false
  },
  {
    id: 28, name: "OnePlus Buds 3", brand: "OnePlus",
    category: "Headphones", price: 5499, originalPrice: 6999,
    rating: 4.3, reviewCount: 760, stock: 18,
    color: "Grey", description: "Wireless earbuds with active noise cancellation.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
    inStock: true
  },
  {
    id: 29, name: "Realme Buds Air 6", brand: "Realme",
    category: "Headphones", price: 3299, originalPrice: 3999,
    rating: 4.2, reviewCount: 450, stock: 22,
    color: "Green", description: "Affordable wireless earbuds.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
    inStock: true
  },
  {
    id: 30, name: "JBL Live 770NC", brand: "JBL",
    category: "Headphones", price: 9999, originalPrice: 12999,
    rating: 4.5, reviewCount: 390, stock: 13,
    color: "Black", description: "Over-ear headphones with adaptive noise cancellation.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
    inStock: true
  },

  // SPEAKERS (31–33)
  {
    id: 31, name: "JBL Flip 6", brand: "JBL",
    category: "Speakers", price: 9999, originalPrice: 11999,
    rating: 4.6, reviewCount: 720, stock: 17,
    color: "Black", description: "Portable waterproof Bluetooth speaker.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    inStock: true
  },
  {
    id: 32, name: "Sony SRS-XB100", brand: "Sony",
    category: "Speakers", price: 4499, originalPrice: 4999,
    rating: 4.3, reviewCount: 420, stock: 24,
    color: "Blue", description: "Compact portable Bluetooth speaker.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    inStock: true
  },
  {
    id: 33, name: "Bose SoundLink Flex", brand: "Bose",
    category: "Speakers", price: 14900, originalPrice: 16900,
    rating: 4.7, reviewCount: 560, stock: 0,
    color: "White", description: "Premium portable Bluetooth speaker.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    inStock: false
  },

  // SMART HOME (34–37)
  {
    id: 34, name: "Echo Dot 5th Gen", brand: "Amazon",
    category: "Smart Home", price: 5499, originalPrice: 6499,
    rating: 4.5, reviewCount: 1300, stock: 30,
    color: "Charcoal", description: "Smart speaker with Alexa voice assistant.",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500",
    inStock: true
  },
  {
    id: 35, name: "Google Nest Mini", brand: "Google",
    category: "Smart Home", price: 3999, originalPrice: 4499,
    rating: 4.3, reviewCount: 680, stock: 19,
    color: "Chalk", description: "Compact smart speaker with Google Assistant.",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500",
    inStock: true
  },
  {
    id: 36, name: "Philips Smart Bulb", brand: "Philips",
    category: "Smart Home", price: 1299, originalPrice: 1599,
    rating: 4.2, reviewCount: 350, stock: 45,
    color: "White", description: "Smart LED bulb with app-based controls.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    inStock: true
  },
  {
    id: 37, name: "TP-Link Tapo Camera", brand: "TP-Link",
    category: "Smart Home", price: 2499, originalPrice: 2999,
    rating: 4.4, reviewCount: 520, stock: 12,
    color: "White", description: "Indoor Wi-Fi security camera.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=500",
    inStock: true
  },

  // TELEVISIONS (38–40)
  {
    id: 38, name: "Samsung Crystal 4K TV", brand: "Samsung",
    category: "Televisions", price: 42990, originalPrice: 49990,
    rating: 4.5, reviewCount: 870, stock: 7,
    color: "Black", description: "Smart 4K television with vivid colours.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
    inStock: true
  },
  {
    id: 39, name: "LG OLED C4", brand: "LG",
    category: "Televisions", price: 129990, originalPrice: 149990,
    rating: 4.9, reviewCount: 420, stock: 4,
    color: "Black", description: "Premium OLED smart television.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
    inStock: true
  },
  {
    id: 40, name: "Sony Bravia 3", brand: "Sony",
    category: "Televisions", price: 59990, originalPrice: 67990,
    rating: 4.6, reviewCount: 510, stock: 0,
    color: "Black", description: "Smart television with 4K picture quality.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
    inStock: false
  },

  // CAMERAS (41–44)
  {
    id: 41, name: "Canon EOS R50", brand: "Canon",
    category: "Cameras", price: 69990, originalPrice: 74990,
    rating: 4.7, reviewCount: 380, stock: 6,
    color: "Black", description: "Mirrorless camera for photography and video.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    inStock: true
  },
  {
    id: 42, name: "Sony Alpha A6400", brand: "Sony",
    category: "Cameras", price: 79990, originalPrice: 84990,
    rating: 4.8, reviewCount: 450, stock: 5,
    color: "Black", description: "Mirrorless camera with fast autofocus.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    inStock: true
  },
  {
    id: 43, name: "Nikon Z50", brand: "Nikon",
    category: "Cameras", price: 72990, originalPrice: 78990,
    rating: 4.5, reviewCount: 290, stock: 9,
    color: "Black", description: "Compact mirrorless camera for creators.",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500",
    inStock: true
  },
  {
    id: 44, name: "GoPro Hero 12", brand: "GoPro",
    category: "Cameras", price: 34990, originalPrice: 39990,
    rating: 4.6, reviewCount: 620, stock: 0,
    color: "Black", description: "Action camera for adventure recording.",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500",
    inStock: false
  },

  // WEARABLES (45–48)
  {
    id: 45, name: "Apple Watch Series 10", brand: "Apple",
    category: "Wearables", price: 46900, originalPrice: 49900,
    rating: 4.8, reviewCount: 780, stock: 10,
    color: "Silver", description: "Smartwatch with fitness and health tracking.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    inStock: true
  },
  {
    id: 46, name: "Samsung Galaxy Watch 7", brand: "Samsung",
    category: "Wearables", price: 29999, originalPrice: 32999,
    rating: 4.5, reviewCount: 490, stock: 13,
    color: "Green", description: "Smartwatch with fitness tracking features.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    inStock: true
  },
  {
    id: 47, name: "Noise ColorFit Pro 5", brand: "Noise",
    category: "Wearables", price: 3999, originalPrice: 4999,
    rating: 4.2, reviewCount: 920, stock: 25,
    color: "Black", description: "Affordable smartwatch with activity tracking.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500",
    inStock: true
  },
  {
    id: 48, name: "Fitbit Charge 6", brand: "Fitbit",
    category: "Wearables", price: 14999, originalPrice: 16999,
    rating: 4.4, reviewCount: 350, stock: 8,
    color: "Black", description: "Fitness tracker with heart-rate monitoring.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500",
    inStock: true
  },

  // ACCESSORIES (49–50)
  {
    id: 49, name: "Samsung 45W Charger", brand: "Samsung",
    category: "Accessories", price: 2499, originalPrice: 2999,
    rating: 4.5, reviewCount: 640, stock: 35,
    color: "Black", description: "Fast USB-C wall charger.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
    inStock: true
  },
  {
    id: 50, name: "Logitech MX Master 3S", brand: "Logitech",
    category: "Accessories", price: 9995, originalPrice: 11995,
    rating: 4.8, reviewCount: 520, stock: 11,
    color: "Graphite", description: "Wireless ergonomic mouse for productivity.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    inStock: true
  }
];

export default electronicsProducts;
