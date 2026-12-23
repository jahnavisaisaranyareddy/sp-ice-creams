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
  layoutMode: "rows", // "rows" | "grid"
  customerLiveLocation: null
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

  // Initialize PWA / Full-Screen Mobile App Experience
  initPwaApp();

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
      const catalogEl = document.getElementById("products-catalog");
      if (catalogEl) {
        const rect = catalogEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.55) {
          catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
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

  // Capture Customer Live GPS Location
  initLiveLocationCapture();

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
                <div class="row-scroll-arrows">
                  <button type="button" class="row-scroll-btn row-scroll-prev" aria-label="Scroll ${meta.title} left" data-target-row="${meta.key}">‹</button>
                  <button type="button" class="row-scroll-btn row-scroll-next" aria-label="Scroll ${meta.title} right" data-target-row="${meta.key}">›</button>
                </div>
                <button type="button" class="row-view-all-btn" data-category-row="${meta.key}">View All</button>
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

    // Attach "View All" handler for each row -> switches to full Grid view filtered to that category
    container.querySelectorAll(".row-view-all-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const catKey = btn.getAttribute("data-category-row");
        if (!catKey) return;
        state.activeCategory = catKey;
        state.layoutMode = "grid";

        document.querySelectorAll(".cat-pill-btn").forEach((pill) => {
          pill.classList.toggle("active", pill.getAttribute("data-category") === catKey);
        });

        const viewGridBtn = document.getElementById("view-mode-grid");
        const viewScrollBtn = document.getElementById("view-mode-scroll");
        if (viewGridBtn && viewScrollBtn) {
          viewGridBtn.classList.add("active");
          viewScrollBtn.classList.remove("active");
        }

        renderCatalog();
        const catalogEl = document.getElementById("products-catalog");
        if (catalogEl) {
          catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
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
      bookingItemsSummary.textContent = "No items yet";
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
  const liveLocationInput = document.getElementById("booking-live-location");
  const cityInput = document.getElementById("booking-city");
  const phoneInput = document.getElementById("booking-phone");
  const dateInput = document.getElementById("booking-date");
  const nameInput = document.getElementById("booking-name");
  const eventTypeSelect = document.getElementById("booking-event-type");
  const instructionsInput = document.getElementById("booking-instructions");

  const address = addressInput ? addressInput.value.trim() : "";
  const liveLocation = (liveLocationInput && liveLocationInput.value.trim()) ||
    (state.customerLiveLocation && state.customerLiveLocation.url) || "";
  const city = cityInput ? cityInput.value.trim() : "";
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

  if (!city) {
    showToast("Please enter your delivery city or village.", "toast-error");
    cityInput.focus();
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
    `🏘️ City / Village: ${city}`,
    liveLocation ? `📌 Customer Live Location: ${liveLocation}` : `📌 Customer Live Location: Not shared`,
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

  const liveLocationInput = document.getElementById("booking-live-location");
  const liveLocation = (liveLocationInput && liveLocationInput.value.trim()) ||
    (state.customerLiveLocation && state.customerLiveLocation.url) || "";

  const messageLines = [
    `🍧 *SP ICE CREAMS - QUICK WHOLESALE ORDER* 🍧`,
    `----------------------------------------`,
    `📍 *Pickup/Dispatch Hub:* ${state.currentStore}`,
    ...(liveLocation ? [`📌 *Customer Live Location:* ${liveLocation}`] : []),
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

  // Draw immediate SP Brand Logo canvas texture + load embedded exact PNG from images/sp-brand-logo.png
  // (Works identically on both http://localhost and file:// without WebGL CORS black-texture issues)
  const logoCanvas = document.createElement("canvas");
  logoCanvas.width = 512;
  logoCanvas.height = 512;
  const lctx = logoCanvas.getContext("2d");
  if (lctx) {
    lctx.fillStyle = "#fbf9fb";
    lctx.fillRect(0, 0, 512, 512);
    lctx.fillStyle = "#e11d48";
    lctx.fillRect(0, 0, 512, 16);
    lctx.fillRect(0, 472, 512, 40);
    lctx.beginPath();
    lctx.arc(256, 200, 88, 0, Math.PI * 2);
    lctx.fill();
    lctx.fillStyle = "#ffffff";
    lctx.font = "900 72px Outfit, sans-serif";
    lctx.textAlign = "center";
    lctx.fillText("SP", 256, 226);
    lctx.fillStyle = "#e11d48";
    lctx.font = "900 42px Outfit, sans-serif";
    lctx.fillText("SP ICE CREAMS", 256, 355);
  }
  const logoTexture = new THREE.CanvasTexture(logoCanvas);
  if ("colorSpace" in logoTexture && THREE.SRGBColorSpace) {
    logoTexture.colorSpace = THREE.SRGBColorSpace;
  }

  const logoImg = new Image();
  logoImg.onload = () => {
    if (lctx) {
      lctx.clearRect(0, 0, 512, 512);
      lctx.drawImage(logoImg, 0, 0, 512, 512);
      logoTexture.needsUpdate = true;
    }
  };
  logoImg.src = "data:image/png;base64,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";

  const logoFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: logoTexture,
    roughness: 0.42,
    metalness: 0.02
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

/**
 * Initialize Service Worker & Home-Screen Mobile App Install Flow
 */
function initPwaApp() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  const installBtn = document.getElementById("install-app-btn");
  if (!installBtn) return;

  const isStandalone =
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;

  if (isStandalone) {
    installBtn.style.display = "none";
    return;
  }

  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = "flex";
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtn.style.display = "none";
    showToast("SP Ice Creams app installed! Open it from your Home Screen.", "toast-success");
  });

  installBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result && result.outcome === "accepted") {
        installBtn.style.display = "none";
      }
      deferredPrompt = null;
      return;
    }

    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isIOS) {
      showToast("Tap Share ⬆️ then 'Add to Home Screen' to open SP Ice Creams as a full-screen app.", "toast-success");
    } else {
      showToast("Tap browser menu (⋮) -> 'Install app' / 'Add to Home screen' for full-screen app mode.", "toast-success");
    }
  });
}

