export type MenuItemRow = {
  name: string
  price?: string
  secondPrice?: string
  note?: string
}

export type MenuSectionBlock = {
  heading: string
  subtitle?: string
  priceColumns?: [string] | [string, string]
  items: MenuItemRow[]
}

export const categoryPageMap: Record<string, number> = {
  'hot-beverages': 1,
  'special-chai': 1,
  chaat: 3,
  'tea-time-snacks': 4,
  corn: 4,
  pakoras: 4,
  sandwiches: 5,
  'tapriwala-special-sandwiches': 6,
  'wraps-rolls': 6,
  desserts: 6,
  'iced-tea-coolers': 7,
  milkshakes: 8,
}

export const teaCombinationRows: MenuItemRow[] = [
  { name: 'Any 1 Flavour', price: '40' },
  { name: 'Any 2 Flavour', price: '45' },
  { name: 'Any 3 Flavour', price: '50' },
]

export const teaFlavourGrid = [
  'Pudina (Mint)',
  'Masala',
  'Lemongrass',
  'Lemon',
  'Elaichi (Cardamom)',
  'Adrak (Ginger)',
]

export const teaSpecials: MenuItemRow[] = [
  { name: "Tapriwala's Special", price: '₹ 45 / 65' },
  { name: "Tapriwala's Special with Kesar", price: '₹ 55 / 75' },
]

export const weRecommendTwoFlavours = [
  'Adrak Elaichi',
  'Elaichi Pudina',
  'Adrak Pudina',
  'Masala Pudina',
  'Adrak Masala',
  'Adrak Lemongrass',
  'Elaichi Masala',
]

export const weRecommendThreeFlavours = [
  'Adrak Elaichi Pudina',
  'Adrak Elaichi Lemongrass',
  'Adrak Pudina Masala',
  'Adrak Pudina Lemongrass',
  'Adrak Pudina Dalchini',
  'Elaichi Pudina Masala',
]

export const desiFlavours: MenuItemRow[] = [
  { name: 'Plain', price: '30' },
  { name: 'Adrak (Ginger)', price: '38' },
  { name: 'Elaichi (Cardamom)', price: '38' },
  { name: 'Pudina (Mint)', price: '38' },
  { name: 'Lemongrass', price: '38' },
]

export const exoticFlavours: MenuItemRow[] = [
  { name: 'Kesar (Saffron)', price: '45', secondPrice: '68' },
  { name: 'Dalchini (Cinnamon)', price: '38', secondPrice: '58' },
  { name: 'Saunf (Fennel)', price: '38', secondPrice: '58' },
  { name: 'Masala', price: '38', secondPrice: '58' },
  { name: 'Laung (Clove)', price: '38', secondPrice: '58' },
]

export const vadaPavSection: MenuSectionBlock = {
  heading: 'Vada Pav',
  subtitle: 'Add Cheese for ₹20, Mayo for ₹15 & Butter for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Plain', price: '45' },
    { name: 'Cheese', price: '60' },
    { name: 'Schezwan / with Cheese', price: '60/80' },
    { name: 'Peri Peri / with Cheese', price: '60/80' },
    { name: 'Finger / with Cheese', price: '75/95' },
    { name: 'Jain / with Cheese', price: '60/80' },
    { name: 'Tandoori / with Cheese', price: '60/80' },
    { name: 'Mac n Cheese', price: '75' },
    { name: 'Masala / with Cheese', price: '100/120' },
  ],
}

export const chitChaatSection: MenuSectionBlock = {
  heading: 'Chit Chaat',
  subtitle: 'Add Cheese for ₹20, Mayo for ₹15 & Butter for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Sev Puri', price: '90' },
    { name: 'Bhel Puri', price: '90' },
    { name: 'Dahi Papdi Chaat', price: '90' },
    { name: 'Khakra Chaat', price: '100' },
    { name: 'Dal Pakwan', price: '110' },
    { name: 'Dahi Batata Vada', price: '90' },
    { name: 'Samosa Dahi Chaat', price: '100' },
    { name: 'Nacho Chaat', price: '90' },
    { name: 'Lays Chaat', price: '90' },
    { name: 'Murukku Bhel', price: '100' },
    { name: 'Chana Jor Garam', price: '100' },
    { name: 'Dahi Chana Jor', price: '110' },
  ],
}

