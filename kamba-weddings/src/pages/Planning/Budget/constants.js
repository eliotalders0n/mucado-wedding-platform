export const budgetCategories = [
  "Venue & Reception",
  "Bridal Attire & Beauty",
  "Photography & Videography",
  "Catering & Bar",
  "Flowers & Decorations",
  "Music & Entertainment",
  "Transportation",
  "Invitations & Stationery",
  "Wedding Rings",
  "Honeymoon",
  "Miscellaneous",
];

// Category mapping to umbrella categories
export const CATEGORY_MAPPING = {
  // Venue
  "venue": "Venue & Reception",
  "reception": "Venue & Reception",

  // Bridal & Beauty
  "bridal": "Bridal & Beauty",
  "makeup": "Bridal & Beauty",
  "hair": "Bridal & Beauty",
  "beauty": "Bridal & Beauty",
  "bridal attire & beauty": "Bridal & Beauty",

  // Photography & Videography
  "photography": "Photography & Videography",
  "videography": "Photography & Videography",
  "photo": "Photography & Videography",
  "video": "Photography & Videography",

  // Catering & Food
  "catering": "Catering & Food",
  "food": "Catering & Food",
  "bar": "Catering & Food",
  "drinks": "Catering & Food",
  "cake": "Catering & Food",
  "desserts": "Catering & Food",
  "catering & bar": "Catering & Food",

  // Decoration & Flowers
  "decoration": "Decoration & Flowers",
  "flowers": "Decoration & Flowers",
  "floral": "Decoration & Flowers",
  "decor": "Decoration & Flowers",
  "flowers & decorations": "Decoration & Flowers",

  // Music & Entertainment
  "music": "Music & Entertainment",
  "entertainment": "Music & Entertainment",
  "dj": "Music & Entertainment",
  "band": "Music & Entertainment",
  "mc": "Music & Entertainment",
  "music & entertainment": "Music & Entertainment",

  // Transportation
  "transport": "Transportation",
  "transportation": "Transportation",
  "cars": "Transportation",
  "vehicle": "Transportation",

  // Invitations & Stationery
  "invitations": "Invitations & Stationery",
  "stationery": "Invitations & Stationery",
  "printing": "Invitations & Stationery",
  "invitations & stationery": "Invitations & Stationery",

  // Planning & Coordination
  "planning": "Planning & Coordination",
  "coordinator": "Planning & Coordination",
  "planner": "Planning & Coordination",
  "event planning & coordination": "Planning & Coordination",

  // Attire & Fashion
  "fashion": "Attire & Fashion",
  "suits": "Attire & Fashion",
  "groom": "Attire & Fashion",
  "attire": "Attire & Fashion",
  "groom's attire": "Attire & Fashion",

  // Accommodation
  "accommodation": "Accommodation",
  "hotel": "Accommodation",
  "lodging": "Accommodation",
  "accommodation (couple & guests)": "Accommodation",

  // Rings & Jewelry
  "rings": "Rings & Jewelry",
  "jewelry": "Rings & Jewelry",
  "wedding rings": "Rings & Jewelry",

  // Honeymoon
  "honeymoon": "Honeymoon",
  "travel": "Honeymoon",

  // Special Events
  "traditional ceremony (chilanga mulilo / kitchen party)": "Traditional Ceremonies",
  "kitchen party": "Traditional Ceremonies",
  "chilanga mulilo": "Traditional Ceremonies",

  // Legal
  "marriage license & legal fees": "Legal & Documentation",
  "legal": "Legal & Documentation",
  "license": "Legal & Documentation",

  // Gifts
  "gifts & favors": "Gifts & Favors",
  "favors": "Gifts & Favors",
  "gifts": "Gifts & Favors",

  // Security & Logistics
  "security & logistics": "Security & Logistics",
  "security": "Security & Logistics",
  "logistics": "Security & Logistics",

  // Lighting & Stage
  "lighting & stage setup": "Lighting & Stage",
  "lighting": "Lighting & Stage",
  "stage": "Lighting & Stage",
};

export const normalizeCategory = (category) => {
  if (!category) return "Miscellaneous";

  const normalized = category.toLowerCase().trim();
  return CATEGORY_MAPPING[normalized] || category;
};

