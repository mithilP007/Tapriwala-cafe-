export const siteConfig = {
  brandName: 'Tapriwala',
  fullBusinessName: 'Tapriwala – The Contemporary Tea Cafe',
  tagline: 'Good food. Great chai. Always.',
  neighborhood: 'Peelamedu, Coimbatore',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://tapriwala-cafe.vercel.app',

  address: {
    street: '415, Sowripalayam Road, Peelamedu, Thirumagal Nagar, Masakalipalayam, Puthur',
    shortLine: '415, Sowripalayam Road, Peelamedu',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    postalCode: '641004',
    country: 'IN',
    full: '415, Sowripalayam Road, Peelamedu, Thirumagal Nagar, Masakalipalayam, Puthur, Coimbatore, Tamil Nadu 641004',
  },

  contact: {
    phoneDisplay: '080985 11777',
    phoneE164: '+918098511777',
    phoneFormatted: '+91 80985 11777',
    telHref: 'tel:+918098511777',
    /**
     * Uses the verified Tapriwala Peelamedu phone number (+91 80985 11777).
     * Owner confirmation recommended: confirm WhatsApp Business is active on this number
     * or provide a dedicated WhatsApp Business number.
     */
    whatsappHref:
      'https://wa.me/918098511777?text=Hello%20Tapriwala%20Peelamedu%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20or%20the%20menu.',
  },

  hours: {
    summary: 'Tue – Sun · 12 PM – 10 PM (Mon Closed)',
    openDays: 'Tuesday – Sunday',
    openTime: '12 PM – 10 PM',
    closedDay: 'Monday',
    schemaDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const,
    opens24h: '12:00',
    closes24h: '22:00',
  },

  links: {
    googleMapsDirections:
      'https://www.google.com/maps/search/?api=1&query=Tapriwala+415+Sowripalayam+Road+Peelamedu+Coimbatore',
    googleMapsEmbed:
      'https://maps.google.com/maps?q=Tapriwala%20415%20Sowripalayam%20Road%20Peelamedu%20Coimbatore&output=embed',
    googleReviews:
      'https://www.google.com/maps/search/?api=1&query=Tapriwala+415+Sowripalayam+Road+Peelamedu+Coimbatore',
    zomatoDineIn: 'https://www.zomato.com/coimbatore/tapriwala-peelamedu/book',
    districtDineIn: 'https://www.district.in/dining/coimbatore/tapriwala-peelamedu/book',
    swiggyDineout:
      'https://www.swiggy.com/restaurants/tapriwala-the-contemporary-tea-cafe-peelamedu-coimbatore-986528/dineout',
    pdfMenu: '/tapriwala-peelamedu-menu.pdf',

    instagram: 'https://www.instagram.com/tapriwala_peelamedu/?hl=en',
    instagramHandle: '@tapriwala_peelamedu',
    swiggyDelivery: null as string | null,
    zomatoDelivery: null as string | null,
  },

  /**
   * Transparent checklist of business items that require owner confirmation
   * before adding to live customer-facing surfaces.
   */
  ownerConfirmationPending: [
    'Confirm whether +91 80985 11777 has WhatsApp Business enabled or provide a dedicated WhatsApp number.',
    'Confirm direct Swiggy and Zomato online delivery URLs (currently verified links are Dineout / table-booking pages).',
    'Provide the direct Google Business Profile short review link (g.page/.../review).',
    'Provide individual Instagram post URLs (/p/...) if specific posts should deep-link instead of the profile.',
    'Confirm prices for Cookies, Meals Delight platters, and photographed café specials (Pav Bhaji, Sabudana Vada, Pasta Grilled Sandwich, Raj Kachori, Paneer Pepper Pizza, Chocolate Tub Cake).',
    'Confirm whether Coffee or additional Pizza varieties should be added to the printed & digital menu with exact prices.',
  ],
} as const