export const teaTimeSnackSection: MenuSectionBlock = {
  heading: 'Tea Time Snack',
  priceColumns: ['₹'],
  items: [
    { name: 'Khaari (3 pcs)', price: '30' },
    { name: 'Samosa (1 pc)', price: '35' },
    { name: 'Bun Maska', price: '45' },
    { name: 'Bun Maska with Jam', price: '50' },
    { name: 'Bun Chutney Maska', price: '50' },
    { name: 'Cheesy Samosa (1 pc)', price: '45' },
    { name: 'Cookies (Ask for options)' },
  ],
}

export const cornSection: MenuSectionBlock = {
  heading: 'Corn',
  subtitle: 'Add Cheese for ₹20 & Butter for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Plain Salted', price: '80' },
    { name: 'Salt & Pepper', price: '80' },
    { name: 'Masala', price: '80' },
    { name: 'Pizza', price: '100' },
    { name: 'Schezwan', price: '100' },
    { name: 'Peri Peri Cheese', price: '100' },
    { name: 'Mayo Cheese Veg', price: '100' },
    { name: 'Butter Garlic & Herbs', price: '100' },
    { name: 'Chilly Cheese', price: '100' },
    { name: 'Chilly Cheese Garlic', price: '100' },
  ],
}

export const pakorasSection: MenuSectionBlock = {
  heading: 'Pakoras',
  subtitle: 'Add Cheese for ₹20, Mayo for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Mirchi Masala Vada', price: '50' },
    { name: 'Moong Dal Vada', price: '70' },
    { name: 'Bread Pakora', price: '60' },
    { name: 'Bread Chutney Pakora', price: '60' },
    { name: 'Bread Cheese Pakora', price: '80' },
    { name: 'Masala Bread Pakora', price: '80' },
    { name: 'Capsicum Pakora', price: '70' },
    { name: 'Cucumber Pakora', price: '70' },
    { name: 'Aloo Pakora', price: '70' },
    { name: 'Paneer Pakora', price: '100' },
    { name: 'Assorted Pakora Basket', price: '130' },
  ],
}

export const sandwichesLeftSection: MenuSectionBlock = {
  heading: 'Sandwiches',
  subtitle: 'Add Wheat Bread for ₹15, Cheese for ₹20, Mayo for ₹15 & Butter for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Veg Cheese Club Sandwich', price: '120' },
    { name: 'Veg Cheese Grilled Sandwich', price: '140' },
    { name: 'Cheese Chilli Sandwich', price: '105' },
    { name: 'Masala Aloo Sandwich', price: '95' },
    { name: 'Pizza Sandwich', price: '135' },
    { name: 'Batata Vada Sandwich', price: '115' },
    { name: 'Samosa Sandwich', price: '125' },
    { name: 'Sub Sandwich', price: '135' },
    { name: 'Bread Butter', price: '60/65' },
    { name: 'Bread Butter Jam', price: '65/70' },
    { name: 'Chutney Sandwich', price: '70/75' },
    { name: 'Jam Cheese Sandwich', price: '100/110' },
    { name: 'Cheese Sandwich', price: '90/100' },
    { name: 'Chutney Cheese Sandwich', price: '95/105' },
    { name: 'Tandoori Grill Sandwich', price: '145' },
  ],
}

export const sandwichesRightSection: MenuSectionBlock = {
  heading: 'Tapriwala Special Sandwiches',
  subtitle: 'Add Wheat Bread for ₹15, Cheese for ₹20, Mayo for ₹15 & Butter for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Bombay Sandwich', price: '80' },
    { name: 'Murukku Sandwich', price: '90' },
    { name: 'Nutella Sandwich', price: '125/145' },
    { name: 'Corn Cheese Capsicum Sandwich', price: '125' },
    { name: 'Peri Peri Sandwich', price: '135' },
    { name: 'Cheesy Chocolate Sandwich', price: '135' },
    { name: 'Chilly Cheese Garlic Sandwich', price: '115' },
    { name: 'Paneer Chilly Cheese Sandwich', price: '145' },
    { name: 'Paneer Cheese Burst Sandwich', price: '155' },
    { name: 'Paneer Makhni Sandwich', price: '145' },
    { name: 'Bombay Chilly Cheese Sandwich', price: '125' },
    { name: 'Lays Sandwich', price: '155' },
    { name: 'Mexican Sandwich', price: '140+' },
    { name: 'Macaroni Cheese Burst Sandwich', price: '140+' },
    { name: 'Cheese Burst Pizza Sandwich', price: '180+' },
    { name: 'Special Peri Peri Sandwich', price: '185' },
    { name: 'Tapriwala Special Sandwich', price: '175' },
  ],
}

