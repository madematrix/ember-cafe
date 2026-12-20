/**
 * ============================================================
 *  BUSINESS CONFIG — the only file you need to edit to rebrand.
 * ============================================================
 *  Everything on the site (text, prices, photos, colors, SEO,
 *  schema markup, chatbot knowledge) is read from here.
 *
 *  Photos: free Unsplash photos (Unsplash License,
 *  https://unsplash.com/license), saved in public/images as
 *  photo-<id>.jpg. The original of each is at
 *  https://unsplash.com/photos/<id>. To use the client's own
 *  photos, put them in public/images and change the paths below.
 */

// Our own copy of an Unsplash photo, in public/images. (The width number is
// kept from the old hot-linked version and no longer matters: Next.js resizes.)
const u = (id: string, _w?: number) => `/images/photo-${id}.jpg`;

export type Category = "Coffee" | "Breakfast" | "Mains" | "Desserts";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  popular?: boolean;
  tags?: string[]; // e.g. "Veg", "Vegan", "Spicy"
};

export type DayHours = {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  open: string; // 24h "HH:MM"
  close: string; // 24h "HH:MM"
  closed?: boolean;
};

export const business = {
  // ---------- Identity ----------
  name: "Ember Café",
  logoText: "Ember",
  tagline: "Slow coffee, warm plates, a table that's yours for the afternoon.",
  shortDescription:
    "Ember Café is a neighbourhood café serving single-origin coffee, all-day breakfast and wood-fired plates.",
  siteUrl: "https://ember-cafe-demo.vercel.app", // change to the live domain
  locale: "en_US",
  timezone: "Asia/Kolkata", // used for the "Open now" status
  priceRange: "₹₹",
  cuisine: ["Café", "Coffee", "Breakfast", "Continental"],

  // ---------- Money ----------
  currency: {
    symbol: "₹",
    code: "INR", // ISO code used in schema markup
  },

  // ---------- Contact ----------
  phone: "+91 98765 43210", // shown on the site
  phoneHref: "+919876543210", // used for tel: links
  whatsapp: "918189094680", // MadeMatrix WhatsApp (+91 81890 94680): every WhatsApp button and the booking form reach you
  // Demo site: every WhatsApp button sends a website enquiry to MadeMatrix.
  // For a real café, change this back to something like "Hi, I'd like to order...".
  whatsappOrderMessage:
    "Hi MadeMatrix! I liked the Ember Café demo website. I want a similar website for my business.\n\nBusiness name:\nType of business:\nCity:",
  email: "hello@embercafe.example",

  address: {
    street: "12 Assi Ghat Road",
    city: "Varanasi",
    region: "Uttar Pradesh",
    postalCode: "221005",
    country: "IN",
  },
  geo: { lat: 25.2867, lng: 83.0062 },
  // Text used for the embedded Google Map. Address or "Place Name, City".
  mapQuery: "Assi Ghat, Varanasi",

  hours: [
    { day: "Monday", open: "08:00", close: "22:00" },
    { day: "Tuesday", open: "08:00", close: "22:00" },
    { day: "Wednesday", open: "08:00", close: "22:00" },
    { day: "Thursday", open: "08:00", close: "22:00" },
    { day: "Friday", open: "08:00", close: "23:00" },
    { day: "Saturday", open: "09:00", close: "23:00" },
    { day: "Sunday", open: "09:00", close: "21:00" },
  ] as DayHours[],

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    google: "https://maps.google.com/",
  },

  // ---------- Brand colors ----------
  // Applied as CSS variables, so every component follows them.
  colors: {
    cream: "#F7F0E4", // page background
    paper: "#FCF8F1", // cards and panels
    ink: "#2A1810", // main text (deep brown)
    roast: "#6B4A36", // secondary text
    line: "#E6D8C3", // borders
    accent: "#C2410C", // the one warm accent
    accentInk: "#FFFFFF", // text on top of the accent
    // The page tells one café day. Each chapter sits on its own "light".
    dawn: "#F3E9DA", // title page, 7 am
    morning: "#FAF4EA", // about
    noon: "#FFFBF5", // popular dishes
    golden: "#EBC08A", // gallery, late afternoon
    dusk: "#6E3B2A", // reviews, early evening
    night: "#120A07", // the "right now" moment
    evening: "#21130D", // booking + visit
  },

  // ---------- The café day (drives the clock in the margin) ----------
  // Each homepage chapter shows a time that runs from `from` to `to` as you scroll it.
  day: [
    { id: "top", label: "Doors open", from: "07:00", to: "07:30" },
    { id: "about", label: "Morning", from: "07:30", to: "11:00" },
    { id: "popular", label: "Lunch", from: "12:00", to: "15:00" },
    { id: "gallery", label: "Golden hour", from: "16:00", to: "18:30" },
    { id: "reviews", label: "Evening", from: "18:30", to: "20:30" },
    { id: "now", label: "Right now", from: "21:00", to: "21:00" },
    { id: "reserve", label: "Tomorrow", from: "07:00", to: "07:00" },
  ],

  // ---------- Hero ----------
  hero: {
    // Unsplash photo 1495474472287-4d71bcdd2085
    image: u("1495474472287-4d71bcdd2085", 2000),
    alt: "Friends clinking cups of latte over a wooden table",
    headline: "Coffee worth sitting down for.",
  },

  // Layered hero: three photos that move at different depths.
  heroLayers: {
    room: { src: u("1453614512568-c4024d13c247", 1100), alt: "The café's cozy corner with a chalkboard menu" }, // Unsplash 1453614512568-c4024d13c247
    cup: { src: u("1509042239860-f550ce710b93", 800), alt: "A flat white with latte art" }, // Unsplash 1509042239860-f550ce710b93
    plate: { src: u("1525351484163-7529414344d8", 600), alt: "Avocado toast with a fried egg" }, // Unsplash 1525351484163-7529414344d8
  },

  // ---------- The "right now" chapter ----------
  night: {
    title: "Late, and the oven is still warm.",
    windowImage: u("1501339847302-ac426a4a7cbb", 1000), // Unsplash 1501339847302-ac426a4a7cbb
    windowAlt: "The café sign glowing above the counter at night",
  },

  // ---------- About ----------
  about: {
    title: "A small café with a big oven",
    story: [
      "Ember started as a six-seat coffee bar with one espresso machine and a wood-fired oven we were told was too big for the room. We kept the oven.",
      "Today we roast in small batches every Tuesday, bake bread before sunrise, and cook everything on the menu in our open kitchen. Pull up a chair and stay as long as you like.",
    ],
    // Unsplash photo 1554118811-1e0d58224f24
    image: u("1554118811-1e0d58224f24", 1200),
    imageAlt: "Bright café interior with plants and wooden tables",
    highlights: [
      {
        icon: "leaf",
        title: "Fresh ingredients",
        text: "Milk, eggs and greens come from farms within 60 km. Bread is baked here every morning.",
      },
      {
        icon: "sofa",
        title: "Cozy space",
        text: "Soft light, deep chairs, quiet corners and fast Wi-Fi. Laptops and long chats welcome.",
      },
      {
        icon: "zap",
        title: "Fast service",
        text: "Coffee in under five minutes and most plates in under fifteen, even on busy mornings.",
      },
    ],
  },

  // ---------- Menu ----------
  categories: ["Coffee", "Breakfast", "Mains", "Desserts"] as Category[],
  menu: [
    // Coffee
    { id: "flat-white", name: "Flat White", category: "Coffee", price: 220, popular: true,
      description: "Double ristretto with silky steamed milk.", tags: ["Veg"],
      image: u("1509042239860-f550ce710b93", 800) }, // Unsplash 1509042239860-f550ce710b93
    { id: "pour-over", name: "Single-Origin Pour Over", category: "Coffee", price: 260,
      description: "This week's Chikmagalur roast, brewed by hand. Notes of cocoa and orange.", tags: ["Vegan"],
      image: u("1514432324607-a09d9b4aefdd", 800) }, // Unsplash 1514432324607-a09d9b4aefdd
    { id: "iced-latte", name: "Iced Honey Latte", category: "Coffee", price: 240, popular: true,
      description: "Espresso, cold milk and wildflower honey over ice.", tags: ["Veg"],
      image: u("1461023058943-07fcbe16d735", 800) }, // Unsplash 1461023058943-07fcbe16d735
    { id: "cappuccino", name: "Cappuccino", category: "Coffee", price: 200,
      description: "Classic equal parts espresso, milk and foam.", tags: ["Veg"],
      image: u("1541167760496-1628856ab772", 800) }, // Unsplash 1541167760496-1628856ab772

    // Breakfast
    { id: "avo-toast", name: "Smashed Avocado Toast", category: "Breakfast", price: 340, popular: true,
      description: "House sourdough, avocado, chilli flakes, lime and a soft egg.",
      image: u("1525351484163-7529414344d8", 800) }, // Unsplash 1525351484163-7529414344d8
    { id: "pancakes", name: "Buttermilk Pancakes", category: "Breakfast", price: 320,
      description: "A tall stack with salted butter, maple syrup and banana.", tags: ["Veg"],
      image: u("1567620905732-2d1ec7ab7445", 800) }, // Unsplash 1567620905732-2d1ec7ab7445
    { id: "french-toast", name: "Brioche French Toast", category: "Breakfast", price: 330,
      description: "Thick brioche, cinnamon custard, caramelised banana.", tags: ["Veg"],
      image: u("1484723091739-30a097e8f929", 800) }, // Unsplash 1484723091739-30a097e8f929

    // Mains
    { id: "grain-bowl", name: "Garden Grain Bowl", category: "Mains", price: 380, popular: true,
      description: "Quinoa, roasted vegetables, chickpeas, greens and tahini.", tags: ["Vegan"],
      image: u("1512621776951-a57141f2eefd", 800) }, // Unsplash 1512621776951-a57141f2eefd
    { id: "ember-burger", name: "Ember Smash Burger", category: "Mains", price: 420, popular: true,
      description: "Two smashed patties, cheddar, pickles and house sauce, with fries.",
      image: u("1568901346375-23c9450c58cd", 800) }, // Unsplash 1568901346375-23c9450c58cd
    { id: "pasta", name: "Wood-Fired Tomato Pasta", category: "Mains", price: 390,
      description: "Penne in slow-roasted tomato sauce with garlic, basil and parmesan.", tags: ["Veg"],
      image: u("1621996346565-e3dbc646d9a9", 800) }, // Unsplash 1621996346565-e3dbc646d9a9
    { id: "tofu-bowl", name: "Crispy Tofu Bowl", category: "Mains", price: 350,
      description: "Crispy tofu, soft egg, corn, cucumber, red cabbage and greens.", tags: ["Veg"],
      image: u("1546069901-ba9599a7e63c", 800) }, // Unsplash 1546069901-ba9599a7e63c

    // Desserts
    { id: "choc-cake", name: "Dark Chocolate Cake", category: "Desserts", price: 260, popular: true,
      description: "Rich 70% chocolate layers with a ganache top.", tags: ["Veg"],
      image: u("1578985545062-69928b1d9587", 800) }, // Unsplash 1578985545062-69928b1d9587
    { id: "tiramisu", name: "Tiramisu", category: "Desserts", price: 280,
      description: "Espresso-soaked sponge and mascarpone cream.", tags: ["Veg"],
      image: u("1571877227200-a0d98ea607e9", 800) }, // Unsplash 1571877227200-a0d98ea607e9
    { id: "parfait", name: "Strawberry Yoghurt Pot", category: "Desserts", price: 220,
      description: "Greek yoghurt, strawberry compote and fresh berries.", tags: ["Veg"],
      image: u("1488477181946-6428a0291777", 800) }, // Unsplash 1488477181946-6428a0291777
  ] as MenuItem[],

  // ---------- Gallery ----------
  gallery: [
    { src: u("1501339847302-ac426a4a7cbb", 1400), alt: "Café sign glowing above the counter" }, // Unsplash 1501339847302-ac426a4a7cbb
    { src: u("1509042239860-f550ce710b93", 1400), alt: "Latte art in a ceramic cup" }, // Unsplash 1509042239860-f550ce710b93
    { src: u("1521017432531-fbd92d768814", 1400), alt: "Long wooden tables in an open café" }, // Unsplash 1521017432531-fbd92d768814
    { src: u("1525351484163-7529414344d8", 1400), alt: "Avocado toast with egg" }, // Unsplash 1525351484163-7529414344d8
    { src: u("1447933601403-0c6688de566e", 1400), alt: "Freshly roasted coffee beans" }, // Unsplash 1447933601403-0c6688de566e
    { src: u("1453614512568-c4024d13c247", 1400), alt: "Cozy café corner with a chalkboard menu" }, // Unsplash 1453614512568-c4024d13c247
    { src: u("1578985545062-69928b1d9587", 1400), alt: "Slice of chocolate cake" }, // Unsplash 1578985545062-69928b1d9587
    { src: u("1514432324607-a09d9b4aefdd", 1400), alt: "A fresh cup of black coffee" }, // Unsplash 1514432324607-a09d9b4aefdd
  ],

  // ---------- Reviews (samples for the demo) ----------
  reviewsAreSamples: true, // shows a "Sample reviews" label. Set false for real reviews.
  reviews: [
    { name: "Priya S.", rating: 5, text: "The flat white is the best in the city, and nobody rushes you out. My favourite place to work on Sundays." },
    { name: "Daniel M.", rating: 5, text: "Came for coffee, stayed for the smash burger. Friendly staff and the food came out fast." },
    { name: "Aisha K.", rating: 4, text: "Lovely warm space with great light. The pancakes are huge, so come hungry." },
    { name: "Rohan V.", rating: 5, text: "Booked a table for six on WhatsApp in two minutes. Tiramisu was perfect." },
  ],

  // ---------- Reservations ----------
  reservations: {
    maxGuests: 12,
    note: "We'll confirm your table on WhatsApp within 15 minutes during opening hours.",
  },

  // ---------- Chatbot ----------
  chatbot: {
    botName: "Ember Assistant",
    greeting: "Hi! I can help with our menu, prices, opening hours, location and table bookings.",
    suggestions: ["What's popular?", "Are you open now?", "Where are you?", "Book a table"],
    extraKnowledge: [
      "Free Wi-Fi is available for guests.",
      "We have vegan and vegetarian options, marked on the menu.",
      "Pets are welcome in the outdoor seating area.",
      "We accept cash, cards and UPI.",
    ],
  },

  // ---------- SEO ----------
  seo: {
    title: "Ember Café | Coffee, breakfast & wood-fired plates in Varanasi",
    description:
      "Single-origin coffee, all-day breakfast and wood-fired plates near Assi Ghat, Varanasi. See the menu, book a table or order on WhatsApp.",
    keywords: ["café", "coffee", "breakfast", "Varanasi", "Assi Ghat", "brunch"],
    ogImage: u("1495474472287-4d71bcdd2085", 1200),
  },

  // ---------- Agency credit ----------
  credit: { text: "Demo site by MadeMatrix", url: "" }, // add your agency URL to make it a link
};

export type Business = typeof business;
