/**
 * SP ICE CREAMS - Quick-Commerce Wholesale Web App Engine
 * High-performance mobile-first wholesale catalog, live cart & WhatsApp order engine.
 */

// ==========================================
// 1. PRODUCT CATALOG DATA
// ==========================================
const PRODUCTS = [
  // --- Bulk Tubs (4L / 5L) ---
  {
    id: "tub-butterscotch-4l",
    name: "Black Currant Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 420,
    mrp: 520,
    discountBadge: "19% OFF",
    specialTag: "BESTSELLER",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/black-currant/1-black-currant-bowl.jpg",
    images: [
      { url: "images/black-currant/1-black-currant-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/black-currant/2-black-currant-front.jpg", label: "2. Scoop & Kwality Wall's" },
      { url: "images/black-currant/3-black-currant-pack.jpg", label: "3. Parlour Pack & Bowl" },
      { url: "images/black-currant/4-black-currant-open.jpg", label: "4. Open Box" }
    ],
    description: "Exotic wild black currant berries blended with smooth sweet cream and rich berry swirls in a 4L Parlour Pack."
  },
  {
    id: "tub-chocolate-4l",
    name: "Chocolate",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 460,
    mrp: 580,
    discountBadge: "21% OFF",
    specialTag: "HIGH DEMAND",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/chocolate/3-scoop-bowl.jpg",
    images: [
      { url: "images/chocolate/3-scoop-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/chocolate/1-outer-pack.jpg", label: "2. Outer Box" },
      { url: "images/chocolate/4-pack-closeup.jpg", label: "3. Parlour Pack View" },
      { url: "images/chocolate/2-open-box.jpg", label: "4. Open Box" }
    ],
    description: "Decadent dark cocoa ice cream infused with velvety chocolate swirls and rich creamy scoopability."
  },
  {
    id: "tub-mango-4l",
    name: "Mango Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 450,
    mrp: 550,
    discountBadge: "18% OFF",
    specialTag: "SUMMER SPECIAL",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/mango/1-mango-angled.jpg",
    images: [
      { url: "images/mango/1-mango-angled.jpg", label: "1. Mango Bowl & Pack" },
      { url: "images/mango/2-mango-front.jpg", label: "2. Front Label & Scoops" },
      { url: "images/mango/3-mango-bowl.jpg", label: "3. Glass Bowl Scoops" },
      { url: "images/mango/4-mango-pack.jpg", label: "4. Parlour Pack View" }
    ],
    description: "Crafted with 100% natural Ratnagiri Alphonso mango pulp. Unmatched natural golden aroma."
  },
  {
    id: "tub-vanilla-5l",
    name: "Tutti Fruity Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 380,
    mrp: 480,
    discountBadge: "21% OFF",
    specialTag: "CATERING FAVORITE",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/tutti-fruity/1-tutti-fruity-bowl.jpg",
    images: [
      { url: "images/tutti-fruity/1-tutti-fruity-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/tutti-fruity/2-tutti-fruity-angle.jpg", label: "2. Angled Bowl View" },
      { url: "images/tutti-fruity/3-tutti-fruity-pack.jpg", label: "3. Parlour Pack View" },
      { url: "images/tutti-fruity/4-tutti-fruity-open.jpg", label: "4. Open Box" }
    ],
    description: "Nostalgic creamy dessert loaded with vibrant candied papaya fruit bites and juicy fruit essence in a 4L Parlour Pack."
  },
  {
    id: "tub-rajbhog-4l",
    name: "American Nuts Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 540,
    mrp: 680,
    discountBadge: "20% OFF",
    specialTag: "ROYAL WEDDING",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/american-nuts/1-american-nuts-bowl.jpg",
    images: [
      { url: "images/american-nuts/1-american-nuts-bowl.jpg", label: "1. Glass Bowl Scoop" },
      { url: "images/american-nuts/2-american-nuts-pack.jpg", label: "2. Parlour Pack & Bowl" },
      { url: "images/american-nuts/3-american-nuts-open.jpg", label: "3. Open Box" },
      { url: "images/american-nuts/4-american-nuts-front.jpg", label: "4. Front Pack View" }
    ],
    description: "Iconic creamy caramel-infused vanilla ice cream loaded with roasted almonds, crunchy cashews, choco chips, and juicy raisins."
  },
  {
    id: "tub-coconut-4l",
    name: "Kesar Pista Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 490,
    mrp: 620,
    discountBadge: "21% OFF",
    specialTag: "GOURMET",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/kesar-pista/1-kesar-pista-bowl.jpg",
    images: [
      { url: "images/kesar-pista/1-kesar-pista-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/kesar-pista/2-kesar-pista-pack.jpg", label: "2. Parlour Pack & Bowl" },
      { url: "images/kesar-pista/3-kesar-pista-closeup.jpg", label: "3. Close-Up Label & Bowl" },
      { url: "images/kesar-pista/4-kesar-pista-front.jpg", label: "4. Front Pack View" }
    ],
    description: "Authentic royal saffron ice cream blended with premium crushed green pistachios and fragrant Kashmir saffron strands in a 4L Parlour Pack."
  },
  {
    id: "pack-strawberry-cones-20",
    name: "Strawberry Supreme Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 380,
    mrp: 480,
    discountBadge: "21% OFF",
    specialTag: "KIDS FAVORITE",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/strawberry/1-strawberry-label.jpg",
    images: [
      { url: "images/strawberry/1-strawberry-label.jpg", label: "1. Strawberry Supreme Label" },
      { url: "images/strawberry/2-strawberry-bowl.jpg", label: "2. Glass Bowl Scoops" },
      { url: "images/strawberry/3-strawberry-closeup.jpg", label: "3. Top Scoop View" },
      { url: "images/strawberry/4-strawberry-pack.jpg", label: "4. Parlour Pack View" }
    ],
    description: "Creamy, refreshing Strawberry Supreme ice cream crafted with sweet berry richness in a 4L commercial parlour pack."
  },
  {
    id: "pack-blackcurrant-cups-20",
    name: "Mawa Badam Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 440,
    mrp: 560,
    discountBadge: "21% OFF",
    specialTag: "PREMIUM",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/mawa-badam/1-mawa-badam-bowl.jpg",
    images: [
      { url: "images/mawa-badam/1-mawa-badam-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/mawa-badam/2-mawa-badam-front.jpg", label: "2. Scoop & Morcream Pack" },
      { url: "images/mawa-badam/3-mawa-badam-pack.jpg", label: "3. Full Pack & Bowl" },
      { url: "images/mawa-badam/4-mawa-badam-box.jpg", label: "4. Outer Box" }
    ],
    description: "Rich traditional Morcream Mawa Badam ice cream infused with creamy khoya and crunchy roasted almond slivers."
  },

  // --- Kulfi & Sticks ---
  {
    id: "pack-kesar-pista-kulfi-30",
    name: "Magic Bubble Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 600,
    mrp: 750,
    discountBadge: "20% OFF",
    specialTag: "BESTSELLER",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/magic-bubble/1-magic-bubble-bowl.jpg",
    images: [
      { url: "images/magic-bubble/1-magic-bubble-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/magic-bubble/2-magic-bubble-front.jpg", label: "2. Scoop & Morcream Pack" },
      { url: "images/magic-bubble/3-magic-bubble-pack.jpg", label: "3. Full Pack & Bowl" },
      { url: "images/magic-bubble/4-magic-bubble-box.jpg", label: "4. Outer Box" }
    ],
    description: "Creamy Morcream Magic Bubble ice cream swirled with rich chocolate fudge and crunchy roasted nuts in a 4L commercial pack."
  },
  {
    id: "pack-malai-rabdi-kulfi-30",
    name: "Sapota Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 540,
    mrp: 690,
    discountBadge: "22% OFF",
    specialTag: "TRADITIONAL",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/sapota/1-sapota-bowl.jpg",
    images: [
      { url: "images/sapota/1-sapota-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/sapota/2-sapota-front.jpg", label: "2. Scoop & Creamy Day Pack" },
      { url: "images/sapota/3-sapota-pack.jpg", label: "3. Full Pack & Bowl" },
      { url: "images/sapota/4-sapota-box.jpg", label: "4. Outer Box" }
    ],
    description: "Rich Creamy Day Sapota (Chikoo) frozen dessert blended with authentic natural sapota fruit richness in a 4L commercial pack."
  },
  {
    id: "pack-mango-duet-40",
    name: "Almond Gibbs Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 480,
    mrp: 600,
    discountBadge: "20% OFF",
    specialTag: "HIGH VOLUME",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/almond-gibbs/1-almond-gibbs-bowl.jpg",
    images: [
      { url: "images/almond-gibbs/1-almond-gibbs-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/almond-gibbs/2-almond-gibbs-scoops.jpg", label: "2. Scoop Close-Up" },
      { url: "images/almond-gibbs/3-almond-gibbs-front.jpg", label: "3. Scoop & Morcream Pack" },
      { url: "images/almond-gibbs/4-almond-gibbs-pack.jpg", label: "4. Full Pack & Bowl" }
    ],
    description: "Indulgent Morcream Almond Gibbs ice cream packed with crunchy roasted almond bits and rich swirls in a 4L commercial pack."
  },
  {
    id: "pack-chocobar-deluxe-30",
    name: "Caramel Nuts Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 510,
    mrp: 660,
    discountBadge: "23% OFF",
    specialTag: "POPULAR",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/caramel-nuts/1-caramel-nuts-bowl.jpg",
    images: [
      { url: "images/caramel-nuts/1-caramel-nuts-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/caramel-nuts/2-caramel-nuts-front.jpg", label: "2. Scoop & Dairy Cool Pack" },
      { url: "images/caramel-nuts/3-caramel-nuts-pack.jpg", label: "3. Full Pack & Bowl" },
      { url: "images/caramel-nuts/4-caramel-nuts-box.jpg", label: "4. Outer Box" }
    ],
    description: "Dairy Cool Premium Caramel Nuts frozen dessert loaded with golden butterscotch-caramel praline and roasted crunchy nuts in a 4L commercial pack."
  },

  // --- Gourmet & Party Packs ---
  {
    id: "combo-wedding-mega-feast",
    name: "Berry Berry Bulk Tub",
    category: "tubs",
    categoryLabel: "Bulk Tubs (4L/5L)",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 1750,
    mrp: 2300,
    discountBadge: "24% OFF",
    specialTag: "MEGA SAVER",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/berry-berry/1-berry-berry-bowl.jpg",
    images: [
      { url: "images/berry-berry/1-berry-berry-bowl.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/berry-berry/2-berry-berry-front.jpg", label: "2. Scoop & Creamy Day Pack" },
      { url: "images/berry-berry/3-berry-berry-pack.jpg", label: "3. Full Pack & Bowl" },
      { url: "images/berry-berry/4-berry-berry-box.jpg", label: "4. Open Box" }
    ],
    description: "Creamy pink Berry Berry ice cream loaded with luscious berry chunks and crunchy nuts in a 4L commercial pack."
  },
  {
    id: "combo-birthday-party-pack",
    name: "Birthday Bash Tub & Toppings Combo",
    category: "party",
    categoryLabel: "Gourmet & Party Packs",
    size: "2 x 4L Tubs + Chocolate Sauce + Nuts",
    wholesalePrice: 980,
    mrp: 1250,
    discountBadge: "22% OFF",
    specialTag: "COMPLETE SET",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80",
    description: "1x Chocolate 4L tub, 1x Butterscotch 4L tub, Hershey's chocolate drizzle bottle and rainbow sprinkles."
  },

  // --- 1L & Family Tub Packs ---
  {
    id: "tub-black-forest-1l",
    name: "Black Forest 1L",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "1L Family Tub",
    wholesalePrice: 236,
    mrp: 295,
    discountBadge: "20% OFF",
    specialTag: "BESTSELLER",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/black-forest-1l/1-black-forest.jpg",
    images: [
      { url: "images/black-forest-1l/1-black-forest.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/black-forest-1l/2-black-forest.jpg", label: "2. Scoop & Tub" },
      { url: "images/black-forest-1l/3-black-forest.jpg", label: "3. Closed Lid View" },
      { url: "images/black-forest-1l/4-black-forest.jpg", label: "4. Sealed 1L Tub" }
    ],
    description: "CreamyDay Black Forest frozen dessert loaded with rich chocolate cake crumble and creamy vanilla swirls in a 1L family tub."
  },
  {
    id: "tub-butterscotch-1l",
    name: "Butterscotch Ice Cream 1L",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "1L Family Tub",
    wholesalePrice: 128,
    mrp: 160,
    discountBadge: "20% OFF",
    specialTag: "CLASSIC",
    deliveryTag: "⚡ 24h Delivery",
    image: "images/butterscotch-1l/1-butterscotch.jpg",
    images: [
      { url: "images/butterscotch-1l/1-butterscotch.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/butterscotch-1l/2-butterscotch.jpg", label: "2. Tub Top & Lid" },
      { url: "images/butterscotch-1l/3-butterscotch.jpg", label: "3. Front Tub View" },
      { url: "images/butterscotch-1l/4-butterscotch.jpg", label: "4. Sealed 1L Tub" }
    ],
    description: "CreamyDay Butterscotch frozen dessert swirled with golden butterscotch richness and crunchy praline bits in a 1L family tub."
  },
  {
    id: "tub-alphonso-mango-700ml",
    name: "Mango",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "700ml Family Tub",
    wholesalePrice: 144,
    mrp: 180,
    discountBadge: "20% OFF",
    specialTag: "SUMMER HIT",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/alphonso-mango-700ml/1-alphonso-mango.jpg",
    images: [
      { url: "images/alphonso-mango-700ml/1-alphonso-mango.jpg", label: "1. Front Pack View" },
      { url: "images/alphonso-mango-700ml/2-alphonso-mango.jpg", label: "2. Rich & Creamy Highlights" },
      { url: "images/alphonso-mango-700ml/3-alphonso-mango.jpg", label: "3. Mango Scoop Presentation" },
      { url: "images/alphonso-mango-700ml/4-alphonso-mango.jpg", label: "4. Nutrition & Pack Info" }
    ],
    description: "Real Alphonso mango richness churned into a velvety 700ml tub for effortless retail & party serving."
  },
  {
    id: "tub-oreo-and-cream-700ml",
    name: "Oreo and Cream",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "700ml Family Tub",
    wholesalePrice: 244,
    mrp: 305,
    discountBadge: "20% OFF",
    specialTag: "KIDS FAVORITE",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80",
    description: "Velvety vanilla cream packed with crunchy crushed Oreo cookie pieces in a convenient 700ml pack."
  },
  {
    id: "tub-arun-dark-chocolate-1l",
    name: "Arun Dark Chocolate Tub",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "1L Family Tub",
    wholesalePrice: 380,
    mrp: 450,
    discountBadge: "16% OFF",
    specialTag: "PREMIUM",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=600&q=80",
    description: "Intense velvety dark chocolate Arun 1L family tub crafted for true cocoa lovers and dessert counters."
  },
  {
    id: "tub-butterscotch-family-1l",
    name: "Butterscotch Family Tub",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "1L Family Tub",
    wholesalePrice: 220,
    mrp: 270,
    discountBadge: "19% OFF",
    specialTag: "FAMILY FAVORITE",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=600&q=80",
    description: "Creamy golden butterscotch ice cream speckled with crunchy caramelized praline cashew bits in a 1L family tub."
  },
  {
    id: "tub-strawberry-family-1l",
    name: "Strawberry Family Tub",
    category: "family-tubs",
    categoryLabel: "1L & Family Tubs",
    size: "1L Family Tub",
    wholesalePrice: 210,
    mrp: 260,
    discountBadge: "19% OFF",
    specialTag: "FRUIT CLASSIC",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    description: "Fresh, fruity strawberry cream ice cream with berry sweetness in a smooth 1L family pack."
  },

  // --- Cones ---
  {
    id: "cone-cornetto-magnum-almond",
    name: "Cornetto Magnum Almond",
    category: "cones",
    categoryLabel: "Cones",
    size: "Luxury Cone (120ml)",
    wholesalePrice: 45,
    mrp: 55,
    discountBadge: "18% OFF",
    specialTag: "FAST SELLER",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/cornetto-magnum-almond/1-magnum-almond-cone.jpg",
    images: [
      { url: "images/cornetto-magnum-almond/1-magnum-almond-cone.jpg", label: "1. Chocolate Almond Cone" },
      { url: "images/cornetto-magnum-almond/2-magnum-almond-cone.jpg", label: "2. Roasted Almonds & Cocoa" },
      { url: "images/cornetto-magnum-almond/3-magnum-almond-cone.jpg", label: "3. Crispy Waffle View" }
    ],
    description: "Velvety vanilla and dark chocolate ice cream topped with crunchy roasted almond slices inside a crispy waffle cone."
  },
  {
    id: "cone-cornetto-discoreo",
    name: "Cornetto Disc Oreo Ice Cream",
    category: "cones",
    categoryLabel: "Cones",
    size: "Disc Cone (115ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "POPULAR",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/cornetto-disc-oreo/1-disc-oreo.jpg",
    images: [
      { url: "images/cornetto-disc-oreo/1-disc-oreo.jpg", label: "1. Wrapped Disc Oreo Cone" },
      { url: "images/cornetto-disc-oreo/2-disc-oreo.jpg", label: "2. Chocolate Disc & Crumble" },
      { url: "images/cornetto-disc-oreo/3-disc-oreo.jpg", label: "3. Oreo Waffle Cone View" }
    ],
    description: "Rich chocolate disc over creamy vanilla Oreo cookie crumble inside a crunchy cocoa-tinted waffle cone."
  },
  {
    id: "cone-cornetto-almond-crunch-special",
    name: "Cornetto Almond Crunch",
    category: "cones",
    categoryLabel: "Cones",
    size: "Special Cone (105ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "SPECIAL",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/cornetto-almond-crunch/3-almond-crunch.jpg",
    images: [
      { url: "images/cornetto-almond-crunch/3-almond-crunch.jpg", label: "1. Flavour Highlights" },
      { url: "images/cornetto-almond-crunch/1-almond-crunch.jpg", label: "2. Almond Crunch Cone" },
      { url: "images/cornetto-almond-crunch/2-almond-crunch.jpg", label: "3. Caramel Core & Almonds" }
    ],
    description: "Creamy vanilla ice cream with an irresistible caramel core, rich chocolate sauce, and crunchy almond toppings in a crispy 105ml cone."
  },
  {
    id: "cone-cornetto-disc-choco-brownie",
    name: "Cornetto Disc Choco Brownie",
    category: "cones",
    categoryLabel: "Cones",
    size: "Disc Cone (115ml)",
    wholesalePrice: 51,
    mrp: 65,
    discountBadge: "22% OFF",
    specialTag: "DISC EDITION",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/cornetto-disc-choco-brownie/1-disc-choco-brownie.jpg",
    images: [
      { url: "images/cornetto-disc-choco-brownie/1-disc-choco-brownie.jpg", label: "1. Wrapped Disc Choco Brownie" },
      { url: "images/cornetto-disc-choco-brownie/2-disc-choco-brownie.jpg", label: "2. Brownie Fudge & Cone" },
      { url: "images/cornetto-disc-choco-brownie/3-disc-choco-brownie.jpg", label: "3. Choco Disc & Fudge Core" }
    ],
    description: "Crowned with a crisp Belgian chocolate disc over brownie-studded chocolate ice cream."
  },
  {
    id: "cone-magnum-almond",
    name: "Magnum Almond Cone",
    category: "cones",
    categoryLabel: "Cones",
    size: "Luxury Cone (120ml)",
    wholesalePrice: 90,
    mrp: 110,
    discountBadge: "18% OFF",
    specialTag: "LUXURY",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80",
    description: "Indulgent Magnum Belgian chocolate crackle shell and roasted Californian almonds atop a crunchy cone."
  },
  {
    id: "cone-cornetto-disc-oreo",
    name: "Cornetto Disc Oreo",
    category: "cones",
    categoryLabel: "Cones",
    size: "Disc Cone (115ml)",
    wholesalePrice: 55,
    mrp: 70,
    discountBadge: "21% OFF",
    specialTag: "TRENDING",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80",
    description: "Crunchy Oreo cookie disc layered over creamy cookies-and-cream in a dark chocolate wafer cone."
  },
  {
    id: "cone-cornetto-almond-crunch",
    name: "Cornetto Almond Crunch",
    category: "cones",
    categoryLabel: "Cones",
    size: "Single Cone (105ml)",
    wholesalePrice: 45,
    mrp: 55,
    discountBadge: "18% OFF",
    specialTag: "CRUNCHY",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/cornetto-almond-crunch/3-almond-crunch.jpg",
    images: [
      { url: "images/cornetto-almond-crunch/3-almond-crunch.jpg", label: "1. Flavour Highlights" },
      { url: "images/cornetto-almond-crunch/1-almond-crunch.jpg", label: "2. Almond Crunch Cone" },
      { url: "images/cornetto-almond-crunch/2-almond-crunch.jpg", label: "3. Caramel Core & Almonds" }
    ],
    description: "Toasted almond crunch and caramel swirl inside a crisp chocolate-tipped cone."
  },

  // --- Ice Cream Bars ---
  {
    id: "bar-magnum-brownie",
    name: "Magnum Brownie",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (80ml)",
    wholesalePrice: 90,
    mrp: 110,
    discountBadge: "18% OFF",
    specialTag: "INDULGENT",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/magnum-brownie/1-magnum-brownie.jpg",
    images: [
      { url: "images/magnum-brownie/1-magnum-brownie.jpg", label: "1. Brownie Pack & Bar" },
      { url: "images/magnum-brownie/2-magnum-brownie.jpg", label: "2. Fudge Brownie Plate" },
      { url: "images/magnum-brownie/3-magnum-brownie.jpg", label: "3. Sealed Brownie Pack" }
    ],
    description: "Fudgy chocolate brownie ice cream enrobed in cracking Belgian chocolate."
  },
  {
    id: "bar-magnum-caramel-pop",
    name: "Magnum Caramel Pop",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (80ml)",
    wholesalePrice: 90,
    mrp: 110,
    discountBadge: "18% OFF",
    specialTag: "NEW ARRIVAL",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/magnum-caramel-pop/1-magnum-caramel-pop.jpg",
    images: [
      { url: "images/magnum-caramel-pop/1-magnum-caramel-pop.jpg", label: "1. Caramel Pop & Popcorn" },
      { url: "images/magnum-caramel-pop/2-magnum-caramel-pop.jpg", label: "2. Pack & Caramel Bar" },
      { url: "images/magnum-caramel-pop/3-magnum-caramel-pop.jpg", label: "3. Caramel Swirl Core" }
    ],
    description: "Salted caramel popcorn flavor wrapped in golden caramelized white & milk chocolate."
  },
  {
    id: "bar-magnum-chocolate-truffle",
    name: "Magnum Chocolate Truffle",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (80ml)",
    wholesalePrice: 80,
    mrp: 100,
    discountBadge: "20% OFF",
    specialTag: "SIGNATURE",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1c1VMyu4FIaPPhq1C9yVopivxbK8eCvjh&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1c1VMyu4FIaPPhq1C9yVopivxbK8eCvjh&sz=w1000", label: "1. Chocolate Truffle Bar" },
      { url: "https://drive.google.com/thumbnail?id=19FQ9vnDRjdRlSinqNK5PJGRzRXj2ZE9X&sz=w1000", label: "2. Rich Truffle View" },
      { url: "https://drive.google.com/thumbnail?id=1mExQ31-Sz1YkAhlV9zpSjoam2Pvgxml0&sz=w1000", label: "3. Pack & Truffle Coat" }
    ],
    description: "Velvety chocolate truffle ice cream coated in thick cracking Belgian dark chocolate."
  },
  {
    id: "bar-magnum-pistachio",
    name: "Magnum Pistachio",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (80ml)",
    wholesalePrice: 90,
    mrp: 110,
    discountBadge: "18% OFF",
    specialTag: "PREMIUM",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&w=600&q=80",
    description: "Roasted pistachio ice cream dipped in smooth Belgian milk chocolate with pistachio nibs."
  },
  {
    id: "bar-magnum-almond-bar",
    name: "Magnum Almond Bar",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (80ml)",
    wholesalePrice: 90,
    mrp: 110,
    discountBadge: "18% OFF",
    specialTag: "BESTSELLER",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/magnum-almond-bar/1-magnum-almond-bar.jpg",
    images: [
      { url: "images/magnum-almond-bar/1-magnum-almond-bar.jpg", label: "1. Magnum Almond Bar & Pack" },
      { url: "images/magnum-almond-bar/2-magnum-almond-bar.jpg", label: "2. Roasted Almond Coating" },
      { url: "images/magnum-almond-bar/3-magnum-almond-bar.jpg", label: "3. Creamy Vanilla Bar" }
    ],
    description: "Smooth Madagascan vanilla bar dipped in thick Belgian milk chocolate and roasted almonds."
  },
  {
    id: "bar-feast-cadbury-crackle",
    name: "Feast Cadbury Crackle",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (75ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "CRUNCHY CORE",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
    description: "Iconic Feast chocolate bar with Cadbury Crackle crispies and a solid chocolate core."
  },
  {
    id: "bar-feast-chocobar",
    name: "Feast Chocobar",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "₹10 Mini / ₹20 Regular Bar",
    wholesalePrice: 20,
    mrp: 25,
    discountBadge: "20% OFF",
    specialTag: "MASS SELLER",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=600&q=80",
    description: "Classic creamy vanilla ice cream dipped in crisp milk chocolate coating (available in ₹10 & ₹20 packs)."
  },
  {
    id: "bar-feast-hardcore",
    name: "Feast Hardcore",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (70ml)",
    wholesalePrice: 35,
    mrp: 45,
    discountBadge: "22% OFF",
    specialTag: "DOUBLE CHOCO",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
    description: "Thick crunchy dark chocolate shell around rich cocoa ice cream with a solid chocolate fudge core."
  },
  {
    id: "bar-paddle-pop-nutty-bar",
    name: "Paddle Pop Nutty Bar",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (60ml)",
    wholesalePrice: 20,
    mrp: 25,
    discountBadge: "20% OFF",
    specialTag: "KIDS HIT",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=80",
    description: "Creamy vanilla-chocolate ice cream bar coated in milk chocolate and roasted crunchy nut bits."
  },

  // --- Sticks & Kulfi ---
  {
    id: "kulfi-kulfeez-kesar-pista",
    name: "Kulfeez Kesar Pista Kulfi",
    category: "kulfi",
    categoryLabel: "Sticks & Kulfi",
    size: "Single Stick (60ml)",
    wholesalePrice: 30,
    mrp: 40,
    discountBadge: "25% OFF",
    specialTag: "TRADITIONAL",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    description: "Rich slow-simmered malai kulfi infused with saffron strands and green pistachios."
  },
  {
    id: "slice-cassatta-wonder-wheel",
    name: "Cassatta Wonder Wheel",
    category: "kulfi",
    categoryLabel: "Sticks & Kulfi",
    size: "Single Slice (120ml)",
    wholesalePrice: 55,
    mrp: 70,
    discountBadge: "21% OFF",
    specialTag: "PARTY FAVORITE",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=600&q=80",
    description: "Classic tri-layer Cassatta wheel with sponge cake base, tutti fruity, and roasted cashews."
  },
  {
    id: "sandwich-chocolate-vanilla",
    name: "Sandwich Chocolate & Vanilla",
    category: "kulfi",
    categoryLabel: "Sticks & Kulfi",
    size: "Single Sandwich (95ml)",
    wholesalePrice: 35,
    mrp: 45,
    discountBadge: "22% OFF",
    specialTag: "VALUE PICK",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80",
    description: "Soft dark cocoa biscuits sandwiching a thick slab of creamy vanilla ice cream."
  },
  {
    id: "stick-twister-mango",
    name: "Twister Mango",
    category: "kulfi",
    categoryLabel: "Sticks & Kulfi",
    size: "Single Stick (65ml)",
    wholesalePrice: 20,
    mrp: 25,
    discountBadge: "20% OFF",
    specialTag: "FRUITY SWIRL",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=600&q=80",
    description: "Refreshing spiraled mango sorbet and creamy vanilla ice lolly stick for summer retail counters."
  },

  // --- Mocktails (Event & Party Supply) ---
  {
    id: "mocktail-virgin-mojito",
    name: "Virgin Mojito",
    category: "mocktails",
    categoryLabel: "Mocktails (Event Supply)",
    size: "Event Serving (250ml)",
    wholesalePrice: 60,
    mrp: 80,
    discountBadge: "25% OFF",
    specialTag: "EVENT COOLER",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80",
    description: "Chilled muddled garden mint, fresh lime zest, and sparkling soda for weddings and parties."
  },
  {
    id: "mocktail-blue-lagoon",
    name: "Blue Lagoon",
    category: "mocktails",
    categoryLabel: "Mocktails (Event Supply)",
    size: "Event Serving (250ml)",
    wholesalePrice: 65,
    mrp: 85,
    discountBadge: "24% OFF",
    specialTag: "PARTY HIT",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/blue-lagoon/1-blue-lagoon.jpg",
    images: [
      { url: "images/blue-lagoon/1-blue-lagoon.jpg", label: "1. Chilled Blue Lagoon" },
      { url: "images/blue-lagoon/2-blue-lagoon.jpg", label: "2. Lime & Mint Fizz" },
      { url: "images/blue-lagoon/3-blue-lagoon.jpg", label: "3. Mocktail Counter Serve" }
    ],
    description: "Vibrant blue curacao citrus refresher served ice-cold for receptions and corporate events."
  },
  {
    id: "mocktail-red",
    name: "Red Mocktail",
    category: "mocktails",
    categoryLabel: "Mocktails (Event Supply)",
    size: "Event Serving (250ml)",
    wholesalePrice: 55,
    mrp: 75,
    discountBadge: "27% OFF",
    specialTag: "REFRESHING",
    deliveryTag: "⚡ 24h Delivery",
    noCrop: true,
    image: "images/red-mocktail/1-red-mocktail.jpg",
    images: [
      { url: "images/red-mocktail/1-red-mocktail.jpg", label: "1. Chilled Red Mocktail" },
      { url: "images/red-mocktail/2-red-mocktail.jpg", label: "2. Lime & Mint Fizz" },
      { url: "images/red-mocktail/3-red-mocktail.jpg", label: "3. Event Counter Serve" }
    ],
    description: "Refreshing ruby-red citrus berry mocktail garnished with fresh lime slices, mint leaves, and chilled sparkling fizz."
  },
  {
    id: "mocktail-berry-fizz",
    name: "Berry Fizz",
    category: "mocktails",
    categoryLabel: "Mocktails (Event Supply)",
    size: "Event Serving (250ml)",
    wholesalePrice: 70,
    mrp: 90,
    discountBadge: "22% OFF",
    specialTag: "PREMIUM",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80",
    description: "Sparkling mixed berry mocktail with tangy cranberry-strawberry notes for festive counters."
  },

  // --- Cups & Sundae Cups ---
  {
    id: "cup-vanilla-supreme",
    name: "Vanilla Supreme Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 20,
    mrp: 25,
    discountBadge: "20% OFF",
    specialTag: "CLASSIC",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1549395156-e0c1fe6fc7a5?auto=format&fit=crop&w=600&q=80",
    description: "Smooth, creamy classic vanilla cup packed cleanly for events, retail freezers, and quick desserts."
  },
  {
    id: "cup-strawberry",
    name: "Strawberry Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 20,
    mrp: 25,
    discountBadge: "20% OFF",
    specialTag: "FRUIT CUP",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    description: "Sweet, refreshing pink strawberry ice cream cup ideal for kids, birthday parties, and retail counters."
  },
  {
    id: "cup-butterscotch",
    name: "Butterscotch Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 25,
    mrp: 30,
    discountBadge: "17% OFF",
    specialTag: "CRUNCHY",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=600&q=80",
    description: "Golden caramel butterscotch ice cream speckled with crunchy praline bits in a single-serve cup."
  },
  {
    id: "cup-chocolate",
    name: "Chocolate Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 25,
    mrp: 30,
    discountBadge: "17% OFF",
    specialTag: "KIDS FAVORITE",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
    description: "Rich cocoa chocolate ice cream in a convenient 100ml cup for parlours and party distributions."
  },
  {
    id: "cup-american-nuts",
    name: "American Nuts Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Deluxe Cup (120ml)",
    wholesalePrice: 35,
    mrp: 45,
    discountBadge: "22% OFF",
    specialTag: "NUTTY MIX",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=600&q=80",
    description: "Creamy ice cream loaded with roasted cashews, almonds, chocolate chips, and jelly bites in a 120ml cup."
  },
  {
    id: "cup-choco-brownie",
    name: "Choco Brownie Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Deluxe Cup (120ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "BESTSELLER",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=600&q=80",
    description: "Velvety dark chocolate ice cream layered with soft brownie chunks and fudge swirls in a cup."
  },
  {
    id: "cup-sundae-vanilla",
    name: "Sundae Vanilla Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Sundae Cup (125ml)",
    wholesalePrice: 35,
    mrp: 45,
    discountBadge: "22% OFF",
    specialTag: "SUNDAE",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80",
    description: "Layered vanilla sundae cup topped with rich chocolate fudge ripple and crisp nuts."
  },
  {
    id: "cup-strawberry-sundae",
    name: "Strawberry Sundae Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Sundae Cup (125ml)",
    wholesalePrice: 35,
    mrp: 45,
    discountBadge: "22% OFF",
    specialTag: "BERRY SWIRL",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80",
    description: "Creamy vanilla and strawberry sundae cup swirled with sweet ruby berry sauce."
  },
  {
    id: "cup-oreo-and-cream",
    name: "Oreo and Cream Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Deluxe Cup (120ml)",
    wholesalePrice: 45,
    mrp: 55,
    discountBadge: "18% OFF",
    specialTag: "TRENDING",
    deliveryTag: "⚡ 24h Delivery",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80",
    description: "Smooth vanilla cream packed with crushed crunchy Oreo chocolate cookies in a 120ml cup."
  }
];

