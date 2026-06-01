import { DEFAULT_EVENT_TYPE_ID, normalizeEventType } from "../../../data/eventTypes";

export const budgetCategories = [
  "Venue & Facilities",
  "Planning & Coordination",
  "Catering & Beverage",
  "Production & AV",
  "Decor & Styling",
  "Photography & Media",
  "Invitations & Communications",
  "Entertainment & Program",
  "Transport & Logistics",
  "Permits & Security",
  "Attire & Beauty",
  "Gifts & Favors",
  "Accommodation & Travel",
  "Memorial & Tribute",
  "Miscellaneous",
];

export const CATEGORY_MAPPING = {
  venue: "Venue & Facilities",
  facilities: "Venue & Facilities",
  reception: "Venue & Facilities",
  hall: "Venue & Facilities",
  ballroom: "Venue & Facilities",
  tent: "Venue & Facilities",
  seating: "Venue & Facilities",

  planning: "Planning & Coordination",
  planner: "Planning & Coordination",
  coordinator: "Planning & Coordination",
  protocol: "Planning & Coordination",

  catering: "Catering & Beverage",
  food: "Catering & Beverage",
  beverage: "Catering & Beverage",
  drinks: "Catering & Beverage",
  bar: "Catering & Beverage",
  cake: "Catering & Beverage",
  dessert: "Catering & Beverage",

  av: "Production & AV",
  audio: "Production & AV",
  sound: "Production & AV",
  lighting: "Production & AV",
  stage: "Production & AV",
  livestream: "Production & AV",
  production: "Production & AV",

  decor: "Decor & Styling",
  decoration: "Decor & Styling",
  flowers: "Decor & Styling",
  floral: "Decor & Styling",
  styling: "Decor & Styling",
  signage: "Decor & Styling",

  photography: "Photography & Media",
  photo: "Photography & Media",
  videography: "Photography & Media",
  video: "Photography & Media",
  media: "Photography & Media",

  invitations: "Invitations & Communications",
  invitation: "Invitations & Communications",
  stationery: "Invitations & Communications",
  printing: "Invitations & Communications",
  communications: "Invitations & Communications",
  marketing: "Invitations & Communications",

  entertainment: "Entertainment & Program",
  program: "Entertainment & Program",
  dj: "Entertainment & Program",
  band: "Entertainment & Program",
  speaker: "Entertainment & Program",
  performer: "Entertainment & Program",
  awards: "Entertainment & Program",

  transport: "Transport & Logistics",
  transportation: "Transport & Logistics",
  logistics: "Transport & Logistics",
  parking: "Transport & Logistics",
  vehicle: "Transport & Logistics",

  permits: "Permits & Security",
  permit: "Permits & Security",
  security: "Permits & Security",
  safety: "Permits & Security",
  insurance: "Permits & Security",
  legal: "Permits & Security",
  license: "Permits & Security",

  attire: "Attire & Beauty",
  beauty: "Attire & Beauty",
  makeup: "Attire & Beauty",
  hair: "Attire & Beauty",
  wardrobe: "Attire & Beauty",
  bridal: "Attire & Beauty",

  gifts: "Gifts & Favors",
  favors: "Gifts & Favors",
  guest: "Gifts & Favors",

  accommodation: "Accommodation & Travel",
  hotel: "Accommodation & Travel",
  travel: "Accommodation & Travel",
  lodging: "Accommodation & Travel",

  tribute: "Memorial & Tribute",
  remembrance: "Memorial & Tribute",
};

export const normalizeCategory = (category) => {
  if (!category) return "Miscellaneous";

  const normalized = category.toLowerCase().trim();
  return CATEGORY_MAPPING[normalized] || category;
};

const budget = (category, item, budgeted, vendor = "", notes = "") => ({
  category,
  item,
  budgeted,
  actual: 0,
  vendor,
  notes,
});