export const budgetSuggestions = [
  {
    category: "Venue & Reception",
    item: "Wedding Venue Rental",
    budgeted: 12000,
    actual: 0,
    vendor: "Appfusion Studio",
    notes: "Reception hall and ceremony space",
  },
  {
    category: "Venue & Reception",
    item: "Tent & Seating Setup",
    budgeted: 4500,
    actual: 0,
    vendor: "Chikondi Events",
    notes: "Includes tables, chairs, and décor setup",
  },
  {
    category: "Bridal Attire & Beauty",
    item: "Kamba Bridal Package",
    budgeted: 8000,
    actual: 0,
    vendor: "Kamba Weddings",
    notes: "Dress, makeup, hair, nails styling",
  },
  {
    category: "Groom’s Attire",
    item: "Custom Suit & Accessories",
    budgeted: 3500,
    actual: 0,
    vendor: "ZedTailor",
    notes: "Suit, shoes, tie, and pocket square",
  },
  {
    category: "Photography & Videography",
    item: "Wedding Photography",
    budgeted: 5000,
    actual: 0,
    vendor: "Appfusion Studio",
    notes: "Full day coverage including engagement shoot",
  },
  {
    category: "Photography & Videography",
    item: "Wedding Video Production",
    budgeted: 4000,
    actual: 0,
    vendor: "Appfusion Studio",
    notes: "Cinematic video coverage with drone footage",
  },
  {
    category: "Catering & Bar",
    item: "Wedding Catering",
    budgeted: 15000,
    actual: 0,
    vendor: "Appfusion Studio",
    notes: "Dinner service for 100 guests",
  },
  {
    category: "Catering & Bar",
    item: "Bar Service",
    budgeted: 3500,
    actual: 0,
    vendor: "Zambezi Bar Co.",
    notes: "Drinks and cocktails for guests",
  },
  {
    category: "Flowers & Decorations",
    item: "Floral Arrangements",
    budgeted: 3000,
    actual: 0,
    vendor: "Bloom Zambia",
    notes: "Bouquets, centerpieces, and altar decor",
  },
  {
    category: "Music & Entertainment",
    item: "DJ & MC",
    budgeted: 2500,
    actual: 0,
    vendor: "DJ Kuks Entertainment",
    notes: "Music for ceremony and reception",
  },
  {
    category: "Lighting & Stage Setup",
    item: "Stage & Lighting Design",
    budgeted: 5000,
    actual: 0,
    vendor: "Soundwave Productions",
    notes: "Stage for band, dance floor lighting",
  },
  {
    category: "Cake & Desserts",
    item: "Wedding Cake",
    budgeted: 2800,
    actual: 0,
    vendor: "Sweet Delights Bakery",
    notes: "3-tier cake with custom design",
  },
  {
    category: "Invitations & Stationery",
    item: "Printed Invitations",
    budgeted: 1200,
    actual: 0,
    vendor: "Printline Zambia",
    notes: "Custom wedding invitation cards",
  },
  {
    category: "Transportation",
    item: "Bridal Car & Convoy",
    budgeted: 2000,
    actual: 0,
    vendor: "Prestige Motors",
    notes: "Includes chauffeur service",
  },
  {
    category: "Wedding Rings",
    item: "His & Hers Rings",
    budgeted: 4500,
    actual: 0,
    vendor: "Zambezi Jewellers",
    notes: "Custom engraved gold bands",
  },
  {
    category: "Event Planning & Coordination",
    item: "Day-of Wedding Coordinator",
    budgeted: 3500,
    actual: 0,
    vendor: "Chikondi Events",
    notes: "Ensures smooth flow of ceremony and reception",
  },
  {
    category: "Traditional Ceremony (Chilanga Mulilo / Kitchen Party)",
    item: "Traditional Setup & Food",
    budgeted: 6000,
    actual: 0,
    vendor: "Mama Zulu Catering",
    notes: "Decor, food, and cultural props",
  },
  {
    category: "Marriage License & Legal Fees",
    item: "Marriage Certificate Processing",
    budgeted: 500,
    actual: 0,
    vendor: "Registrar Office",
    notes: "Legal registration and documentation",
  },
  {
    category: "Accommodation (Couple & Guests)",
    item: "Hotel Stay for Couple",
    budgeted: 3500,
    actual: 0,
    vendor: "Radisson Blu Lusaka",
    notes: "2-night stay including breakfast",
  },
  {
    category: "Honeymoon",
    item: "Honeymoon Trip",
    budgeted: 10000,
    actual: 0,
    vendor: "Voyager Travel Agency",
    notes: "3 nights in Livingstone including activities",
  },
  {
    category: "Gifts & Favors",
    item: "Guest Gift Bags",
    budgeted: 1800,
    actual: 0,
    vendor: "Giftify Zambia",
    notes: "Small keepsakes for attendees",
  },
  {
    category: "Security & Logistics",
    item: "Event Security Team",
    budgeted: 1500,
    actual: 0,
    vendor: "ZedSecure",
    notes: "2 guards and gate control",
  },
  {
    category: "Miscellaneous",
    item: "Contingency Fund",
    budgeted: 2000,
    actual: 0,
    vendor: "",
    notes: "Backup for unexpected costs",
  },
];