// ==========================================
// 2. APPLICATION STATE
// ==========================================
const state = {
  cart: {}, // productId -> quantity
  currentStore: "Bhimadole Branch",
  activeCategory: "all",
  searchQuery: "",
  sortBy: "featured",
  selectedTimeSlot: "Morning (9 AM - 12 PM)",
  phoneTarget: "+91 81431 58474",
  cleanPhone: "918143158474",
  emailTarget: "psairam8474@gmail.com",
  layoutMode: "rows" // "rows" | "grid"
};

// Local storage key
const STORAGE_CART_KEY = "sp_icecreams_cart_v1";

// ==========================================
// 3. INITIALIZATION & SPLASH SCREEN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Load persisted cart if any
  try {
    const savedCart = localStorage.getItem(STORAGE_CART_KEY);
    if (savedCart) {
      state.cart = JSON.parse(savedCart);
    }
  } catch (err) {
    console.error("Cart storage parse error", err);
  }

  // Set default booking date to tomorrow
  initBookingDatePicker();

  // Initialize event listeners
  setupEventListeners();

  // Sync dynamic category pill counts
  updateCategoryCounts();

  // Initialize 3D Hero (Three.js) & Parallax Depth Scrolling
  initThreeHeroScene();
  initParallaxDepth();

  // Render initial catalog
  renderCatalog();

  // Update cart indicators
  updateCartUI();

  // Splash Screen Fade Out after 1.5 seconds
  const splashScreen = document.getElementById("splash-screen");
  if (splashScreen) {
    setTimeout(() => {
      splashScreen.classList.add("fade-out");
      setTimeout(() => {
        splashScreen.style.display = "none";
      }, 500);
    }, 1500);
  }
});