export const eventBudgetSuggestions = {
  wedding: [
    budget("Venue & Facilities", "Ceremony and Reception Venue", 12000, "Chikondi Events", "Venue hire, basic seating, and setup access"),
    budget("Planning & Coordination", "Day-of Coordinator", 3500, "Chikondi Events", "Timeline, vendor handoffs, and ceremony flow"),
    budget("Catering & Beverage", "Reception Catering", 15000, "Mama Zulu Catering", "Dinner service for guests"),
    budget("Attire & Beauty", "MUCADO Styling Package", 8000, "MUCADO", "Attire, hair, makeup, and styling support"),
    budget("Photography & Media", "Photo and Video Coverage", 9000, "Appfusion Studio", "Full event coverage and edited gallery"),
    budget("Decor & Styling", "Floral and Decor Setup", 5000, "Bloom Zambia", "Ceremony and reception styling"),
    budget("Invitations & Communications", "Invitations and RSVP Materials", 1200, "Printline Zambia", "Printed or digital invitations"),
    budget("Entertainment & Program", "DJ and MC", 2500, "DJ Kuks Entertainment", "Music and reception program support"),
    budget("Permits & Security", "Marriage Documentation", 500, "Registrar Office", "Legal documentation and processing"),
    budget("Miscellaneous", "Contingency Fund", 3000, "", "Reserve for unexpected costs"),
  ],
  corporate: [
    budget("Venue & Facilities", "Corporate Venue Hire", 18000, "Radisson Blu Lusaka", "Meeting or banquet space"),
    budget("Production & AV", "AV and Presentation Setup", 12000, "Soundwave Productions", "Screens, microphones, livestream, and technical support"),
    budget("Catering & Beverage", "Tea Breaks and Lunch", 14000, "Appfusion Studio", "Refreshments and meal service"),
    budget("Invitations & Communications", "Branding and Signage", 4500, "Printline Zambia", "Backdrop, pull-up banners, badges, and directional signage"),
    budget("Planning & Coordination", "Event Coordination", 6000, "Chikondi Events", "Vendor management and run of show"),
    budget("Photography & Media", "Event Photography", 4500, "Appfusion Studio", "Coverage for internal and public communications"),
    budget("Miscellaneous", "Contingency Fund", 5000, "", "Reserve for approvals or scope changes"),
  ],
  conference: [
    budget("Venue & Facilities", "Conference Venue and Breakout Rooms", 30000, "Mulungushi Conference Centre", "Main hall, breakout rooms, and registration area"),
    budget("Production & AV", "Stage, Sound, Screens, and Streaming", 22000, "Soundwave Productions", "Technical production for sessions"),
    budget("Catering & Beverage", "Delegate Catering", 26000, "Appfusion Studio", "Tea breaks, lunch, and water stations"),
    budget("Invitations & Communications", "Registration, Badges, and Signage", 7000, "Printline Zambia", "Badges, lanyards, event signage, and printed agenda"),
    budget("Entertainment & Program", "Speaker Support", 12000, "", "Speaker honoraria, travel support, or moderator fees"),
    budget("Planning & Coordination", "Conference Operations Team", 10000, "Chikondi Events", "Registration desk, room leads, and show calling"),
    budget("Miscellaneous", "Contingency Fund", 8000, "", "Reserve for technical or attendee needs"),
  ],
  birthday: [
    budget("Venue & Facilities", "Party Venue or Home Setup", 4500, "Chikondi Events", "Space, seating, tables, and setup"),
    budget("Catering & Beverage", "Food and Drinks", 7000, "Mama Zulu Catering", "Meal, snacks, and refreshments"),
    budget("Catering & Beverage", "Birthday Cake", 1500, "Sweet Delights Bakery", "Custom cake or dessert table"),
    budget("Decor & Styling", "Theme Decor and Balloons", 2500, "Bloom Zambia", "Decor, backdrop, and table styling"),
    budget("Entertainment & Program", "DJ or Activities", 2500, "DJ Kuks Entertainment", "Music, games, or party host"),
    budget("Photography & Media", "Party Photography", 2500, "Appfusion Studio", "Photo coverage and edited gallery"),
    budget("Gifts & Favors", "Party Favors", 1000, "Giftify Zambia", "Small guest gifts"),
  ],
  anniversary: [
    budget("Venue & Facilities", "Anniversary Venue", 8000, "Radisson Blu Lusaka", "Dinner or celebration space"),
    budget("Catering & Beverage", "Dinner and Drinks", 12000, "Appfusion Studio", "Meal and beverage service"),
    budget("Decor & Styling", "Milestone Decor", 3000, "Bloom Zambia", "Photo table, florals, and signage"),
    budget("Photography & Media", "Photo and Video Memories", 4500, "Appfusion Studio", "Coverage and highlight moments"),
    budget("Entertainment & Program", "Music and Tribute Program", 3000, "DJ Kuks Entertainment", "Music, speeches, and slideshow support"),
    budget("Invitations & Communications", "Invitations and Printed Program", 1500, "Printline Zambia", "Invitations, menus, or program cards"),
    budget("Miscellaneous", "Contingency Fund", 2500, "", "Reserve for last-minute needs"),
  ],
  graduation: [
    budget("Venue & Facilities", "Graduation Party Setup", 5000, "Chikondi Events", "Home, hall, or restaurant setup"),
    budget("Catering & Beverage", "Food and Drinks", 8000, "Mama Zulu Catering", "Meal, snacks, drinks, and cake service"),
    budget("Photography & Media", "Graduation Portraits", 3500, "Appfusion Studio", "Portraits and family photos"),
    budget("Decor & Styling", "School Colors Decor", 2200, "Bloom Zambia", "Backdrop, balloons, and table decor"),
    budget("Attire & Beauty", "Graduate Outfit and Styling", 3000, "MUCADO", "Outfit, grooming, and accessories"),
    budget("Invitations & Communications", "Invitations and Thank-you Cards", 1000, "Printline Zambia", "Digital or printed invitations"),
    budget("Gifts & Favors", "Graduate Gift or Guest Favors", 2500, "Giftify Zambia", "Gift or keepsakes"),
  ],
  traditional_ceremony: [
    budget("Venue & Facilities", "Ceremony Venue and Seating", 9000, "Chikondi Events", "Home, village, hall, or outdoor setup"),
    budget("Catering & Beverage", "Traditional Food Service", 14000, "Mama Zulu Catering", "Traditional menu and serving team"),
    budget("Attire & Beauty", "Traditional Attire", 6000, "MUCADO", "Fabric, tailoring, accessories, and styling"),
    budget("Gifts & Favors", "Ceremonial Gifts and Items", 7000, "", "Family gifts, symbolic items, and presentation materials"),
    budget("Entertainment & Program", "Traditional Music and Performers", 3500, "", "Music, drummers, dancers, or program host"),
    budget("Transport & Logistics", "Family Transport", 3000, "Prestige Motors", "Transport for elders and key family members"),
    budget("Miscellaneous", "Protocol Contingency", 3000, "", "Reserve for family or protocol needs"),
  ],
  gala: [
    budget("Venue & Facilities", "Formal Gala Venue", 35000, "InterContinental Lusaka", "Ballroom or banquet hall"),
    budget("Production & AV", "Stage, Lighting, and Show Production", 28000, "Soundwave Productions", "Premium production and cueing"),
    budget("Catering & Beverage", "Formal Dinner and Bar", 45000, "Appfusion Studio", "Plated dinner or premium buffet"),
    budget("Decor & Styling", "Gala Decor and Floral Design", 18000, "Bloom Zambia", "Tablescape, entrance, and stage styling"),
    budget("Entertainment & Program", "Performers and Awards Program", 15000, "", "Live acts, awards, or fundraising moments"),
    budget("Invitations & Communications", "Formal Invitations and Sponsor Signage", 8000, "Printline Zambia", "Invitations, menus, badges, and sponsor assets"),
    budget("Permits & Security", "VIP Security and Guest Control", 6000, "ZedSecure", "Security, guest list control, and VIP movement"),
    budget("Miscellaneous", "Contingency Fund", 10000, "", "Reserve for premium guest needs"),
  ],
  private_party: [
    budget("Venue & Facilities", "Private Party Venue", 6000, "Chikondi Events", "Venue, seating, and setup"),
    budget("Catering & Beverage", "Food and Bar", 9000, "Zambezi Bar Co.", "Food, drinks, ice, and service"),
    budget("Decor & Styling", "Party Decor", 3000, "Bloom Zambia", "Theme decor and photo area"),
    budget("Entertainment & Program", "DJ or Live Entertainment", 3000, "DJ Kuks Entertainment", "Music and activities"),
    budget("Photography & Media", "Party Photographer", 2500, "Appfusion Studio", "Coverage and edited photos"),
    budget("Transport & Logistics", "Guest Transport Support", 2000, "", "Pickup support, parking, or ride coordination"),
    budget("Miscellaneous", "Contingency Fund", 2000, "", "Reserve for last-minute supplies"),
  ],
  community_event: [
    budget("Venue & Facilities", "Community Venue or Public Space Setup", 10000, "Chikondi Events", "Tents, seating, tables, and access control"),
    budget("Permits & Security", "Permits, Safety, and Security", 8000, "ZedSecure", "Local permissions, first aid, and crowd control"),
    budget("Production & AV", "Sound System and Stage", 12000, "Soundwave Productions", "Public address, music, and stage setup"),
    budget("Catering & Beverage", "Water and Refreshments", 7000, "Mama Zulu Catering", "Refreshments for volunteers, guests, and speakers"),
    budget("Invitations & Communications", "Promotion and Signage", 5000, "Printline Zambia", "Posters, social assets, banners, and directional signs"),
    budget("Planning & Coordination", "Volunteer Coordination", 4000, "", "Volunteer shirts, meals, and operational support"),
    budget("Miscellaneous", "Community Contingency", 5000, "", "Reserve for weather, turnout, or safety needs"),
  ],
  memorial: [
    budget("Venue & Facilities", "Memorial Service Venue", 5000, "", "Chapel, hall, home setup, or gathering space"),
    budget("Memorial & Tribute", "Flowers and Tribute Display", 3500, "Bloom Zambia", "Flowers, portrait display, and memory table"),
    budget("Catering & Beverage", "Refreshments for Guests", 7000, "Mama Zulu Catering", "Tea, water, meal, or light refreshments"),
    budget("Production & AV", "Sound and Slideshow Support", 3000, "Soundwave Productions", "Microphones, music, and memorial slideshow"),
    budget("Invitations & Communications", "Program Printing", 1500, "Printline Zambia", "Order of service and acknowledgement cards"),
    budget("Transport & Logistics", "Family Transport", 2500, "Prestige Motors", "Transport for close family or elders"),
    budget("Miscellaneous", "Family Support Reserve", 2500, "", "Reserve for sensitive last-minute needs"),
  ],
};

export function getBudgetSuggestions(eventType = DEFAULT_EVENT_TYPE_ID) {
  const normalizedType = normalizeEventType(eventType);
  return eventBudgetSuggestions[normalizedType] || eventBudgetSuggestions[DEFAULT_EVENT_TYPE_ID];
}

export const budgetSuggestions = getBudgetSuggestions(DEFAULT_EVENT_TYPE_ID);