/**
 * Capture customer live GPS coordinates and format Google Maps pin link for booking orders
 */
function initLiveLocationCapture() {
  const captureBtn = document.getElementById("btn-capture-live-location");
  const locationInput = document.getElementById("booking-live-location");
  const statusEl = document.getElementById("live-location-status");
  if (!captureBtn || !locationInput) return;

  locationInput.addEventListener("input", () => {
    const val = locationInput.value.trim();
    if (!val) {
      state.customerLiveLocation = null;
      captureBtn.classList.remove("is-captured");
      captureBtn.innerHTML = "<span>📍 Use Live Location</span>";
      if (statusEl) statusEl.style.display = "none";
    }
  });

  captureBtn.addEventListener("click", () => {
    if (!("geolocation" in navigator)) {
      showToast("GPS not supported on this browser. Please paste a Google Maps link.", "toast-error");
      locationInput.focus();
      return;
    }

    captureBtn.disabled = true;
    captureBtn.innerHTML = "<span>⏳ Detecting GPS...</span>";

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(6));
        const lng = Number(position.coords.longitude.toFixed(6));
        const accuracy = Math.round(position.coords.accuracy || 0);
        const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

        state.customerLiveLocation = { lat, lng, url: mapsUrl, accuracy };
        locationInput.value = mapsUrl;
        captureBtn.disabled = false;
        captureBtn.classList.add("is-captured");
        captureBtn.innerHTML = "<span>✓ Live Pin Captured</span>";

        if (statusEl) {
          statusEl.style.display = "flex";
          statusEl.innerHTML = `<span>✓ GPS locked (${lat}, ${lng}${accuracy ? ` • ~${accuracy}m` : ""})</span><a href="${mapsUrl}" target="_blank" rel="noopener noreferrer">View Pin ↗</a>`;
        }

        showToast("Customer live location added to order! 📍", "toast-success");
      },
      (err) => {
        captureBtn.disabled = false;
        captureBtn.classList.remove("is-captured");
        captureBtn.innerHTML = "<span>📍 Use Live Location</span>";
        const msg = err && err.code === 1
          ? "Location permission denied. Please allow GPS or paste Google Maps link."
          : "Unable to detect GPS signal. You can paste your Google Maps location link.";
        showToast(msg, "toast-error");
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  });
}