/**
 * Configure default delivery date to tomorrow and set min to today
 */
function initBookingDatePicker() {
  const dateInput = document.getElementById("booking-date");
  if (!dateInput) return;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const dd = String(tomorrow.getDate()).padStart(2, "0");
  const tomorrowFormatted = `${yyyy}-${mm}-${dd}`;

  const today = new Date();
  const todayFormatted = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  dateInput.min = todayFormatted;
  dateInput.value = tomorrowFormatted;
}

// ==========================================
// 4. EVENT LISTENERS SETUP
// ==========================================
function setupEventListeners() {
  // Store Selector toggle
  const storeSelectorBtn = document.getElementById("store-selector-btn");
  const storeWrapper = document.querySelector(".store-selector-wrapper");
  if (storeSelectorBtn && storeWrapper) {
    storeSelectorBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      storeWrapper.classList.toggle("open");
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!storeWrapper.contains(e.target)) {
        storeWrapper.classList.remove("open");
      }
    });

    // Store Option items
    const storeOptions = document.querySelectorAll(".store-option");
    storeOptions.forEach((option) => {
      option.addEventListener("click", () => {
        storeOptions.forEach((opt) => opt.classList.remove("active"));
        option.classList.add("active");
        state.currentStore = option.getAttribute("data-store");

        // Update displays
        document.getElementById("current-store-name").textContent = state.currentStore;
        document.getElementById("drawer-store-tag").textContent = `📍 ${state.currentStore}`;
        storeWrapper.classList.remove("open");

        showToast(`Fulfillment Depot set to: ${state.currentStore}`, "toast-success");
      });
    });
  }

  // Search input live filtering
  const searchInput = document.getElementById("catalog-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      if (clearSearchBtn) {
        clearSearchBtn.style.display = state.searchQuery ? "flex" : "none";
      }
      renderCatalog();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearSearchBtn.style.display = "none";
      renderCatalog();
      searchInput.focus();
    });
  }

  // Quick Chips Buttons
  const chipButtons = document.querySelectorAll(".chip-btn");
  chipButtons.forEach((chip) => {
    chip.addEventListener("click", () => {
      const query = chip.getAttribute("data-query");
      if (searchInput) {
        searchInput.value = query;
        state.searchQuery = query.toLowerCase();
        if (clearSearchBtn) clearSearchBtn.style.display = "flex";
      }

      chipButtons.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      // Scroll smoothly to products grid
      const catalogEl = document.getElementById("products-catalog");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: "smooth" });
      }

      renderCatalog();
    });
  });

  // Category Filter Pills
  const catPills = document.querySelectorAll(".cat-pill-btn");
  catPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      catPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeCategory = pill.getAttribute("data-category");
      renderCatalog();
    });
  });

  // Sort Selector
  const sortSelect = document.getElementById("catalog-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });
  }

  // Reset filter empty state button
  const resetFilterBtn = document.getElementById("reset-filter-btn");
  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeCategory = "all";
      if (searchInput) searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.style.display = "none";

      catPills.forEach((p) => p.classList.toggle("active", p.getAttribute("data-category") === "all"));
      chipButtons.forEach((c) => c.classList.remove("active"));

      renderCatalog();
    });
  }

  // Cart Drawer open/close triggers
  const openCartBtn = document.getElementById("open-cart-btn");
  const bottomNavCartBtn = document.getElementById("nav-btn-cart-drawer");
  const floatingPillBtn = document.getElementById("pill-view-cart-btn");
  const summaryCartLink = document.getElementById("summary-view-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");

  [openCartBtn, bottomNavCartBtn, floatingPillBtn, summaryCartLink].forEach((trigger) => {
    if (trigger) {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    }
  });

  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", closeCartDrawer);
  }

  if (cartDrawerOverlay) {
    cartDrawerOverlay.addEventListener("click", (e) => {
      if (e.target === cartDrawerOverlay) {
        closeCartDrawer();
      }
    });
  }

  // "Schedule Date & Time Slot Delivery" button inside cart drawer
  const gotoScheduleBtn = document.getElementById("btn-goto-schedule");
  if (gotoScheduleBtn) {
    gotoScheduleBtn.addEventListener("click", () => {
      closeCartDrawer();
      const bookingSection = document.getElementById("bulk-booking-section");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Wholesale Partner Account Modal
  const openAccountBtn = document.getElementById("open-account-btn");
  const closeAccountModal = document.getElementById("close-account-modal");
  const accountModalOverlay = document.getElementById("account-modal-overlay");

  if (openAccountBtn && accountModalOverlay) {
    openAccountBtn.addEventListener("click", () => {
      accountModalOverlay.classList.add("open");
    });
  }

  if (closeAccountModal && accountModalOverlay) {
    closeAccountModal.addEventListener("click", () => {
      accountModalOverlay.classList.remove("open");
    });
  }

  if (accountModalOverlay) {
    accountModalOverlay.addEventListener("click", (e) => {
      if (e.target === accountModalOverlay) {
        accountModalOverlay.classList.remove("open");
      }
    });
  }

  // Share Store on WhatsApp (Hero and Quick Tile)
  const heroShareBtn = document.getElementById("hero-whatsapp-share-btn");
  const tileShareBtn = document.getElementById("tile-share-whatsapp");

  [heroShareBtn, tileShareBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", handleShareStore);
    }
  });

  // Time Slot Selector buttons
  const slotButtons = document.querySelectorAll(".slot-btn");
  slotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedTimeSlot = btn.getAttribute("data-slot");
      showToast(`Selected time slot: ${state.selectedTimeSlot}`);
    });
  });

  // Pincode input verification simulation
  const pincodeInput = document.getElementById("booking-pincode");
  const pincodeBadge = document.getElementById("pincode-status");
  if (pincodeInput && pincodeBadge) {
    pincodeInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val.length === 6) {
        if (val.startsWith("520") || val.startsWith("521") || val.startsWith("534") || val.startsWith("533")) {
          pincodeBadge.textContent = "✓ Express Serviceable";
          pincodeBadge.style.backgroundColor = "#dcfce7";
          pincodeBadge.style.color = "#15803d";
        } else {
          pincodeBadge.textContent = "✓ Route Available";
          pincodeBadge.style.backgroundColor = "#fef3c7";
          pincodeBadge.style.color = "#b45309";
        }
      } else {
        pincodeBadge.textContent = "Check";
        pincodeBadge.style.backgroundColor = "#e0f2fe";
        pincodeBadge.style.color = "#0369a1";
      }
    });
  }

  // WhatsApp & Email Order Submission Triggers
  const submitBookingBtn = document.getElementById("btn-submit-whatsapp-booking");
  if (submitBookingBtn) {
    submitBookingBtn.addEventListener("click", () => handleBookingFormSubmit("whatsapp"));
  }

  const submitEmailBtn = document.getElementById("btn-submit-email-booking");
  if (submitEmailBtn) {
    submitEmailBtn.addEventListener("click", () => handleBookingFormSubmit("email"));
  }

  // Catalog Grid / Side-Scroll Rows View Switch
  const viewModeGrid = document.getElementById("view-mode-grid");
  const viewModeScroll = document.getElementById("view-mode-scroll");
  if (viewModeGrid && viewModeScroll) {
    const setLayoutMode = (mode) => {
      state.layoutMode = mode;
      viewModeGrid.classList.toggle("active", mode === "grid");
      viewModeScroll.classList.toggle("active", mode === "rows");
      renderCatalog();
    };
    viewModeGrid.addEventListener("click", () => setLayoutMode("grid"));
    viewModeScroll.addEventListener("click", () => setLayoutMode("rows"));
  }

  const cartWhatsAppCheckoutBtn = document.getElementById("btn-cart-whatsapp-checkout");
  if (cartWhatsAppCheckoutBtn) {
    cartWhatsAppCheckoutBtn.addEventListener("click", handleCartDirectWhatsAppCheckout);
  }

  // Product Image Lightbox Modal
  initImageLightbox();
}

