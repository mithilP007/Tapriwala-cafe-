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

export type DigitalMenuItem = {
  id: string
  name: string
  price?: string
  secondPrice?: string
  priceLabel?: string
  description?: string
  isVeg?: boolean
  available: boolean
  pricePending?: boolean
  image?: string
}

export type DigitalMenuCategory = {
  id: string
  title: string
  group: 'Tea & Chai' | 'Beverages' | 'Snacks' | 'Chaat' | 'Sandwiches & Wraps' | 'Rice Bowls & Meals' | 'Desserts'
  description: string
  addOnsNote?: string
  image: string
  imageAlt: string
  flipbookPage?: number
  items: DigitalMenuItem[]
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

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function mapBlockItems(
  categoryId: string,
  items: MenuItemRow[],
  options?: { isVeg?: boolean; nameSuffix?: string },
): DigitalMenuItem[] {
  return items.map((item) => ({
    id: `${categoryId}-${slugify(item.name)}`,
    name: options?.nameSuffix ? `${item.name} ${options.nameSuffix}` : item.name,
    price: item.price ? item.price.replace(/^₹\s*/, '') : undefined,
    secondPrice: item.secondPrice,
    description: item.note,
    isVeg: options?.isVeg,
    available: true,
    pricePending: !item.price,
  }))
}

export const digitalMenuCategories: DigitalMenuCategory[] = [
  {
    id: 'special-chai',
    title: 'Special Chai & Hot Teas',
    group: 'Tea & Chai',
    description: 'Freshly brewed Tapriwala specials, Desi & Exotic chai flavours, and custom flavour combinations.',
    addOnsNote: 'Available flavours: Pudina (Mint), Masala, Lemongrass, Lemon, Elaichi (Cardamom), Adrak (Ginger)',
    image: '/tapriwala-chai-hero.webp',
    imageAlt: 'Freshly brewed glass of Tapriwala masala chai with cardamom and tea leaves',
    flipbookPage: 1,
    items: [
      { id: 'chai-tapriwala-special', name: "Tapriwala's Special Chai", priceLabel: '₹45 Cutting / ₹65 Full', isVeg: true, available: true },
      { id: 'chai-tapriwala-special-kesar', name: "Tapriwala's Special with Kesar", priceLabel: '₹55 Cutting / ₹75 Full', isVeg: true, available: true },
      ...mapBlockItems('chai-combo', teaCombinationRows, { isVeg: true }),
      ...desiFlavours.map((item) => ({
        id: `desi-${slugify(item.name)}`,
        name: `${item.name} Chai (Desi)`,
        price: item.price,
        isVeg: true,
        available: true,
      })),
      ...exoticFlavours.map((item) => ({
        id: `exotic-${slugify(item.name)}`,
        name: `${item.name} Chai (Exotic)`,
        price: item.price,
        secondPrice: item.secondPrice,
        priceLabel: `₹${item.price} Cutting / ₹${item.secondPrice} Full`,
        isVeg: true,
        available: true,
      })),
      ...weRecommendTwoFlavours.map((combo) => ({
        id: `rec2-${slugify(combo)}`,
        name: `${combo} (2-Flavour Blend)`,
        price: '43',
        description: 'Recommended 2-flavour combination',
        isVeg: true,
        available: true,
      })),
      ...weRecommendThreeFlavours.map((combo) => ({
        id: `rec3-${slugify(combo)}`,
        name: `${combo} (3-Flavour Blend)`,
        priceLabel: '₹48 / ₹63',
        description: 'Recommended 3-flavour combination',
        isVeg: true,
        available: true,
      })),
    ],
  },
  {
    id: 'tea-time-snacks',
    title: 'Tea Time Snacks',
    group: 'Snacks',
    description: 'Classic tapri companions — crisp khaari, samosas and warm buttered bun maska.',
    image: '/tapriwala-table.webp',
    imageAlt: 'Tea time snacks and chai on a wooden table at Tapriwala',
    flipbookPage: 4,
    items: mapBlockItems('tea-time-snacks', teaTimeSnackSection.items, { isVeg: true }),
  },
  {
    id: 'vada-pav',
    title: 'Vada Pav',
    group: 'Snacks',
    description: 'Mumbai-style vada pav varieties with spicy, tandoori, peri peri and cheesy twists.',
    addOnsNote: vadaPavSection.subtitle,
    image: '/tapriwala-table.webp',
    imageAlt: 'Hot vada pav and snacks served alongside masala chai',
    flipbookPage: 3,
    items: mapBlockItems('vada-pav', vadaPavSection.items, { isVeg: true, nameSuffix: 'Vada Pav' }),
  },
  {
    id: 'pakoras',
    title: 'Pakoras',
    group: 'Snacks',
    description: 'Crisp, hot pakoras and vadas fried fresh for your chai break.',
    addOnsNote: pakorasSection.subtitle,
    image: '/dish-sabudana-vada.jpg',
    imageAlt: 'Crispy golden vadas and fritters with curd and mint chutney',
    flipbookPage: 4,
    items: mapBlockItems('pakoras', pakorasSection.items, { isVeg: true }),
  },
  {
    id: 'corn',
    title: 'Corn',
    group: 'Snacks',
    description: 'Steamed sweet corn cups tossed in classic, cheesy, masala and peri peri seasonings.',
    addOnsNote: cornSection.subtitle,
    image: '/tapriwala-table.webp',
    imageAlt: 'Warm snacks and beverages on a Tapriwala table',
    flipbookPage: 4,
    items: mapBlockItems('corn', cornSection.items, { isVeg: true, nameSuffix: 'Corn' }),
  },
  {
    id: 'chaat',
    title: 'Chit Chaat',
    group: 'Chaat',
    description: 'Tangy, crunchy street-style chaat bowls topped with chutneys, dahi and crisp sev.',
    addOnsNote: chitChaatSection.subtitle,
    image: '/dish-raj-kachori.jpg',
    imageAlt: 'Crispy chaat topped with dahi, chutneys and sev',
    flipbookPage: 3,
    items: mapBlockItems('chaat', chitChaatSection.items, { isVeg: true }),
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    group: 'Sandwiches & Wraps',
    description: 'Grilled, toasted and classic café sandwiches built to share over tea.',
    addOnsNote: sandwichesLeftSection.subtitle,
    image: '/dish-pasta-sandwich.jpg',
    imageAlt: 'Grilled café sandwich with melted cheese and green chutney',
    flipbookPage: 5,
    items: mapBlockItems('sandwiches', sandwichesLeftSection.items, { isVeg: true }),
  },
  {
    id: 'tapriwala-special-sandwiches',
    title: 'Tapriwala Special Sandwiches',
    group: 'Sandwiches & Wraps',
    description: 'Signature loaded sandwiches from Bombay & Murukku specials to Cheese Burst creations.',
    addOnsNote: sandwichesRightSection.subtitle,
    image: '/dish-pasta-sandwich.jpg',
    imageAlt: 'Loaded special grilled sandwich at Tapriwala',
    flipbookPage: 6,
    items: mapBlockItems('special-sandwiches', sandwichesRightSection.items, { isVeg: true }),
  },
  {
    id: 'wraps-rolls',
    title: 'Wraps & Rolls',
    group: 'Sandwiches & Wraps',
    description: 'Hearty toasted wraps filled with spiced paneer, aloo and signature sauces.',
    addOnsNote: wrapsSection.subtitle,
    image: '/tapriwala-table.webp',
    imageAlt: 'Café wraps and tea-time snacks',
    flipbookPage: 6,
    items: mapBlockItems('wraps', wrapsSection.items, { isVeg: true, nameSuffix: 'Wrap' }),
  },
  {
    id: 'iced-tea-coolers',
    title: 'Iced Tea & Refreshing Coolers',
    group: 'Beverages',
    description: 'Chilled fruit iced teas and citrusy coolers to beat the Coimbatore afternoon.',
    addOnsNote: icedTeaSection.subtitle,
    image: '/tapriwala-chai-hero.webp',
    imageAlt: 'Tapriwala beverage selection',
    flipbookPage: 7,
    items: [
      ...icedTeaSection.items.map((item) => ({
        id: `iced-${slugify(item.name)}`,
        name: item.name.includes('Combination') ? `${item.name} (Iced Tea)` : `${item.name} Iced Tea`,
        price: item.price,
        isVeg: true,
        available: true,
      })),
      ...mapBlockItems('coolers', coolersSection.items, { isVeg: true }),
    ],
  },
  {
    id: 'milkshakes',
    title: 'Milkshakes',
    group: 'Beverages',
    description: 'Thick, creamy classic and chocolate-loaded milkshakes.',
    image: '/dish-chocolate-tub.jpg',
    imageAlt: 'Rich chocolate treat at Tapriwala',
    flipbookPage: 8,
    items: mapBlockItems('milkshakes', milkshakesSection.items, { isVeg: true, nameSuffix: 'Milkshake' }),
  },
  {
    id: 'rice-bowls-meals',
    title: 'Rice Bowls & Meals Delight',
    group: 'Rice Bowls & Meals',
    description: 'Hearty rice bowls and comforting North Indian meal platters.',
    image: '/offer-rice-bowls.jpg',
    imageAlt: 'Tapriwala Peelamedu Rice Bowls poster',
    items: [
      { id: 'bowl-butter-garlic-paneer', name: 'Spicy Butter Garlic Paneer Rice Bowl', price: '180', isVeg: true, available: true },
      { id: 'bowl-mexican', name: 'Baked Mexican Rice Bowl', price: '230', isVeg: true, available: true },
      { id: 'bowl-ema-datshi', name: 'Ema Datshi Rice Bowl', price: '160', isVeg: true, available: true },
      { id: 'bowl-tawa-pulav', name: 'Tawa Pulav Cup', price: '80', isVeg: true, available: true },
      {
        id: 'meal-paneer-butter-masala',
        name: 'Paneer Butter Masala & Paratha',
        description: 'Part of Meals Delight — confirm platter price at café',
        isVeg: true,
        available: true,
        pricePending: true,
      },
      {
        id: 'meal-rajma-jeera-rice',
        name: 'Rajma & Jeera Rice',
        description: 'Part of Meals Delight — confirm platter price at café',
        isVeg: true,
        available: true,
        pricePending: true,
      },
      {
        id: 'meal-pindi-chana-bhatura',
        name: 'Pindi Chana Masala & Bhatura',
        description: 'Part of Meals Delight — confirm platter price at café',
        isVeg: true,
        available: true,
        pricePending: true,
      },
      {
        id: 'meal-soya-koftas',
        name: 'Soya Koftas with Chapati',
        description: 'Part of Meals Delight — confirm platter price at café',
        isVeg: true,
        available: true,
        pricePending: true,
      },
      {
        id: 'meal-parathas',
        name: 'Potato, Paneer & Koki Parathas with Curd & Pickle',
        description: 'Part of Meals Delight — confirm platter price at café',
        isVeg: true,
        available: true,
        pricePending: true,
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    group: 'Desserts',
    description: 'Warm brownies, sundaes and sweet finishes.',
    image: '/dish-chocolate-tub.jpg',
    imageAlt: 'Layered chocolate dessert at Tapriwala',
    flipbookPage: 6,
    items: mapBlockItems('desserts', dessertSection.items, { isVeg: true }),
  },
]

/**
 * Photographed dishes or requested categories whose exact prices / items
 * are pending confirmation from the café owner. Never displayed with fabricated prices.
 */
export const menuOwnerConfirmationConfig = {
  photographedDishesPendingPricing: [
    { name: 'Pav Bhaji', image: '/dish-pav-bhaji.jpg' },
    { name: 'Sabudana Vada', image: '/dish-sabudana-vada.jpg' },
    { name: 'Pasta Grilled Sandwich', image: '/dish-pasta-sandwich.jpg' },
    { name: 'Raj Kachori', image: '/dish-raj-kachori.jpg' },
    { name: 'Paneer Pepper Pizza', image: '/dish-paneer-pizza.jpg' },
    { name: 'Chocolate Tub Cake', image: '/dish-chocolate-tub.jpg' },
  ],
  missingCategoriesToConfirm: ['Coffee & Hot Coffee Varieties', 'Pizza Menu & Sizes/Prices'],
  unpricedMenuItems: ['Cookies (Ask for options)', 'Meals Delight individual platter prices'],
} as const