export const wrapsSection: MenuSectionBlock = {
  heading: 'Wraps & Rolls',
  subtitle: 'Add Cheese for ₹20, Mayo for ₹15 & Butter for ₹15',
  priceColumns: ['₹'],
  items: [
    { name: 'Cheesy Paneer', price: '130' },
    { name: 'Cheesy Aloo', price: '120' },
    { name: 'Schezwan', price: '130' },
    { name: 'Tandoori Veg', price: '130' },
    { name: 'Mexican', price: '130' },
    { name: 'Paneer Makhani', price: '130' },
    { name: 'Tapriwala Special Crunchy', price: '140' },
  ],
}

export const dessertSection: MenuSectionBlock = {
  heading: 'Dessert',
  priceColumns: ['₹'],
  items: [
    { name: 'Brownie with Icecream', price: '120' },
    { name: 'Vanilla Brownie Sundae', price: '100' },
    { name: 'Sizzling Brownie', price: '220' },
  ],
}

export const icedTeaSection: MenuSectionBlock = {
  heading: 'Iced Tea',
  subtitle: 'With Green Tea for ₹150',
  priceColumns: ['₹'],
  items: [
    { name: 'Lemon', price: '100' },
    { name: 'Lemon Mint', price: '100' },
    { name: 'Peach', price: '120' },
    { name: 'Green Apple', price: '120' },
    { name: 'Strawberry', price: '120' },
    { name: 'Orange', price: '120' },
    { name: 'Lychee', price: '120' },
    { name: 'Mojito', price: '120' },
    { name: 'Combination of any 2 Flavours', price: '140' },
  ],
}

export const coolersSection: MenuSectionBlock = {
  heading: 'Refreshing Coolers',
  priceColumns: ['₹'],
  items: [
    {
      name: 'The Blue One',
      note: 'Blue Curacao Mojito with Fresh Lime, Mint & Lots of Ice',
      price: '80',
    },
    {
      name: 'Kiwi Blast',
      note: 'Kiwi crush with Lemon, Salt & Lots of Ice',
      price: '80',
    },
    {
      name: 'Desi Summer Refresher',
      note: '100% Natural & Fresh — Fennel (Saunf) & Cumin (Jeera) with Lemon & Mint',
      price: '80',
    },
    {
      name: 'Lemon Juice',
      note: 'The Classic Lemonade — Mint, Jeera, Black Pepper & Salt',
      price: '50',
    },
  ],
}

export const milkshakesSection: MenuSectionBlock = {
  heading: 'Milkshakes',
  priceColumns: ['₹'],
  items: [
    { name: 'Chocolate', price: '150' },
    { name: 'Vanilla', price: '150' },
    { name: 'Paan', price: '150' },
    { name: 'Gulkand', price: '150' },
    { name: 'Thandai', price: '150' },
    { name: 'Strawberry', price: '150' },
    { name: 'Butterscotch', price: '150' },
    { name: 'Brownie', price: '170' },
    { name: 'Nutella', price: '180' },
    { name: 'KitKat', price: '170' },
    { name: 'Milo', price: '170' },
    { name: 'Ferrero Rocher', price: '190' },
    { name: 'Oreo Vanilla', price: '170' },
    { name: 'Oreo Chocolate', price: '170' },
    { name: 'Bourbon', price: '140' },
    { name: 'Parle-G Bournvita', price: '160' },
    { name: 'Childhood', price: '170' },
    { name: 'Oreo Frappe', price: '170' },
    { name: 'Dark Fantasy', price: '170' },
    { name: 'Oreo Nutella', price: '220' },
    { name: 'Brownie Nutella', price: '220' },
    { name: 'Kitkat Nutella', price: '230' },
    { name: 'Ferrero Nutella', price: '220' },
    { name: 'Lotus Biscoff', price: '220' },
    { name: 'All in One', price: '250' },
  ],
}