/**
 * Update category filter pill counts dynamically from PRODUCTS
 */
function updateCategoryCounts() {
  const counts = { all: PRODUCTS.length, tubs: 0, "family-tubs": 0, cones: 0, bars: 0, kulfi: 0, cups: 0, mocktails: 0, party: 0 };
  PRODUCTS.forEach((p) => {
    if (Object.prototype.hasOwnProperty.call(counts, p.category)) {
      counts[p.category] += 1;
    }
  });
  Object.entries(counts).forEach(([key, val]) => {
    const el = document.getElementById(`cat-count-${key}`);
    if (el) el.textContent = String(val);
    const pill = document.getElementById(`cat-pill-${key}`);
    if (pill && key !== "all") {
      pill.style.display = val > 0 ? "" : "none";
    }
  });
}

// ==========================================
// 5. CATALOG RENDERING ENGINE
// ==========================================
const GALLERY_EXTRAS_BY_CATEGORY = {
  tubs: [
    { url: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=600&q=80", label: "2. Open Scoop View" },
    { url: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80", label: "3. Serving Bowl" },
    { url: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80", label: "4. Texture Close-Up" }
  ],
  "family-tubs": [
    { url: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=600&q=80", label: "2. Open Scoop View" },
    { url: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80", label: "3. Family Serving Bowl" },
    { url: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80", label: "4. Creamy Texture" }
  ],
  cones: [
    { url: "https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&w=600&q=80", label: "2. Crisp Cone View" },
    { url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80", label: "3. Scoop & Toppings" },
    { url: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80", label: "4. Angle View" }
  ],
  bars: [
    { url: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=600&q=80", label: "2. Belgian Chocolate Coat" },
    { url: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=80", label: "3. Unwrapped Bar View" },
    { url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80", label: "4. Creamy Core" }
  ],
  kulfi: [
    { url: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&w=600&q=80", label: "2. Open Pack" },
    { url: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=80", label: "3. Creamy Stick View" },
    { url: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=600&q=80", label: "4. Garnish Close-Up" }
  ],
  cups: [
    { url: "https://images.unsplash.com/photo-1549395156-e0c1fe6fc7a5?auto=format&fit=crop&w=600&q=80", label: "2. Scoop Cup View" },
    { url: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80", label: "3. Sundae Ripple" },
    { url: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80", label: "4. Party Pack Serve" }
  ],
  mocktails: [
    { url: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80", label: "2. Chilled Glass" },
    { url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80", label: "3. Party Counter" },
    { url: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80", label: "4. Citrus Garnish" }
  ],
  party: [
    { url: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80", label: "2. Assorted Tubs" },
    { url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80", label: "3. Party Serving Bowl" },
    { url: "https://images.unsplash.com/photo-1549395156-e0c1fe6fc7a5?auto=format&fit=crop&w=600&q=80", label: "4. Toppings & Cones" }
  ]
};

const FIRST_SLIDE_LABEL_BY_CATEGORY = {
  tubs: "1. Outer Tub",
  "family-tubs": "1. Family Tub",
  cones: "1. Cone View",
  bars: "1. Ice Cream Bar",
  kulfi: "1. Bar / Stick",
  cups: "1. Cup Pack",
  mocktails: "1. Chilled Serve",
  party: "1. Combo Pack"
};

const CATEGORY_ROW_META = [
  { key: "tubs", emoji: "📦", title: "4L Parlour Packs / Bulk Tubs" },
  { key: "family-tubs", emoji: "🍨", title: "1L & Family Tub Packs" },
  { key: "cones", emoji: "🍦", title: "Crispy Cones" },
  { key: "bars", emoji: "🍫", title: "Ice Cream Bars" },
  { key: "kulfi", emoji: "🍢", title: "Sticks, Bars & Kulfi" },
  { key: "cups", emoji: "🥤", title: "Cups" },
  { key: "mocktails", emoji: "🍹", title: "Mocktails (Event & Party Supply)" },
  { key: "party", emoji: "🎉", title: "Gourmet & Party Packs" }
];

/**
 * Return 4 gallery slides for a product (always starting with its primary image)
 */
function getProductSlides(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images;
  }
  const firstLabel = FIRST_SLIDE_LABEL_BY_CATEGORY[product.category] || "1. Pack View";
  const extras = (GALLERY_EXTRAS_BY_CATEGORY[product.category] || GALLERY_EXTRAS_BY_CATEGORY.tubs)
    .filter((slide) => slide.url !== product.image);

  const fallbackPool = [
    { url: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=600&q=80", label: "2. Scoop Bowl" },
    { url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80", label: "3. Garnish View" },
    { url: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=600&q=80", label: "4. Close-Up" }
  ];

  const mergedExtras = [...extras];
  for (const fb of fallbackPool) {
    if (mergedExtras.length >= 3) break;
    if (fb.url !== product.image && !mergedExtras.some((s) => s.url === fb.url)) {
      mergedExtras.push(fb);
    }
  }

  return [
    { url: product.image, label: firstLabel },
    ...mergedExtras.slice(0, 3).map((slide, idx) => ({
      url: slide.url,
      label: `${idx + 2}. ${slide.label.replace(/^\d+\.\s*/, "")}`
    }))
  ];
}

function renderCatalog() {
  const container = document.getElementById("products-grid-container");
  const noResults = document.getElementById("no-results-state");
  const countDisplay = document.getElementById("catalog-count-display");
  if (!container) return;

  // Filter products
  let filtered = PRODUCTS.filter((item) => {
    // Category check
    if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
      return false;
    }
    // Search query check
    if (state.searchQuery) {
      const q = state.searchQuery;
      const matchName = item.name.toLowerCase().includes(q);
      const matchCat = item.categoryLabel.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchSize = item.size.toLowerCase().includes(q);
      if (!matchName && !matchCat && !matchDesc && !matchSize) {
        return false;
      }
    }
    return true;
  });

  // Sort products
  if (state.sortBy === "price-low") {
    filtered.sort((a, b) => a.wholesalePrice - b.wholesalePrice);
  } else if (state.sortBy === "price-high") {
    filtered.sort((a, b) => b.wholesalePrice - a.wholesalePrice);
  } else if (state.sortBy === "discount") {
    filtered.sort((a, b) => {
      const discA = (a.mrp - a.wholesalePrice) / a.mrp;
      const discB = (b.mrp - b.wholesalePrice) / b.mrp;
      return discB - discA;
    });
  }

  // Update counts
  if (countDisplay) {
    countDisplay.textContent = filtered.length;
  }

  if (filtered.length === 0) {
    container.innerHTML = "";
    if (noResults) noResults.style.display = "block";
    return;
  }

  if (noResults) noResults.style.display = "none";

  // Render either horizontal side-scrolling category rows or full grid
  if (state.layoutMode === "rows") {
    container.classList.add("is-grouped-rows");
    container.classList.remove("is-side-scroll");

    const rowsHtml = CATEGORY_ROW_META
      .map((meta) => {
        const items = filtered.filter((p) => p.category === meta.key);
        if (items.length === 0) return "";
        const cardsHtml = items.map((item) => buildProductCardHtml(item)).join("");
        return `
          <div class="category-row-section" data-row-category="${meta.key}">
            <div class="category-row-header">
              <div class="category-row-title-group">
                <span class="category-row-emoji">${meta.emoji}</span>
                <h3 class="category-row-title">${meta.title}</h3>
                <span class="category-row-badge">${items.length} item${items.length > 1 ? "s" : ""}</span>
              </div>
              <div class="row-scroll-controls">
                <button type="button" class="row-scroll-btn row-scroll-prev" aria-label="Scroll ${meta.title} left" data-target-row="${meta.key}">‹</button>
                <button type="button" class="row-scroll-btn row-scroll-next" aria-label="Scroll ${meta.title} right" data-target-row="${meta.key}">›</button>
              </div>
            </div>
            <div class="category-row-track" id="row-track-${meta.key}">
              ${cardsHtml}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");

    container.innerHTML = rowsHtml;

    // Attach horizontal row scroll arrow handlers
    container.querySelectorAll(".row-scroll-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-target-row");
        const track = document.getElementById(`row-track-${key}`);
        if (!track) return;
        const dir = btn.classList.contains("row-scroll-next") ? 1 : -1;
        track.scrollBy({ left: dir * 560, behavior: "smooth" });
      });
    });
  } else {
    container.classList.remove("is-grouped-rows", "is-side-scroll");
    container.innerHTML = filtered.map((item) => buildProductCardHtml(item)).join("");
  }

  // Attach interactive button listeners
  attachProductCardEvents(container);
}

/**
 * Retry Google Drive images across Drive mirror endpoints (avoiding 429 burst/referer blocks) before fallback
 */
function handleCardImageError(imgEl, fallbackImg) {
  if (!imgEl) return;
  const orig = imgEl.getAttribute("data-original-src") || imgEl.src || "";
  const match = orig.match(/(?:[?&]id=|\/file\/d\/)([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    const fileId = match[1];
    const step = Number(imgEl.dataset.driveRetry || "0");
    const candidates = [
      `https://lh3.googleusercontent.com/d/${fileId}=w1000`,
      `https://drive.google.com/uc?export=view&id=${fileId}`,
      `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`
    ];
    if (step < candidates.length) {
      imgEl.dataset.driveRetry = String(step + 1);
      const nextUrl = candidates[step];
      setTimeout(() => {
        imgEl.referrerPolicy = "no-referrer";
        imgEl.src = nextUrl;
      }, step === 2 ? 700 : 120);
      return;
    }
  }
  imgEl.onerror = null;
  imgEl.src = fallbackImg;
}

/**
 * Build HTML string for a single product card
 */
function buildProductCardHtml(product) {
  const qty = state.cart[product.id] || 0;
  const slides = getProductSlides(product);
  const fallbackImg = "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80";

  // Quantity control UI
  const actionButtonHtml = qty > 0
    ? `
      <div class="qty-counter-control" data-id="${product.id}">
        <button class="qty-btn btn-minus" aria-label="Decrease quantity" data-id="${product.id}">−</button>
        <span class="qty-count-val">${qty}</span>
        <button class="qty-btn btn-plus" aria-label="Increase quantity" data-id="${product.id}">+</button>
      </div>
    `
    : `
      <button class="btn-add-initial" data-id="${product.id}">
        ADD +
      </button>
    `;

  const compactContainCategories = new Set(["bars", "cones", "kulfi", "cups", "mocktails"]);
  const isCompactContain = compactContainCategories.has(product.category);
  const cardClasses = isCompactContain ? "product-card is-compact-contain-card" : "product-card";
  const imageBoxClasses = isCompactContain ? "product-image-box is-compact-contain" : "product-image-box";
  const imgClasses = isCompactContain
    ? "product-img w-full h-full object-contain p-1 bg-white"
    : (product.noCrop ? "product-img object-contain p-2 bg-white" : "product-img");
  const imgStyle = isCompactContain
    ? ' style="object-fit: contain;"'
    : (product.noCrop ? ' style="object-fit: contain; padding: 8px; background-color: #ffffff;"' : "");

  const slidesHtml = slides
    .map(
      (slide, idx) => {
        const isDriveUrl = typeof slide.url === "string" && slide.url.includes("drive.google.com");
        const refAttr = isDriveUrl ? ' referrerpolicy="no-referrer"' : "";
        return `
      <div class="carousel-slide" data-label="${slide.label}">
        <img src="${slide.url}" data-original-src="${slide.url}" alt="${product.name} - ${slide.label}" class="${imgClasses}"${imgStyle}${refAttr} loading="${idx === 0 || isDriveUrl ? "eager" : "lazy"}" onerror="handleCardImageError(this, '${fallbackImg}')">
      </div>
    `;
      }
    )
    .join("");

  return `
    <article class="${cardClasses}" id="card-${product.id}">
      <div class="card-3d-gloss" aria-hidden="true"></div>
      <div class="product-card-topbar">
        <span class="card-top-tag">🍦 ${product.specialTag}</span>
        <span class="card-top-discount">${product.discountBadge}</span>
      </div>

      <div class="${imageBoxClasses}" data-product-id="${product.id}" data-slide-index="0">
        <button type="button" class="carousel-zoom-btn" aria-label="Zoom product images" data-id="${product.id}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
        </button>

        <button type="button" class="carousel-flip-btn" aria-label="Flip between 4L pack and scoop view" title="3D Flip Pack / Scoop">
          🔄 Pack / Scoop
        </button>

        <span class="carousel-counter">1/${slides.length}</span>

        <button type="button" class="carousel-nav-btn carousel-prev" aria-label="Previous image">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>

        <div class="carousel-track" role="region" aria-label="${product.name} images">
          ${slidesHtml}
        </div>

        <button type="button" class="carousel-nav-btn carousel-next" aria-label="Next image">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>

        <div class="carousel-caption-pill">${slides[0].label}</div>
      </div>

      <div class="product-details">
        <div class="product-meta-row">
          <span class="product-category-label">${product.categoryLabel}</span>
          <span class="delivery-chip">${product.deliveryTag}</span>
        </div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-size-unit">
          <span class="size-pill">📏 ${product.size}</span>
        </div>

        <div class="product-bottom-row">
          <div class="product-pricing">
            <span class="wholesale-label">Wholesale Rate</span>
            <div class="price-values">
              <span class="price-wholesale">₹${product.wholesalePrice}</span>
              <span class="price-mrp">₹${product.mrp}</span>
            </div>
          </div>

          <div class="add-action-box" id="action-box-${product.id}">
            ${actionButtonHtml}
          </div>
        </div>
      </div>
    </article>
  `;
}

/**
 * Attach add / increment / decrement & per-card image carousel handlers
 */
function attachProductCardEvents(container) {
  // Initial ADD buttons
  container.querySelectorAll(".btn-add-initial").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      updateCartItem(id, 1);
    });
  });

  // Plus buttons
  container.querySelectorAll(".btn-plus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      updateCartItem(id, (state.cart[id] || 0) + 1);
    });
  });

  // Minus buttons
  container.querySelectorAll(".btn-minus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      updateCartItem(id, Math.max(0, (state.cart[id] || 0) - 1));
    });
  });

  // Per-card horizontal image carousel & 3D perspective tilt
  container.querySelectorAll(".product-image-box").forEach((box) => {
    initCardCarousel(box);
  });
  container.querySelectorAll(".product-card").forEach((card) => {
    attachCard3DTilt(card);
  });
}

/**
 * Initialize smooth horizontal scroll, arrow navigation, drag-to-scroll & zoom for a card
 */
function initCardCarousel(box) {
  const track = box.querySelector(".carousel-track");
  const prevBtn = box.querySelector(".carousel-prev");
  const nextBtn = box.querySelector(".carousel-next");
  const zoomBtn = box.querySelector(".carousel-zoom-btn");
  const counterEl = box.querySelector(".carousel-counter");
  const captionEl = box.querySelector(".carousel-caption-pill");
  const slides = box.querySelectorAll(".carousel-slide");
  const productId = box.getAttribute("data-product-id");

  if (!track || slides.length === 0) return;

  const total = slides.length;
  let rafId = null;

  const syncSlideIndicators = () => {
    const width = track.clientWidth || 1;
    const idx = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / width)));
    box.setAttribute("data-slide-index", String(idx));
    if (counterEl) counterEl.textContent = `${idx + 1}/${total}`;
    if (captionEl) captionEl.textContent = slides[idx].getAttribute("data-label") || "";
  };

  const scrollToSlide = (targetIdx) => {
    const wrappedIdx = ((targetIdx % total) + total) % total;
    const width = track.clientWidth || 1;
    track.scrollTo({ left: wrappedIdx * width, behavior: "smooth" });
    box.setAttribute("data-slide-index", String(wrappedIdx));
    if (counterEl) counterEl.textContent = `${wrappedIdx + 1}/${total}`;
    if (captionEl) captionEl.textContent = slides[wrappedIdx].getAttribute("data-label") || "";
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const currentIdx = Number(box.getAttribute("data-slide-index") || 0);
      scrollToSlide(currentIdx - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const currentIdx = Number(box.getAttribute("data-slide-index") || 0);
      scrollToSlide(currentIdx + 1);
    });
  }

  track.addEventListener("scroll", () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(syncSlideIndicators);
  }, { passive: true });

  // Desktop mouse drag-to-scroll support alongside native touch swipe
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    isDown = true;
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
    const width = track.clientWidth || 1;
    const nearest = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / width)));
    scrollToSlide(nearest);
  };

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const dx = e.pageX - startX;
    track.scrollLeft = startScrollLeft - dx;
  });

  track.addEventListener("mouseup", endDrag);
  track.addEventListener("mouseleave", endDrag);

  if (zoomBtn) {
    zoomBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const currentIdx = Number(box.getAttribute("data-slide-index") || 0);
      openImageLightbox(productId, currentIdx);
    });
  }

  // 3D Flip button: toggles between 4L Parlour Pack Box slide & Open Scoop Bowl slide
  const flipBtn = box.querySelector(".carousel-flip-btn");
  if (flipBtn) {
    const labels = Array.from(slides).map((s) => (s.getAttribute("data-label") || "").toLowerCase());
    const boxIdx = labels.findIndex((l) => l.includes("pack") || l.includes("box") || l.includes("tub"));
    const scoopIdx = labels.findIndex((l) => l.includes("bowl") || l.includes("scoop") || l.includes("open"));

    flipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const currentIdx = Number(box.getAttribute("data-slide-index") || 0);
      let targetIdx = (currentIdx + 1) % total;
      if (boxIdx !== -1 && scoopIdx !== -1 && boxIdx !== scoopIdx) {
        targetIdx = currentIdx === boxIdx ? scoopIdx : boxIdx;
      } else if (boxIdx !== -1 && currentIdx !== boxIdx) {
        targetIdx = boxIdx;
      } else if (scoopIdx !== -1 && currentIdx !== scoopIdx) {
        targetIdx = scoopIdx;
      }

      box.classList.remove("is-flipping");
      void box.offsetWidth; // trigger reflow for replayable 3D flip
      box.classList.add("is-flipping");
      scrollToSlide(targetIdx);
      setTimeout(() => box.classList.remove("is-flipping"), 540);
    });
  }
}

/**
 * Attach 60fps CSS 3D perspective tilt, gloss sheen & tap pop-forward to a product card
 */
function attachCard3DTilt(card) {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const hasFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  let tiltRaf = null;

  if (hasFinePointer) {
    card.addEventListener("mousemove", (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(".carousel-track.is-dragging")) return;

      const rect = card.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
      const rx = (0.5 - py) * 10; // ±5 deg
      const ry = (px - 0.5) * 12; // ±6 deg

      if (tiltRaf) cancelAnimationFrame(tiltRaf);
      tiltRaf = requestAnimationFrame(() => {
        card.classList.add("is-tilting");
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });
    });

    card.addEventListener("mouseleave", () => {
      if (tiltRaf) cancelAnimationFrame(tiltRaf);
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }

  // Touch tap pop-forward feedback (non-blocking for horizontal swiping)
  card.addEventListener("touchstart", () => {
    card.classList.add("is-tapped");
  }, { passive: true });
  card.addEventListener("touchend", () => {
    setTimeout(() => card.classList.remove("is-tapped"), 240);
  }, { passive: true });
}

// Lightbox State & Controls
const lightboxState = {
  slides: [],
  index: 0,
  productName: ""
};

function initImageLightbox() {
  const overlay = document.getElementById("image-lightbox-overlay");
  const closeBtn = document.getElementById("close-lightbox-btn");
  const prevBtn = document.getElementById("lightbox-prev-btn");
  const nextBtn = document.getElementById("lightbox-next-btn");
  if (!overlay) return;

  const closeLightbox = () => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  };

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (!lightboxState.slides.length) return;
      lightboxState.index = (lightboxState.index - 1 + lightboxState.slides.length) % lightboxState.slides.length;
      renderLightboxSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (!lightboxState.slides.length) return;
      lightboxState.index = (lightboxState.index + 1) % lightboxState.slides.length;
      renderLightboxSlide();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
    if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
  });
}

function openImageLightbox(productId, startIndex = 0) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const overlay = document.getElementById("image-lightbox-overlay");
  if (!product || !overlay) return;

  lightboxState.slides = getProductSlides(product);
  lightboxState.index = Math.max(0, Math.min(lightboxState.slides.length - 1, startIndex));
  lightboxState.productName = product.name;

  renderLightboxSlide();
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}

function renderLightboxSlide() {
  const titleEl = document.getElementById("lightbox-title");
  const counterEl = document.getElementById("lightbox-counter");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");

  const slide = lightboxState.slides[lightboxState.index];
  if (!slide) return;

  if (titleEl) titleEl.textContent = lightboxState.productName;
  if (counterEl) counterEl.textContent = `${lightboxState.index + 1} / ${lightboxState.slides.length}`;
  if (imgEl) {
    imgEl.src = slide.url;
    imgEl.alt = `${lightboxState.productName} - ${slide.label}`;
  }
  if (captionEl) captionEl.textContent = slide.label;
}

// ==========================================
// 6. DYNAMIC CART ENGINE
// ==========================================
function updateCartItem(productId, quantity) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  if (quantity <= 0) {
    delete state.cart[productId];
    showToast(`Removed ${product.name} from cart`);
  } else {
    state.cart[productId] = quantity;
    if (quantity === 1) {
      showToast(`Added ${product.name} to cart!`, "toast-success");
    }
  }

  // Persist
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
  } catch (e) {
    console.error(e);
  }

  // Update specific product card button without full rerender for super snappy feel
  refreshCardButton(productId);

  // Update general UI
  updateCartUI();

  // If drawer is open, refresh its content
  if (document.getElementById("cart-drawer-overlay").classList.contains("open")) {
    renderCartDrawerItems();
  }
}

/**
 * Quick DOM patch for single product action button
 */
function refreshCardButton(productId) {
  const actionBox = document.getElementById(`action-box-${productId}`);
  if (!actionBox) return;

  const qty = state.cart[productId] || 0;
  if (qty > 0) {
    actionBox.innerHTML = `
      <div class="qty-counter-control" data-id="${productId}">
        <button class="qty-btn btn-minus" aria-label="Decrease quantity" data-id="${productId}">−</button>
        <span class="qty-count-val">${qty}</span>
        <button class="qty-btn btn-plus" aria-label="Increase quantity" data-id="${productId}">+</button>
      </div>
    `;

    actionBox.querySelector(".btn-plus").addEventListener("click", () => {
      updateCartItem(productId, (state.cart[productId] || 0) + 1);
    });
    actionBox.querySelector(".btn-minus").addEventListener("click", () => {
      updateCartItem(productId, Math.max(0, (state.cart[productId] || 0) - 1));
    });
  } else {
    actionBox.innerHTML = `
      <button class="btn-add-initial" data-id="${productId}">
        ADD +
      </button>
    `;
    actionBox.querySelector(".btn-add-initial").addEventListener("click", () => {
      updateCartItem(productId, 1);
    });
  }
}

/**
 * Compute aggregate values of the cart
 */
function computeCartTotals() {
  let totalItemsCount = 0;
  let totalWholesaleCost = 0;
  let totalMrpCost = 0;

  Object.entries(state.cart).forEach(([id, qty]) => {
    const item = PRODUCTS.find((p) => p.id === id);
    if (item && qty > 0) {
      totalItemsCount += qty;
      totalWholesaleCost += item.wholesalePrice * qty;
      totalMrpCost += item.mrp * qty;
    }
  });

  const totalSavings = Math.max(0, totalMrpCost - totalWholesaleCost);

  return {
    totalItemsCount,
    totalWholesaleCost,
    totalMrpCost,
    totalSavings
  };
}

/**
 * Synchronize all cart badges, floating pills, booking summary, and totals
 */
function updateCartUI() {
  const totals = computeCartTotals();

  // Header Cart Badge & Price
  const headerCartCount = document.getElementById("header-cart-count");
  const headerCartPrice = document.getElementById("header-cart-price");
  if (headerCartCount) headerCartCount.textContent = totals.totalItemsCount;
  if (headerCartPrice) headerCartPrice.textContent = `₹${totals.totalWholesaleCost}`;

  // Bottom Nav Cart Badge
  const bottomNavCartCount = document.getElementById("bottom-nav-cart-count");
  if (bottomNavCartCount) bottomNavCartCount.textContent = totals.totalItemsCount;

  // Floating Cart Pill (Mobile)
  const floatingPill = document.getElementById("floating-cart-pill");
  const pillCount = document.getElementById("pill-cart-count");
  const pillTotal = document.getElementById("pill-cart-total");
  const pillSavings = document.getElementById("pill-cart-savings");

  if (floatingPill) {
    if (totals.totalItemsCount > 0) {
      floatingPill.style.display = "flex";
      if (pillCount) pillCount.textContent = `${totals.totalItemsCount} item${totals.totalItemsCount > 1 ? "s" : ""}`;
      if (pillTotal) pillTotal.textContent = `₹${totals.totalWholesaleCost}`;
      if (pillSavings) pillSavings.textContent = `(Saved ₹${totals.totalSavings})`;
    } else {
      floatingPill.style.display = "none";
    }
  }

  // Bulk Booking Live Summary Section
  const bookingItemsTag = document.getElementById("booking-cart-items-tag");
  const bookingItemsSummary = document.getElementById("booking-summary-items");
  const bookingPrice = document.getElementById("booking-summary-price");

  if (bookingItemsTag) {
    bookingItemsTag.textContent = `${totals.totalItemsCount} Item${totals.totalItemsCount !== 1 ? "s" : ""} in Cart`;
  }

  if (bookingPrice) {
    bookingPrice.textContent = `₹${totals.totalWholesaleCost}`;
  }

  if (bookingItemsSummary) {
    if (totals.totalItemsCount === 0) {
      bookingItemsSummary.textContent = "No items yet (Explore catalog above)";
    } else {
      const summaryList = Object.entries(state.cart)
        .map(([id, qty]) => {
          const item = PRODUCTS.find((p) => p.id === id);
          return item ? `${item.name} (x${qty})` : "";
        })
        .filter(Boolean)
        .join(", ");
      bookingItemsSummary.textContent = summaryList;
    }
  }
}

// ==========================================
// 7. CART DRAWER COMPONENT
// ==========================================
function openCartDrawer() {
  const overlay = document.getElementById("cart-drawer-overlay");
  if (!overlay) return;

  renderCartDrawerItems();
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  const overlay = document.getElementById("cart-drawer-overlay");
  if (!overlay) return;

  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function renderCartDrawerItems() {
  const container = document.getElementById("cart-drawer-items");
  const footer = document.getElementById("cart-drawer-footer");
  if (!container) return;

  const cartEntries = Object.entries(state.cart);

  if (cartEntries.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-message">
        <div class="empty-icon">🍦</div>
        <h4>Your Wholesale Cart is Empty</h4>
        <p>Browse our 4L/5L bulk tubs and event packages to get direct wholesale prices.</p>
      </div>
    `;
    if (footer) footer.style.display = "none";
    return;
  }

  if (footer) footer.style.display = "block";

  // Build items markup
  container.innerHTML = cartEntries.map(([id, qty]) => {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return "";

    return `
      <div class="cart-item-row" id="drawer-item-${item.id}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80'">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-unit">${item.size}</div>
          <div class="cart-item-pricing">
            <span class="cart-item-price">₹${item.wholesalePrice * qty}</span>
            <span class="cart-item-mrp">₹${item.mrp * qty}</span>
          </div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-counter-control">
            <button class="qty-btn drawer-btn-minus" data-id="${item.id}">−</button>
            <span class="qty-count-val">${qty}</span>
            <button class="qty-btn drawer-btn-plus" data-id="${item.id}">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Attach drawer counter events
  container.querySelectorAll(".drawer-btn-plus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      updateCartItem(id, (state.cart[id] || 0) + 1);
    });
  });

  container.querySelectorAll(".drawer-btn-minus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      updateCartItem(id, Math.max(0, (state.cart[id] || 0) - 1));
    });
  });

  // Update Bill in Drawer
  const totals = computeCartTotals();
  const mrpTotalEl = document.getElementById("bill-mrp-total");
  const discountTotalEl = document.getElementById("bill-discount-total");
  const finalTotalEl = document.getElementById("bill-final-total");

  if (mrpTotalEl) mrpTotalEl.textContent = `₹${totals.totalMrpCost}`;
  if (discountTotalEl) discountTotalEl.textContent = `- ₹${totals.totalSavings}`;
  if (finalTotalEl) finalTotalEl.textContent = `₹${totals.totalWholesaleCost}`;
}

// ==========================================
// 8. WHATSAPP ORDER GENERATION ENGINE
// ==========================================

/**
 * Handle Order Submission (WhatsApp or Email Quote) from the Event & Bulk Booking Section
 */
function handleBookingFormSubmit(channel = "whatsapp") {
  const addressInput = document.getElementById("booking-address");
  const pincodeInput = document.getElementById("booking-pincode");
  const phoneInput = document.getElementById("booking-phone");
  const dateInput = document.getElementById("booking-date");
  const nameInput = document.getElementById("booking-name");
  const eventTypeSelect = document.getElementById("booking-event-type");
  const instructionsInput = document.getElementById("booking-instructions");

  const address = addressInput ? addressInput.value.trim() : "";
  const pincode = pincodeInput ? pincodeInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const date = dateInput ? dateInput.value : "";
  const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Valued Customer";
  const eventType = eventTypeSelect ? eventTypeSelect.value : "Wholesale Supply";
  const instructions = instructionsInput ? instructionsInput.value.trim() : "";

  // Validation
  if (!address) {
    showToast("Please provide delivery venue / store address.", "toast-error");
    addressInput.focus();
    return;
  }

  if (!pincode || pincode.length !== 6) {
    showToast("Please enter a valid 6-digit delivery pincode.", "toast-error");
    pincodeInput.focus();
    return;
  }

  if (!phone || phone.length < 10) {
    showToast("Please enter a valid 10-digit mobile number.", "toast-error");
    phoneInput.focus();
    return;
  }

  const totals = computeCartTotals();

  let itemsListText = "";
  if (totals.totalItemsCount === 0) {
    itemsListText = "• General Wholesale Inquiry / Custom Flavor Menu Consultation";
  } else {
    itemsListText = Object.entries(state.cart)
      .map(([id, qty]) => {
        const item = PRODUCTS.find((p) => p.id === id);
        return item ? `• ${item.name} (x${qty} units) - ₹${item.wholesalePrice * qty}` : "";
      })
      .filter(Boolean)
      .join("\n");
  }

  const messageLines = [
    `🍧 SP ICE CREAMS - WHOLESALE & BULK ORDER 🍧`,
    `----------------------------------------`,
    `📍 Fulfillment Hub: ${state.currentStore}`,
    `📅 Delivery Date: ${date || "Immediate / Tomorrow"}`,
    `⏰ Preferred Slot: ${state.selectedTimeSlot}`,
    `🎉 Occasion/Supply: ${eventType}`,
    ``,
    `🏢 Venue / Address: ${address}`,
    `📮 Pincode: ${pincode}`,
    `👤 Client Name: ${name}`,
    `📱 Client Phone: ${phone}`,
    ``,
    `🛒 ORDERED ITEMS:`,
    itemsListText,
    `----------------------------------------`,
    `💰 Wholesale Total: ₹${totals.totalWholesaleCost}`,
    `🎉 Wholesale Savings: ₹${totals.totalSavings}`,
    `🚚 Cold-Chain Logistics: FREE (-18°C Insulated Van)`,
    instructions ? `📝 Special Instructions: ${instructions}\n` : ``,
    `----------------------------------------`,
    `Please confirm delivery slot availability and send order confirmation. Thank you!`
  ];

  const fullMessage = messageLines.join("\n");

  if (channel === "email") {
    const subject = `SP Ice Creams Bulk Order - ${name} (${date || "ASAP"})`;
    const mailUrl = `mailto:${state.emailTarget}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage)}`;
    window.location.href = mailUrl;
    showToast(`Opening email draft to ${state.emailTarget}!`, "toast-success");
    return;
  }

  const waUrl = `https://wa.me/${state.cleanPhone}?text=${encodeURIComponent(fullMessage)}`;
  window.open(waUrl, "_blank");
  showToast("Opening WhatsApp with your formatted order summary! 🚀", "toast-success");
}

/**
 * Handle Direct WhatsApp Checkout from Cart Drawer
 */
function handleCartDirectWhatsAppCheckout() {
  const totals = computeCartTotals();
  if (totals.totalItemsCount === 0) {
    showToast("Please add items to your cart first!", "toast-error");
    return;
  }

  const itemsListText = Object.entries(state.cart)
    .map(([id, qty]) => {
      const item = PRODUCTS.find((p) => p.id === id);
      return item ? `• *${item.name}* (${item.size}) x ${qty} = ₹${item.wholesalePrice * qty}` : "";
    })
    .filter(Boolean)
    .join("\n");

  const messageLines = [
    `🍧 *SP ICE CREAMS - QUICK WHOLESALE ORDER* 🍧`,
    `----------------------------------------`,
    `📍 *Pickup/Dispatch Hub:* ${state.currentStore}`,
    ``,
    `🛒 *ITEMS LIST:*`,
    itemsListText,
    `----------------------------------------`,
    `💰 *Total Wholesale Price:* ₹${totals.totalWholesaleCost}`,
    `🎉 *Total Wholesale Savings:* ₹${totals.totalSavings}`,
    `❄️ *Cold-Chain Delivery:* FREE (Insulated Logistics)`,
    `----------------------------------------`,
    `Hi SP Ice Creams, please confirm this order and share delivery schedule.`
  ];

  const fullMessage = messageLines.join("\n");
  const waUrl = `https://wa.me/${state.cleanPhone}?text=${encodeURIComponent(fullMessage)}`;

  window.open(waUrl, "_blank");
  showToast("Redirecting to WhatsApp (+91 81431 58474) 🚀", "toast-success");
}

// ==========================================
// 9. SHARE STORE & SOCIAL INTEGRATION
// ==========================================
function handleShareStore() {
  const shareTitle = "SP Ice Creams - Quality Wholesale & Bulk Ice Cream Supplier";
  const shareText = "Order premium 4L/5L wholesale ice cream tubs, cones and kulfi at direct factory rates in Bhimadole. 24h cold-chain delivery!";
  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator
      .share({
        title: shareTitle,
        text: shareText,
        url: shareUrl
      })
      .then(() => {
        showToast("Thanks for sharing SP Ice Creams!", "toast-success");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          fallbackWhatsAppShare(shareText, shareUrl);
        }
      });
  } else {
    fallbackWhatsAppShare(shareText, shareUrl);
  }
}

function fallbackWhatsAppShare(text, url) {
  const shareMessage = `🍦 *${text}*\n\nExplore catalog and wholesale rates here: ${url}\nDirect Helpline: +91 81431 58474`;
  const shareWaUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  window.open(shareWaUrl, "_blank");
  showToast("Sharing via WhatsApp!", "toast-success");
}

// ==========================================
// 10. NOTIFICATION TOAST SYSTEM
// ==========================================
function showToast(message, type = "") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove after 3s
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 3000);
}

// ==========================================
// 11. 3D HERO ENGINE (THREE.JS) & PARALLAX
// ==========================================

/**
 * Create a procedural waffle-grid CanvasTexture for the 3D cone
 */
function createWaffleTexture() {
  const size = 256;
  const cvs = document.createElement("canvas");
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext("2d");

  ctx.fillStyle = "#e09f5a";
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "#b87333";
  ctx.lineWidth = 4;
  const step = 28;
  for (let i = -size; i < size * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i, size);
    ctx.lineTo(i + size, 0);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(cvs);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Build interactive 3D Gourmet Ice Cream Cone group
 */
function build3DIceCreamCone() {
  const group = new THREE.Group();

  // Waffle Cone
  const coneGeo = new THREE.ConeGeometry(0.86, 2.25, 32, 1, false);
  const waffleTex = createWaffleTexture();
  const coneMat = new THREE.MeshStandardMaterial({
    map: waffleTex,
    roughness: 0.72,
    metalness: 0.05
  });
  const coneMesh = new THREE.Mesh(coneGeo, coneMat);
  coneMesh.rotation.x = Math.PI;
  coneMesh.position.y = -0.82;
  group.add(coneMesh);

  // Crispy Rim Collar
  const collarGeo = new THREE.TorusGeometry(0.84, 0.08, 14, 36);
  const collarMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.28;
  group.add(collar);

  const makeScoop = (radius, colorHex, yPos, xPos = 0, zPos = 0) => {
    const scoopGroup = new THREE.Group();
    const scoopMat = new THREE.MeshPhysicalMaterial({
      color: colorHex,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28
    });
    const main = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), scoopMat);
    scoopGroup.add(main);

    // Scalloped base puffs for realistic ice cream silhouette
    const puffCount = 9;
    const puffGeo = new THREE.SphereGeometry(radius * 0.28, 14, 12);
    for (let i = 0; i < puffCount; i++) {
      const angle = (i / puffCount) * Math.PI * 2;
      const puff = new THREE.Mesh(puffGeo, scoopMat);
      puff.position.set(
        Math.cos(angle) * radius * 0.78,
        -radius * 0.42,
        Math.sin(angle) * radius * 0.78
      );
      scoopGroup.add(puff);
    }

    scoopGroup.position.set(xPos, yPos, zPos);
    return scoopGroup;
  };

  // Triple Pastel Scoops (Butterscotch Cream, Strawberry Pink, Belgian Choco)
  group.add(makeScoop(0.84, 0xfde68a, 0.58, 0, 0));
  group.add(makeScoop(0.68, 0xfb7185, 1.24, -0.18, 0.14));
  group.add(makeScoop(0.62, 0x78350f, 1.32, 0.26, -0.12));

  // Glossy Cherry on Top
  const cherryMat = new THREE.MeshPhysicalMaterial({
    color: 0xe11d48,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });
  const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18), cherryMat);
  cherry.position.set(-0.08, 1.92, 0.1);
  group.add(cherry);

  // Colorful 3D Sprinkles around top scoops
  const sprinkleColors = [0xf43f5e, 0xfbbf24, 0x34d399, 0x38bdf8, 0xffffff];
  const sprinkleGeo = new THREE.CapsuleGeometry(0.032, 0.12, 4, 8);
  for (let i = 0; i < 20; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: sprinkleColors[i % sprinkleColors.length],
      roughness: 0.3
    });
    const sp = new THREE.Mesh(sprinkleGeo, mat);
    const theta = (i / 20) * Math.PI * 2;
    const yOff = 0.7 + (i % 5) * 0.22;
    const rad = yOff > 1.1 ? 0.68 : 0.85;
    sp.position.set(Math.cos(theta) * rad, yOff, Math.sin(theta) * rad);
    sp.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    group.add(sp);
  }

  group.position.y = -0.15;
  return group;
}

/**
 * Build interactive 3D 4L Parlour Pack Tub with SP Logo texture & Glass Scoop Bowl
 */
function build3DParlourTub() {
  const group = new THREE.Group();

  // Load SP Brand Logo PNG texture for the 4L Parlour Box faces
  const loader = new THREE.TextureLoader();
  const logoTexture = loader.load("images/sp-brand-logo.png?v=2");
  if ("colorSpace" in logoTexture && THREE.SRGBColorSpace) {
    logoTexture.colorSpace = THREE.SRGBColorSpace;
  }

  const logoFaceMat = new THREE.MeshPhysicalMaterial({
    map: logoTexture,
    roughness: 0.35,
    clearcoat: 0.25,
    clearcoatRoughness: 0.3
  });
  const topBottomMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.35,
    clearcoat: 0.2
  });

  // Order for BoxGeometry: +X, -X, +Y (top), -Y (bottom), +Z (front), -Z (back)
  const boxGeo = new THREE.BoxGeometry(1.9, 1.62, 1.62);
  const boxMesh = new THREE.Mesh(boxGeo, [
    logoFaceMat,
    logoFaceMat,
    topBottomMat,
    topBottomMat,
    logoFaceMat,
    logoFaceMat
  ]);
  boxMesh.position.y = -0.6;
  group.add(boxMesh);

  // Subtle Rose-Red Rim Trim around bottom edge
  const bandMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.28 });
  const band = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.08, 1.64), bandMat);
  band.position.y = -1.38;
  group.add(band);

  // Frosted Glass Scoop Bowl on Top
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.52,
    roughness: 0.12,
    clearcoat: 1.0
  });
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.36, 0.48, 28, 1, false),
    glassMat
  );
  bowl.position.y = 0.44;
  group.add(bowl);

  const bowlBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.44, 0.08, 24),
    glassMat
  );
  bowlBase.position.y = 0.22;
  group.add(bowlBase);

  // Twin Scoops inside the Bowl
  const scoop1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 28, 22),
    new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, roughness: 0.3, clearcoat: 0.35 })
  );
  scoop1.position.set(-0.22, 0.76, 0.06);
  group.add(scoop1);

  const scoop2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 28, 22),
    new THREE.MeshPhysicalMaterial({ color: 0x78350f, roughness: 0.3, clearcoat: 0.35 })
  );
  scoop2.position.set(0.24, 0.72, -0.06);
  group.add(scoop2);

  // White Tasting Spoon
  const spoonMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const spoon = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.9, 6, 10), spoonMat);
  spoon.position.set(-0.46, 1.02, 0);
  spoon.rotation.z = 0.38;
  group.add(spoon);

  group.position.y = 0.1;
  return group;
}

/**
 * Initialize Three.js WebGL 3D Hero Scene with mouse/touch drag & floating pastel orbs
 */
function initThreeHeroScene() {
  const stage = document.getElementById("hero-3d-stage");
  const canvas = document.getElementById("hero-3d-canvas");
  const fallback = document.getElementById("hero-3d-fallback");
  const modeBtn = document.getElementById("hero-3d-mode-btn");
  if (!stage || !canvas) return;

  if (typeof THREE === "undefined") {
    canvas.style.display = "none";
    if (fallback) fallback.style.display = "block";
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch (err) {
    canvas.style.display = "none";
    if (fallback) fallback.style.display = "block";
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.set(0, 0.3, 6.2);

  // Studio Three-Point Pastel Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.95);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xfda4af, 0.85);
  rimLight.position.set(-5, 2, -4);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xfef08a, 0.7, 15);
  fillLight.position.set(2, -2, 4);
  scene.add(fillLight);

  // Build Hero 3D Models (4L SP Logo Tub default + Cone toggle)
  const coneModel = build3DIceCreamCone();
  const tubModel = build3DParlourTub();
  coneModel.visible = false;
  tubModel.visible = true;

  const pivotGroup = new THREE.Group();
  pivotGroup.add(coneModel);
  pivotGroup.add(tubModel);
  scene.add(pivotGroup);

  // Floating Background Frosted Spheres & Pastel Sprinkles
  const floaters = [];
  const glassSphereMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.42,
    roughness: 0.12,
    clearcoat: 1.0
  });
  const orbConfigs = [
    { r: 0.34, pos: [-2.1, 1.3, -1.4], mat: glassSphereMat, speed: 1.1 },
    { r: 0.26, pos: [2.0, -1.0, -1.2], mat: glassSphereMat, speed: 1.4 },
    { r: 0.22, pos: [1.9, 1.4, -1.8], mat: new THREE.MeshStandardMaterial({ color: 0xfda4af, roughness: 0.3 }), speed: 0.9 },
    { r: 0.2, pos: [-1.85, -1.15, -1.3], mat: new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.35 }), speed: 1.25 }
  ];

  orbConfigs.forEach((cfg, idx) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(cfg.r, 20, 16), cfg.mat);
    mesh.position.set(...cfg.pos);
    mesh.userData = { baseY: cfg.pos[1], speed: cfg.speed, phase: idx * 1.6 };
    scene.add(mesh);
    floaters.push(mesh);
  });

  // Resize Handler
  const updateSize = () => {
    const w = stage.clientWidth || 320;
    const h = stage.clientHeight || 320;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  updateSize();

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(updateSize).observe(stage);
  } else {
    window.addEventListener("resize", updateSize);
  }

  // Toggle between 3D 4L Parlour Tub & 3D Cone
  let activeMode = "tub";
  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      activeMode = activeMode === "cone" ? "tub" : "cone";
      coneModel.visible = activeMode === "cone";
      tubModel.visible = activeMode === "tub";
      targetRotY += Math.PI * 2;
      showToast(activeMode === "tub" ? "3D View: 4L Parlour Pack Tub" : "3D View: Triple Scoop Cone");
    });
  }

  // Mouse Hover Tilt + Pointer/Touch Drag Spin
  let targetRotX = 0.08;
  let targetRotY = -0.25;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetRotY += dx * 0.012;
      targetRotX = Math.max(-0.55, Math.min(0.55, targetRotX + dy * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    } else {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / (rect.width || 1)) - 0.5;
      const ny = ((e.clientY - rect.top) / (rect.height || 1)) - 0.5;
      targetRotX = 0.08 + ny * 0.35;
    }
  });

  const stopDrag = () => {
    isDragging = false;
  };
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  // 60fps Render Loop (paused automatically when scrolled offscreen)
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isVisible = true;
  let animId = null;
  let clockStart = performance.now();

  const renderFrame = (now) => {
    if (!isVisible) return;
    const elapsed = (now - clockStart) * 0.001;

    if (!isDragging && !prefersReduced) {
      targetRotY += 0.0045;
    }

    pivotGroup.rotation.y += (targetRotY - pivotGroup.rotation.y) * 0.08;
    pivotGroup.rotation.x += (targetRotX - pivotGroup.rotation.x) * 0.08;
    pivotGroup.position.y = prefersReduced ? 0 : Math.sin(elapsed * 1.5) * 0.12;

    floaters.forEach((f) => {
      if (!prefersReduced) {
        f.position.y = f.userData.baseY + Math.sin(elapsed * f.userData.speed + f.userData.phase) * 0.16;
        f.rotation.y += 0.006;
      }
    });

    renderer.render(scene, camera);
    animId = requestAnimationFrame(renderFrame);
  };

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (!animId) animId = requestAnimationFrame(renderFrame);
        } else if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      });
    }, { threshold: 0.05 });
    observer.observe(stage);
  }

  animId = requestAnimationFrame(renderFrame);
}

/**
 * Smooth 60fps scroll-driven parallax depth on floating glass orbs & sprinkles
 */
function initParallaxDepth() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const nodes = document.querySelectorAll(".parallax-orb, .parallax-sprinkle");
  if (!nodes.length) return;

  let scrollRaf = null;
  const updateParallax = () => {
    const sy = window.scrollY || window.pageYOffset || 0;
    nodes.forEach((el) => {
      const depth = parseFloat(el.getAttribute("data-depth") || "0.1");
      const offsetY = Math.max(-140, Math.min(140, sy * depth));
      el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
    });
    scrollRaf = null;
  };

  window.addEventListener("scroll", () => {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(updateParallax);
    }
  }, { passive: true });
}
