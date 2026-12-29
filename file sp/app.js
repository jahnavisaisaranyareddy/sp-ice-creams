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
    name: "Black Currant Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 420,
    mrp: 520,
    discountBadge: "19% OFF",
    specialTag: "BESTSELLER",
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
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 460,
    mrp: 580,
    discountBadge: "21% OFF",
    specialTag: "HIGH DEMAND",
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
    name: "Mango Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 450,
    mrp: 550,
    discountBadge: "18% OFF",
    specialTag: "SUMMER SPECIAL",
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
    name: "Tutti Fruity Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 380,
    mrp: 480,
    discountBadge: "21% OFF",
    specialTag: "CATERING FAVORITE",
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
    name: "American Nuts Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 540,
    mrp: 680,
    discountBadge: "20% OFF",
    specialTag: "ROYAL WEDDING",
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
    name: "Kesar Pista Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 490,
    mrp: 620,
    discountBadge: "21% OFF",
    specialTag: "GOURMET",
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
    name: "Strawberry Supreme Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 380,
    mrp: 480,
    discountBadge: "21% OFF",
    specialTag: "KIDS FAVORITE",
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
    name: "Mawa Badam Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 440,
    mrp: 560,
    discountBadge: "21% OFF",
    specialTag: "PREMIUM",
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
    name: "Magic Bubble Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 600,
    mrp: 750,
    discountBadge: "20% OFF",
    specialTag: "BESTSELLER",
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
    name: "Sapota Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 540,
    mrp: 690,
    discountBadge: "22% OFF",
    specialTag: "TRADITIONAL",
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
    name: "Almond Gibbs Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 480,
    mrp: 600,
    discountBadge: "20% OFF",
    specialTag: "HIGH VOLUME",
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
    name: "Caramel Nuts Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 510,
    mrp: 660,
    discountBadge: "23% OFF",
    specialTag: "POPULAR",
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
    name: "Berry Berry Bulk Pack",
    category: "tubs",
    categoryLabel: "Bulk Packs 4L",
    size: "4 Litres (approx. 40 Scoops)",
    wholesalePrice: 1750,
    mrp: 2300,
    discountBadge: "24% OFF",
    specialTag: "MEGA SAVER",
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
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=600&q=80",
    description: "1x Chocolate 4L tub, 1x Butterscotch 4L tub, Hershey's chocolate drizzle bottle and rainbow sprinkles."
  },

  // --- 1L & Family Tub Packs ---
  {
    id: "tub-black-forest-1l",
    name: "Black Forest",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "1L Family Tub",
    wholesalePrice: 236,
    mrp: 295,
    discountBadge: "20% OFF",
    specialTag: "BESTSELLER",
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
    name: "Berry Berry",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "1L Family Tub",
    wholesalePrice: 128,
    mrp: 160,
    discountBadge: "20% OFF",
    specialTag: "CLASSIC",
    image: "images/butterscotch-1l/1-butterscotch.jpg",
    images: [
      { url: "images/butterscotch-1l/1-butterscotch.jpg", label: "1. Glass Bowl Scoops" },
      { url: "images/butterscotch-1l/2-butterscotch.jpg", label: "2. Tub Top & Lid" },
      { url: "images/butterscotch-1l/3-butterscotch.jpg", label: "3. Front Tub View" },
      { url: "images/butterscotch-1l/4-butterscotch.jpg", label: "4. Sealed 1L Tub" }
    ],
    description: "CreamyDay Berry Berry frozen dessert bursting with rich mixed berry swirls in a 1L family tub."
  },
  {
    id: "tub-alphonso-mango-700ml",
    name: "Mango",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 144,
    mrp: 180,
    discountBadge: "20% OFF",
    specialTag: "SUMMER HIT",
    noCrop: true,
    image: "images/alphonso-mango-700ml/3-alphonso-mango.jpg",
    images: [
      { url: "images/alphonso-mango-700ml/3-alphonso-mango.jpg", label: "1. Mango Scoop Presentation" },
      { url: "images/alphonso-mango-700ml/2-alphonso-mango.jpg", label: "2. Rich & Creamy Highlights" },
      { url: "images/alphonso-mango-700ml/1-alphonso-mango.jpg", label: "3. Front Pack View" },
      { url: "images/alphonso-mango-700ml/4-alphonso-mango.jpg", label: "4. Nutrition & Pack Info" }
    ],
    description: "Real Alphonso mango richness churned into a velvety 700ml tub for effortless retail & party serving."
  },
  {
    id: "tub-oreo-and-cream-700ml",
    name: "Oreo and Cream",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 244,
    mrp: 305,
    discountBadge: "20% OFF",
    specialTag: "KIDS FAVORITE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1oPtoRmQHZDKa1A0GluvnhISurrZE_T1B&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1oPtoRmQHZDKa1A0GluvnhISurrZE_T1B&sz=w1000", label: "1. Oreo and Cream Tub" },
      { url: "https://drive.google.com/thumbnail?id=1-s87LuFA7WxCLck-gJgC4KX1LCpwGa7-&sz=w1000", label: "2. Oreo Swirl Presentation" },
      { url: "https://drive.google.com/thumbnail?id=18-0vGxTkWV68_BSvzpVXwo08xiYA-BWo&sz=w1000", label: "3. Nutrition & Ingredients" },
      { url: "https://drive.google.com/thumbnail?id=19bODY9tqoYGFoPI_nUiYAgDUwFHeA-7e&sz=w1000", label: "4. Pack Details & Info" }
    ],
    description: "Velvety vanilla cream packed with crunchy crushed Oreo cookie pieces in a convenient 700ml pack."
  },
  {
    id: "tub-arun-dark-chocolate-1l",
    name: "Vanilla",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 380,
    mrp: 450,
    discountBadge: "16% OFF",
    specialTag: "PREMIUM",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1uGY9nACGa_Diyg3yp5sqUuOeWp1Qvne2&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1uGY9nACGa_Diyg3yp5sqUuOeWp1Qvne2&sz=w1000", label: "1. Vanilla" },
      { url: "https://drive.google.com/thumbnail?id=1snjkSbgb_M31EUByqppMKhKPV11iRMDM&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1M13FZaYcvA_oEOmWym4RQHjYcqtY_OBu&sz=w1000", label: "3. Serving Presentation" },
      { url: "https://drive.google.com/thumbnail?id=1qmKLVeC6ZM-uN2LQoks5LeOqWpg4OGHf&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Smooth, creamy classic Vanilla 700ml family tub made with milk."
  },
  {
    id: "tub-butterscotch-family-1l",
    name: "Butterscotch",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 220,
    mrp: 270,
    discountBadge: "19% OFF",
    specialTag: "FAMILY FAVORITE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=13rQYyp8MnB_rADekcwjbco6us6zLJ664&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=13rQYyp8MnB_rADekcwjbco6us6zLJ664&sz=w1000", label: "1. Butterscotch" },
      { url: "https://drive.google.com/thumbnail?id=1f48yV7QhF4qDYWnG_y0eKHT18vzjyCR7&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1Hc82XZoLAmradlK7JCdJPRskNqzd4md_&sz=w1000", label: "3. Serving Presentation" },
      { url: "https://drive.google.com/thumbnail?id=1kAUjvgwtqimRx0BcMPD3OfPXB9ijiQ6A&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Creamy golden butterscotch ice cream speckled with crunchy caramelized praline cashew bits in a 700ml family tub."
  },
  {
    id: "tub-choco-brownie-fudge-700ml",
    name: "Choco Brownie Fudge",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 300,
    mrp: 325,
    discountBadge: "8% OFF",
    specialTag: "CHOCO LOVER",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1-vIu6Cs0ffzW7KCv-9jVXCGBCcd1azCo&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1-vIu6Cs0ffzW7KCv-9jVXCGBCcd1azCo&sz=w1000", label: "1. Choco Brownie Fudge" },
      { url: "https://drive.google.com/thumbnail?id=15p6XWFn7hHpYIWsGVynJmb1h_5AnPrOd&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1tF-jMGvdn4X7i03TqNlbJglwnVN7YkvD&sz=w1000", label: "3. Front Tub View" },
      { url: "https://drive.google.com/thumbnail?id=1ktbQhWvIBuXbjIZUvpn3tWIBwhB2Qhbz&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Rich chocolate ice cream packed with soft brownie pieces and chocolate fudge in a 700ml family tub."
  },
  {
    id: "tub-chocochip-700ml",
    name: "Chocochip",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 220,
    mrp: 270,
    discountBadge: "19% OFF",
    specialTag: "CHOCO CHIP",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1EcjBQR_pjEp40UPEQXcZMXfEbiqWkOAW&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1EcjBQR_pjEp40UPEQXcZMXfEbiqWkOAW&sz=w1000", label: "1. Chocochip Tub" },
      { url: "https://drive.google.com/thumbnail?id=1Ajk1gX4zf0CENTbTlTlQCrKSNyPnIkHs&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1-mlaVOiS2LzR5kC73BGqpubUczx8dBbE&sz=w1000", label: "3. Front Tub View" },
      { url: "https://drive.google.com/thumbnail?id=1osCNvylOdN3Dk5JPnvgIsAaIJhPZ3LUY&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Creamy chocolate ice cream loaded with rich dark chocolate chips in a 700ml family tub."
  },
  {
    id: "tub-hawaiian-nuts-sundae-700ml",
    name: "Hawaiian Nuts Sundae",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 275,
    mrp: 345,
    discountBadge: "20% OFF",
    specialTag: "NUTS & FRUITS",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1L23pRmdbqhoQ1IcYcue1gm23A1yUr6e0&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1L23pRmdbqhoQ1IcYcue1gm23A1yUr6e0&sz=w1000", label: "1. Hawaiian Nuts Sundae" },
      { url: "https://drive.google.com/thumbnail?id=1AXk-V8IqIPejbVSsm62QN4tT8xPA-uV3&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1gCLnUr6hDaqNQvIBDIRTGTKvow1gswdn&sz=w1000", label: "3. Front Tub View" },
      { url: "https://drive.google.com/thumbnail?id=1xFdXCKzXDKlfgjH33ehnxGAEZwp9_bQ_&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Creamy vanilla ice cream topped with crunchy cashews, almonds, raisins, tutti fruity cubes, and golden syrup in a 700ml family tub."
  },
  {
    id: "tub-hazelnut-chocolate-500ml",
    name: "Hazelnut Chocolate",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 300,
    mrp: 350,
    discountBadge: "14% OFF",
    specialTag: "PREMIUM",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=16CkkbL-IGUSrEpkSmvHudA0aEY6PmnnR&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=16CkkbL-IGUSrEpkSmvHudA0aEY6PmnnR&sz=w1000", label: "1. Hazelnut Chocolate" },
      { url: "https://drive.google.com/thumbnail?id=1aNTb5YAnvnjsd_df0HE4sKzl1cEq1Knj&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1yBgHOWyK4Z3ApXvLlpFBtq1mJ7edfZKw&sz=w1000", label: "3. Front Tub View" },
      { url: "https://drive.google.com/thumbnail?id=181OePIGeH9CcLp1Et9yC6pp7wc3DaKVI&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Velvety hazelnut chocolate ice cream studded with roasted crunchy hazelnut bits in a 700ml family tub."
  },
  {
    id: "tub-cadbury-crackle-700ml",
    name: "Cadbury Crackle",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 350,
    mrp: 420,
    discountBadge: "17% OFF",
    specialTag: "CRUNCHY HIT",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=112Sg4-6KUl-3PahbBJBE-ocUOZTUarZb&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=112Sg4-6KUl-3PahbBJBE-ocUOZTUarZb&sz=w1000", label: "1. Cadbury Crackle" },
      { url: "https://drive.google.com/thumbnail?id=1g_zJDvICLG9JnMAUH-L7TNFwM2Mt-rqn&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1EZQF7bj71BxkLds2l0a1cA_CRHFb6ydK&sz=w1000", label: "3. Pack Details" },
      { url: "https://drive.google.com/thumbnail?id=1gH8lZM9JGcGmDR_4641EjZ_bOxVc02og&sz=w1000", label: "4. Nutrition & Ingredients" }
    ],
    description: "Rich chocolate ice cream packed with crunchy Cadbury Crackle crispies and butterscotch bites in a 700ml family tub."
  },
  {
    id: "tub-kesar-bhog-700ml",
    name: "Kesar Bhog",
    category: "family-tubs",
    categoryLabel: "Family Packs",
    size: "700ml Family Tub",
    wholesalePrice: 250,
    mrp: 300,
    discountBadge: "17% OFF",
    specialTag: "FESTIVE SPECIAL",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1DBPF6yCRPZ9f09rDlKhL3wXvMFECs5np&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1DBPF6yCRPZ9f09rDlKhL3wXvMFECs5np&sz=w1000", label: "1. Kesar Bhog" },
      { url: "https://drive.google.com/thumbnail?id=1o0WGKk1keST_oZvZ5MjNWjsmmb-6bJ1l&sz=w1000", label: "2. Family Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1n5S1Z2E3weYMKSUGiq4SGjQyfThgVZPt&sz=w1000", label: "3. Front Tub View" }
    ],
    description: "Royal saffron-infused creamy ice cream loaded with roasted almonds, pistachios, and cashews in a 700ml family tub."
  },

  // --- Party Packs (Placed directly after Family Packs) ---
  {
    id: "special-pack-1",
    name: "Vanilla",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 120,
    mrp: 150,
    discountBadge: "20% OFF",
    specialTag: "CLASSIC BRICK",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1imrqwj3KiDui1GnD9OubQnc_B6MWRmbo&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1imrqwj3KiDui1GnD9OubQnc_B6MWRmbo&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=1D7jst_eYbl51ldz0Q55jHw0AXD3dk8yY&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=19YT95SKlaNKnifSTTPjZTskqgI3Gk31g&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=1-FDg04HSB_sztB-OcH8FA0HiRnCIqZBh&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Smooth, creamy Kwality Wall's Vanilla ice cream made with milk in a 700ml party pack."
  },
  {
    id: "special-pack-2",
    name: "Tutti Frutti",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 170,
    mrp: 210,
    discountBadge: "19% OFF",
    specialTag: "PARTY FAVORITE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1m8Gh-OK7azO2rfJs64S7K-QnRZuSxksy&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1m8Gh-OK7azO2rfJs64S7K-QnRZuSxksy&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=14qfZuc0WzVhygf5IM85RbeqziW0ivLxa&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=1Rr5VhhBJ5jxZelV43ye_vjOp7nkrCfIV&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=1Gdp62AHoBQXFBJkrSxc-YjWA-ahDg3Ya&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Creamy Kwality Wall's Tutti Frutti ice cream speckled with colorful glazed fruit cubes in a 700ml party pack."
  },
  {
    id: "special-pack-3",
    name: "Strawberry",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 125,
    mrp: 150,
    discountBadge: "17% OFF",
    specialTag: "FRUIT CLASSIC",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1okoq3QQnGFEKQS7Vxmz_vRDL8hK3q2_O&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1okoq3QQnGFEKQS7Vxmz_vRDL8hK3q2_O&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=1h2PwXt6vsN8uLLZmeVtCN-IOraEKkKuD&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=1z3IBdJ8tgZ5W6DhCWOl4ZeQVZ1kkJvo9&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=1wxIQ-yxEU4xTEGMfw08WEcNr5IIEsz01&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Fresh, fruity Kwality Wall's Strawberry ice cream made with strawberry pulp and milk in a 700ml party pack."
  },
  {
    id: "special-pack-4",
    name: "Alphonso Mango",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 150,
    mrp: 180,
    discountBadge: "17% OFF",
    specialTag: "SUMMER HIT",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=10lOj3LSZ2I_SGSOAdMCEh3SvSnbvQuTH&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=10lOj3LSZ2I_SGSOAdMCEh3SvSnbvQuTH&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=10dk9K1t4zSzwqCBYz3C9COcO0iQBK6uR&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=1Wepjfml71F_FPuVSfW-UEMXQsqb9249V&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=1XLxPTbclh8cU48Uv4Vxmw9rnxkoG82rd&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Real Alphonso mango pulp churned into smooth, creamy Kwality Wall's ice cream in a 700ml party pack."
  },
  {
    id: "special-pack-5",
    name: "Chocolate",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 170,
    mrp: 210,
    discountBadge: "19% OFF",
    specialTag: "CHOCO CLASSIC",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1jlmd5D6OIykjvrWZ5uq3PHaqT7J3gnC4&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1jlmd5D6OIykjvrWZ5uq3PHaqT7J3gnC4&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=1pin0LqxIDStWILNpAJtcbQ0q60j-sGsV&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=1gk-MP3LRJB0YMkt-WBaEI-dUY9uC9oBp&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=1g3DNKryfLWczYZUWk5nK-sIflV1WBu5H&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Rich, velvety Kwality Wall's Chocolate ice cream made with milk and cocoa in a 700ml party pack."
  },
  {
    id: "special-pack-6",
    name: "Blackcurrant & Raisins",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 185,
    mrp: 230,
    discountBadge: "20% OFF",
    specialTag: "BERRY NUTTY",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1p5r4KGfLzYGvTWj2oiVTCdQPsRjT21y4&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1p5r4KGfLzYGvTWj2oiVTCdQPsRjT21y4&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=170MiicR5lMwzwYzl4rixMewnQY3E1Uyv&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=1zsBLJRPgOQJ9k0x9bkMw307KP38_Qs9f&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=1B-T2lagVoDBNthz11iID7yevrbSHGyV-&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Tangy Kwality Wall's Blackcurrant ice cream studded with sweet plump raisins in a 700ml party pack."
  },
  {
    id: "special-pack-7",
    name: "Butterscotch",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 140,
    mrp: 170,
    discountBadge: "18% OFF",
    specialTag: "CRUNCHY CLASSIC",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1BT8aLk3i77-1o0sg58MsTN3eyKN52LDc&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1BT8aLk3i77-1o0sg58MsTN3eyKN52LDc&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=1b0rei6s1kWoDPgQPXugaztmbPhxGfEF-&sz=w1000", label: "2. Rich & Creamy Highlights" },
      { url: "https://drive.google.com/thumbnail?id=1EbJnfDS9HqHNJQ5NhFXl6vQdM6gMvR38&sz=w1000", label: "3. Ingredients & Details" },
      { url: "https://drive.google.com/thumbnail?id=10zsAC8YdIxh1BP3pPxJfvGf36Cqd9OfO&sz=w1000", label: "4. Nutrition & Pack Info" }
    ],
    description: "Golden Kwality Wall's Butterscotch ice cream loaded with crunchy caramel praline bits in a 700ml party pack."
  },
  {
    id: "special-pack-8",
    name: "American Nuts",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 180,
    mrp: 225,
    discountBadge: "20% OFF",
    specialTag: "NUTS & FRUITS",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1tkG88hftSf4Po0zu7pDIIU0JEwP9CjEJ&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1tkG88hftSf4Po0zu7pDIIU0JEwP9CjEJ&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=1RIgX-g85o9JcojS1rVYOUpWL7GJeOwEG&sz=w1000", label: "2. Pack & Mfg Info" },
      { url: "https://drive.google.com/thumbnail?id=1_pHt77DxMferUgjp5uZwGSKF0s8LS_3B&sz=w1000", label: "3. Nutrition Information" }
    ],
    description: "Creamy Kwality Wall's American Nuts loaded with roasted cashews, almonds, raisins, and tutti frutti in a 700ml party pack."
  },
  {
    id: "special-pack-9",
    name: "Choco Brownie Fudge",
    category: "special-packs",
    categoryLabel: "Party Packs",
    size: "700ml Party Pack",
    wholesalePrice: 180,
    mrp: 225,
    discountBadge: "20% OFF",
    specialTag: "CHOCO LOVER",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1pjIt8PUztfdRV2TonNHBQgOHhXE-qcxM&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1pjIt8PUztfdRV2TonNHBQgOHhXE-qcxM&sz=w1000", label: "1. Front Party Pack" },
      { url: "https://drive.google.com/thumbnail?id=1ckM-9S2oOxANDggDfdqA68Rt-HDqMTG2&sz=w1000", label: "2. Pack & Mfg Info" },
      { url: "https://drive.google.com/thumbnail?id=1qHL6nztDWK25PFmHyaD8FUIkyjoWSOjd&sz=w1000", label: "3. Nutrition Information" }
    ],
    description: "Rich Kwality Wall's Choco Brownie Fudge packed with soft brownie chunks and chocolate fudge in a 700ml party pack."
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
    name: "Choco Vanilla Cone",
    category: "cones",
    categoryLabel: "Cones",
    size: "Luxury Cone (120ml)",
    wholesalePrice: 30,
    mrp: 36,
    discountBadge: "17% OFF",
    specialTag: "CLASSIC CONE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=11q_uMlmODEerTxb174m079GiWqdPw_NE&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=11q_uMlmODEerTxb174m079GiWqdPw_NE&sz=w1000", label: "1. Front Cone View" },
      { url: "https://drive.google.com/thumbnail?id=1ksCzcptF97UIoVnJPFcW9iuA7ryVCOqP&sz=w1000", label: "2. Wrapped Cone View" },
      { url: "https://drive.google.com/thumbnail?id=1uHaclkGDPmvxSI3vShUSVTq1gbzSq57E&sz=w1000", label: "3. Pack & Nutrition Info" }
    ],
    description: "Classic Kwality Wall's Cornetto Choco Vanilla cone with creamy vanilla, chocolate curls, and a crispy wafer cone."
  },
  {
    id: "cone-cornetto-disc-oreo",
    name: "Butterscotch Cone",
    category: "cones",
    categoryLabel: "Cones",
    size: "Classic Cone (85ml)",
    wholesalePrice: 10,
    mrp: 12,
    discountBadge: "17% OFF",
    specialTag: "CRUNCHY CONE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1mJenRaIYUC2_Q4i2TyMgBlWJUnYYsE_j&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1mJenRaIYUC2_Q4i2TyMgBlWJUnYYsE_j&sz=w1000", label: "1. Front Cone View" },
      { url: "https://drive.google.com/thumbnail?id=1ONpdyk4IkveyO_fO0zQlpQINh5amvYi0&sz=w1000", label: "2. Open Scoop View" },
      { url: "https://drive.google.com/thumbnail?id=18O59oBfilhdxKmJbQeZ1keOJBRNgWuUr&sz=w1000", label: "3. Pack & Nutrition Info" }
    ],
    description: "Golden butterscotch ice cream drizzled with caramel sauce and crunchy praline bits in a crispy 85ml cone."
  },
  {
    id: "cone-cornetto-almond-crunch",
    name: "Choco Cone",
    category: "cones",
    categoryLabel: "Cones",
    size: "Mini Cone (50ml)",
    wholesalePrice: 10,
    mrp: 12,
    discountBadge: "17% OFF",
    specialTag: "CHOCO MINI",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1EQAVOphmMprJK5Y3riyQUjIxyLoQ-BQ7&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1EQAVOphmMprJK5Y3riyQUjIxyLoQ-BQ7&sz=w1000", label: "1. Wrapped Cone View" },
      { url: "https://drive.google.com/thumbnail?id=1ChIn88Fpa6pmv069ZnOuo2cEIoQHD2eK&sz=w1000", label: "2. Pack & Nutrition Info" },
      { url: "https://drive.google.com/thumbnail?id=1IzjLC5pM7Mg6rDI6vxB_JydteeRUwJL1&sz=w1000", label: "3. Open Scoop & Crunch View" }
    ],
    description: "Crispy mini wafer cone filled with rich chocolate ice cream, chocolate sauce, and crunchy nut toppings."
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
    size: "Single Bar (65ml)",
    wholesalePrice: 70,
    mrp: 85,
    discountBadge: "18% OFF",
    specialTag: "CRUNCHY CORE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1x7_X4pC3OIw3r76iXZ8BhaUmOQWJN34D&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1x7_X4pC3OIw3r76iXZ8BhaUmOQWJN34D&sz=w1000", label: "1. Chocolate & Crackle Bar" },
      { url: "https://drive.google.com/thumbnail?id=1gbe_-2DhPm9jPWnL8mGQdZjQvzVVMmfL&sz=w1000", label: "2. Wrapped Pack & Bar" },
      { url: "https://drive.google.com/thumbnail?id=1LBoDC6lUnpdxIvHrH39tx9smTlZjmoug&sz=w1000", label: "3. Pack & Ingredients Info" }
    ],
    description: "Iconic Feast chocolate bar with Cadbury Crackle crispies and a solid chocolate core."
  },
  {
    id: "bar-chocolate-feast",
    name: "Chocolate Feast",
    category: "bars",
    categoryLabel: "Ice Cream Bars",
    size: "Single Bar (70ml)",
    wholesalePrice: 35,
    mrp: 45,
    discountBadge: "22% OFF",
    specialTag: "CHOCO CORE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1l576C-6WCMbSr7XJSRs4Z9lLD6QFjH2L&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1l576C-6WCMbSr7XJSRs4Z9lLD6QFjH2L&sz=w1000", label: "1. Wrapped Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1KIF4g98JhqXY-tCd4TGDMzX6-i9zVbGu&sz=w1000", label: "2. Crunchy Choco Core Bar" },
      { url: "https://drive.google.com/thumbnail?id=1v5W-YJaZ3tu0i8wSVkduGPTLKU_zmWFP&sz=w1000", label: "3. Pack & Nutrition Info" }
    ],
    description: "Rich chocolate ice cream coated in crunchy hazelnut-flavored chocolate shell with a solid chocolate core."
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
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1ryBwLRBlcrMIIWLY_Ovlxv5ThWQnACmJ&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1ryBwLRBlcrMIIWLY_Ovlxv5ThWQnACmJ&sz=w1000", label: "1. Wrapped Choco Bar" },
      { url: "https://drive.google.com/thumbnail?id=1HrUxRAqCfNGmJzW_YkTPyXw5y0ksREAN&sz=w1000", label: "2. Open Chocolate Dip View" },
      { url: "https://drive.google.com/thumbnail?id=10NFimHsnPGe3VHj5rFdb1VwjO3Fz2cah&sz=w1000", label: "3. Pack & Nutrition Info" }
    ],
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
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1qgvqvDHGn54TfK8pKqf64xlQ1_G3rtSK&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1qgvqvDHGn54TfK8pKqf64xlQ1_G3rtSK&sz=w1000", label: "1. Cassatta Wonder Wheel" },
      { url: "https://drive.google.com/thumbnail?id=10nJMu0bLewKxCBIlkvWpsPKTW-5vsync&sz=w1000", label: "2. Cassatta Pack View" },
      { url: "https://drive.google.com/thumbnail?id=15EGQkZeW7Sn4FKNw41yWhmYfeeDzgDl9&sz=w1000", label: "3. Cassatta Slice View" }
    ],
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
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1YqX4rLZojYxTP6W3YiVDGCaxi1GveoCR&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1YqX4rLZojYxTP6W3YiVDGCaxi1GveoCR&sz=w1000", label: "1. Chocolate & Vanilla Sandwich" },
      { url: "https://drive.google.com/thumbnail?id=1B0Ywn8THWre7n8YuFxEKv9ZxpAI42BGY&sz=w1000", label: "2. Sandwich Pack View" },
      { url: "https://drive.google.com/thumbnail?id=1wZB0AkRkuFAHH7HouLC626ocROaUJ4Ol&sz=w1000", label: "3. Sandwich Serving View" }
    ],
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
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1GubntrH7xrOH0SK4ukypAsV_XmJL8kA3&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1GubntrH7xrOH0SK4ukypAsV_XmJL8kA3&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1vKeB5jZYPCYd_dfPtM9tY5-kx_DPXo9y&sz=w1000", label: "2. Open Scoop View" }
    ],
    description: "Smooth, creamy classic vanilla cup packed cleanly for events, retail freezers, and quick desserts."
  },
  {
    id: "cup-vanilla",
    name: "Vanilla Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 10,
    mrp: 12,
    discountBadge: "17% OFF",
    specialTag: "VALUE CUP",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1PH07D0So3RreMR7Wtcz31Rtn8V4VTlTC&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1PH07D0So3RreMR7Wtcz31Rtn8V4VTlTC&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1WBS4BOQv82UUm0oLUVJopNO4UcmLHskH&sz=w1000", label: "2. Open Scoop View" }
    ],
    description: "Classic Kwality Wall's creamy vanilla cup in a handy single-serve 100ml pack for events and retail freezers."
  },
  {
    id: "cup-strawberry",
    name: "Strawberry Supreme Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 20,
    mrp: 25,
    discountBadge: "20% OFF",
    specialTag: "FRUIT CUP",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1kEHKSa6CbVNQonazM107ANLM31Y7EuUp&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1kEHKSa6CbVNQonazM107ANLM31Y7EuUp&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1qs61ksIwFIQFfjK43ob1_pPetrNCwG5e&sz=w1000", label: "2. Open Scoop View" }
    ],
    description: "Sweet, refreshing pink strawberry ice cream cup ideal for kids, birthday parties, and retail counters."
  },
  {
    id: "cup-butterscotch",
    name: "Butterscotch Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 30,
    mrp: 36,
    discountBadge: "17% OFF",
    specialTag: "CRUNCHY",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1BY1KBAeaBGgCSqCYfA8QfKVO650xU_qq&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1BY1KBAeaBGgCSqCYfA8QfKVO650xU_qq&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1fsPmbMELWEJ5_naKpAOqL6Litt2urJET&sz=w1000", label: "2. Open Scoop View" }
    ],
    description: "Golden caramel butterscotch ice cream speckled with crunchy praline bits in a single-serve cup."
  },
  {
    id: "cup-chocolate",
    name: "Chocolate Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Single Cup (100ml)",
    wholesalePrice: 30,
    mrp: 36,
    discountBadge: "17% OFF",
    specialTag: "KIDS FAVORITE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1SgZTB41muVbTjqXUZZCQrniWF_i0k2fV&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1SgZTB41muVbTjqXUZZCQrniWF_i0k2fV&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1yNkvFryEgXIaNJqnkPdh-4L5t1ZGMtzg&sz=w1000", label: "2. Open Scoop View" }
    ],
    description: "Rich cocoa chocolate ice cream in a convenient 100ml cup for parlours and party distributions."
  },
  {
    id: "cup-american-nuts",
    name: "American Nuts Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Deluxe Cup (120ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "NUTTY MIX",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1rnlkTbYOstaY37Sl6mkDSHkeEkf7RlDr&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1rnlkTbYOstaY37Sl6mkDSHkeEkf7RlDr&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1pbxRuGrqlGnf0DEfYEMZB-KsblWlKjcc&sz=w1000", label: "2. Nutrition & Pack Info" }
    ],
    description: "Creamy ice cream loaded with roasted cashews, almonds, chocolate chips, and jelly bites in a 120ml cup."
  },
  {
    id: "cup-choco-brownie",
    name: "Choco Brownie Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Deluxe Cup (120ml)",
    wholesalePrice: 50,
    mrp: 60,
    discountBadge: "17% OFF",
    specialTag: "BESTSELLER",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1OnXSpiVeZzBFWf7XLI2OzqN6j7qz5Qt5&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1OnXSpiVeZzBFWf7XLI2OzqN6j7qz5Qt5&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=186xJeEOguCTs-4p_tBBmPUMIRfhimPsS&sz=w1000", label: "2. Open Scoop View" }
    ],
    description: "Velvety dark chocolate ice cream layered with soft brownie chunks and fudge swirls in a cup."
  },
  {
    id: "cup-sundae-vanilla",
    name: "Choco-Tastic Sundae Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Sundae Cup (125ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "SUNDAE",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1juGn5XD93lD_-xE4KXmHDS7eUEh2tuNp&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1juGn5XD93lD_-xE4KXmHDS7eUEh2tuNp&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1hcHPyoOXcteu7A3DWYzoj437YBThTumc&sz=w1000", label: "2. Top Lid View" }
    ],
    description: "Layered vanilla sundae cup topped with rich chocolate fudge ripple and crisp nuts."
  },
  {
    id: "cup-strawberry-sundae",
    name: "Strawberry Sundae Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Sundae Cup (125ml)",
    wholesalePrice: 40,
    mrp: 50,
    discountBadge: "20% OFF",
    specialTag: "BERRY SWIRL",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=15XmRUQCVh-HaPkQl7WuwoMg5D6oOENUh&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=15XmRUQCVh-HaPkQl7WuwoMg5D6oOENUh&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1eD0Y8G-1sZDvUpw4FwNBjnLgfxZbQIkc&sz=w1000", label: "2. Top Lid View" }
    ],
    description: "Creamy vanilla and strawberry sundae cup swirled with sweet ruby berry sauce."
  },
  {
    id: "cup-oreo-and-cream",
    name: "Oreo and Cream Cup",
    category: "cups",
    categoryLabel: "Cups",
    size: "Deluxe Cup (120ml)",
    wholesalePrice: 60,
    mrp: 75,
    discountBadge: "20% OFF",
    specialTag: "TRENDING",
    noCrop: true,
    image: "https://drive.google.com/thumbnail?id=1ElOclNQfOh7V3KMqAVhWrv_qz-sZO9zW&sz=w1000",
    images: [
      { url: "https://drive.google.com/thumbnail?id=1ElOclNQfOh7V3KMqAVhWrv_qz-sZO9zW&sz=w1000", label: "1. Front Cup View" },
      { url: "https://drive.google.com/thumbnail?id=1XMKMP8aDPls94v2Rk39vqXhCyIJCc2SL&sz=w1000", label: "2. Top Lid View" }
    ],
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
  const counts = { all: PRODUCTS.length, tubs: 0, "family-tubs": 0, "special-packs": 0, cones: 0, bars: 0, kulfi: 0, cups: 0, mocktails: 0, party: 0 };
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
  "special-packs": [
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
  "special-packs": "1. Party Pack",
  cones: "1. Cone View",
  bars: "1. Ice Cream Bar",
  kulfi: "1. Bar / Stick",
  cups: "1. Cup Pack",
  mocktails: "1. Chilled Serve",
  party: "1. Combo Pack"
};

const CATEGORY_ROW_META = [
  { key: "tubs", emoji: "📦", title: "4L Bulk Packs" },
  { key: "family-tubs", emoji: "🍨", title: "Family Packs" },
  { key: "special-packs", emoji: "✨", title: "Party Packs" },
  { key: "cones", emoji: "🍦", title: "Crispy Cones" },
  { key: "bars", emoji: "🍫", title: "Ice Cream Bars" },
  { key: "kulfi", emoji: "🍢", title: "Sandwich & Kulfis" },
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

      <div class="${imageBoxClasses} cursor-pointer" data-product-id="${product.id}" data-slide-index="0">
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
  let hasDragged = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    isDown = true;
    hasDragged = false;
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
    if (hasDragged) {
      setTimeout(() => { hasDragged = false; }, 60);
    }
  };

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) hasDragged = true;
    track.scrollLeft = startScrollLeft - dx;
  });

  track.addEventListener("mouseup", endDrag);
  track.addEventListener("mouseleave", endDrag);

  // Clicking or tapping anywhere on the product image opens zoom modal at current slide
  box.addEventListener("click", (e) => {
    if (hasDragged) return;
    if (e.target.closest(".carousel-nav-btn, .carousel-flip-btn")) return;
    const currentIdx = Number(box.getAttribute("data-slide-index") || 0);
    openImageLightbox(productId, currentIdx);
  });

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
  const shareText = "Order premium 4L/5L wholesale ice cream tubs, cones and kulfi at direct factory rates in Bhimadole. Cold-chain delivery!";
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
 * Create procedural creamy ice cream micro-swirl texture for bump & richness
 */
function createCreamyScoopTexture() {
  const size = 256;
  const cvs = document.createElement("canvas");
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext("2d");

  ctx.fillStyle = "#e6e6e6";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 650; i++) {
    const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * size;
    const r = 2 + (i % 7);
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.22)" : "rgba(180,180,180,0.18)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 3;
  for (let y = 16; y < size; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.33, y - 10, size * 0.66, y + 10, size, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(cvs);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Create soft circular contact shadow texture beneath 3D tub/cone
 */
function createContactShadowTexture() {
  const size = 256;
  const cvs = document.createElement("canvas");
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(124, 45, 18, 0.36)");
  grad.addColorStop(0.5, "rgba(124, 45, 18, 0.16)");
  grad.addColorStop(1, "rgba(124, 45, 18, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(cvs);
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

  const creamyTex = createCreamyScoopTexture();
  const coneScoopMats = [];

  const makeScoop = (radius, colorHex, yPos, xPos = 0, zPos = 0) => {
    const scoopGroup = new THREE.Group();
    const scoopMat = new THREE.MeshPhysicalMaterial({
      color: colorHex,
      bumpMap: creamyTex,
      bumpScale: 0.035,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.38,
      clearcoatRoughness: 0.24
    });
    coneScoopMats.push(scoopMat);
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

  group.userData.scoopMats = coneScoopMats;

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
  logoImg.src = "data:image/jpeg;base64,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";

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
  boxMesh.castShadow = true;
  boxMesh.receiveShadow = true;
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

  // Creamy Textured Triple Scoops inside the Bowl (Butterscotch default)
  const creamyTex = createCreamyScoopTexture();
  const makeBowlScoop = (radius, colorHex, x, y, z) => {
    const sg = new THREE.Group();
    const mat = new THREE.MeshPhysicalMaterial({
      color: colorHex,
      bumpMap: creamyTex,
      bumpScale: 0.032,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.4,
      clearcoatRoughness: 0.22
    });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(radius, 30, 24), mat);
    sphere.castShadow = true;
    sg.add(sphere);

    const puffGeo = new THREE.SphereGeometry(radius * 0.27, 12, 10);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const puff = new THREE.Mesh(puffGeo, mat);
      puff.position.set(Math.cos(a) * radius * 0.76, -radius * 0.42, Math.sin(a) * radius * 0.76);
      sg.add(puff);
    }
    sg.position.set(x, y, z);
    return { sg, mat };
  };

  const s1 = makeBowlScoop(0.39, 0xfbbf24, -0.22, 0.75, 0.08);
  const s2 = makeBowlScoop(0.36, 0xfde68a, 0.24, 0.72, -0.05);
  const s3 = makeBowlScoop(0.34, 0xf59e0b, 0.0, 0.92, 0.02);
  group.add(s1.sg, s2.sg, s3.sg);

  // Glossy Caramel / Chocolate Drizzle Topping Cap + Drops
  const drizzleMat = new THREE.MeshPhysicalMaterial({
    color: 0x78350f,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });
  const drizzleCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45),
    drizzleMat
  );
  drizzleCap.position.set(0, 1.02, 0.02);
  group.add(drizzleCap);

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const drop = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.12, 4, 8), drizzleMat);
    drop.position.set(Math.cos(a) * 0.24, 1.03, 0.02 + Math.sin(a) * 0.24);
    drop.rotation.z = -Math.cos(a) * 0.42;
    drop.rotation.x = Math.sin(a) * 0.42;
    group.add(drop);
  }

  // Glossy Cherry on Top with Stem
  const cherryMat = new THREE.MeshPhysicalMaterial({
    color: 0xe11d48,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 18), cherryMat);
  cherry.position.set(0.02, 1.32, 0.04);
  group.add(cherry);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.018, 0.18, 8),
    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45 })
  );
  stem.position.set(0.05, 1.47, 0.04);
  stem.rotation.z = -0.35;
  group.add(stem);

  // Golden Waffle Wafer Fan tucked into Scoops
  const waferTex = createWaffleTexture();
  const waferMat = new THREE.MeshStandardMaterial({
    map: waferTex,
    color: 0xfde68a,
    roughness: 0.65,
    metalness: 0.04
  });
  const wafer = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.56, 0.05), waferMat);
  wafer.position.set(0.32, 1.05, -0.1);
  wafer.rotation.set(0.15, -0.25, -0.38);
  group.add(wafer);

  // White Tasting Spoon
  const spoonMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const spoon = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.85, 6, 10), spoonMat);
  spoon.position.set(-0.46, 0.98, 0.06);
  spoon.rotation.z = 0.42;
  group.add(spoon);

  group.userData.scoopMats = [s1.mat, s2.mat, s3.mat];
  group.userData.drizzleMat = drizzleMat;

  group.position.y = 0.1;
  return group;
}

/**
 * Initialize Three.js WebGL 3D Hero Scene with studio lighting, contact shadow & flavor switcher
 */
function initThreeHeroScene() {
  const stage = document.getElementById("hero-3d-stage");
  const canvas = document.getElementById("hero-3d-canvas");
  const fallback = document.getElementById("hero-3d-fallback");
  const modeBtn = document.getElementById("hero-3d-mode-btn");
  const flavorPills = document.querySelectorAll(".hero-flavor-pill");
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
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.set(0, 0.25, 6.2);

  // Warm 3-Point Studio Lighting with Soft Shadows
  const ambient = new THREE.AmbientLight(0xfff8f1, 1.05);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff3e0, 1.45);
  keyLight.position.set(4, 6.5, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 512;
  keyLight.shadow.mapSize.height = 512;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xfda4af, 0.95);
  rimLight.position.set(-5, 2.5, -4);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xfde68a, 0.85, 14);
  fillLight.position.set(2.2, -2, 4);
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

  // Soft Circular Contact Shadow directly underneath the Tub / Box
  const contactShadowMesh = new THREE.Mesh(
    new THREE.CircleGeometry(1.58, 36),
    new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    })
  );
  contactShadowMesh.rotation.x = -Math.PI / 2;
  contactShadowMesh.position.set(0, -1.56, 0);
  scene.add(contactShadowMesh);

  // Floating Background Frosted Spheres & Accent Orbs
  const floaters = [];
  const accentMaterials = [];
  const glassSphereMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.45,
    roughness: 0.12,
    clearcoat: 1.0
  });
  const orbAccentMat1 = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28 });
  const orbAccentMat2 = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.32 });
  accentMaterials.push(orbAccentMat1, orbAccentMat2);

  const orbConfigs = [
    { r: 0.32, pos: [-2.1, 1.35, -1.4], mat: glassSphereMat, speed: 1.1 },
    { r: 0.24, pos: [2.05, -0.95, -1.2], mat: glassSphereMat, speed: 1.4 },
    { r: 0.22, pos: [1.92, 1.42, -1.75], mat: orbAccentMat1, speed: 0.9 },
    { r: 0.2, pos: [-1.88, -1.08, -1.28], mat: orbAccentMat2, speed: 1.25 }
  ];

  orbConfigs.forEach((cfg, idx) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(cfg.r, 20, 16), cfg.mat);
    mesh.position.set(...cfg.pos);
    mesh.userData = { baseY: cfg.pos[1], speed: cfg.speed, phase: idx * 1.6 };
    scene.add(mesh);
    floaters.push(mesh);
  });

  // Flavor Palette Configurations for Interactive Switcher Pills
  const HERO_FLAVORS = {
    butterscotch: {
      scoops: [0xfbbf24, 0xfde68a, 0xf59e0b],
      drizzle: 0x78350f,
      accents: [0xf59e0b, 0xfde68a]
    },
    mango: {
      scoops: [0xf59e0b, 0xfacc15, 0xea580c],
      drizzle: 0xd97706,
      accents: [0xf97316, 0xfef08a]
    },
    chocolate: {
      scoops: [0x5c2d16, 0x78350f, 0x3b1a0c],
      drizzle: 0x291107,
      accents: [0x78350f, 0xd6a57a]
    },
    strawberry: {
      scoops: [0xfb7185, 0xfbcfe8, 0xf43f5e],
      drizzle: 0xbe123c,
      accents: [0xfb7185, 0xfce7f3]
    }
  };

  let targetScoopColors = HERO_FLAVORS.butterscotch.scoops.map((c) => new THREE.Color(c));
  let targetDrizzleColor = new THREE.Color(HERO_FLAVORS.butterscotch.drizzle);
  let targetAccentColors = HERO_FLAVORS.butterscotch.accents.map((c) => new THREE.Color(c));

  flavorPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.getAttribute("data-hero-flavor");
      const cfg = HERO_FLAVORS[key];
      if (!cfg) return;
      flavorPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      targetScoopColors = cfg.scoops.map((c) => new THREE.Color(c));
      targetDrizzleColor = new THREE.Color(cfg.drizzle);
      targetAccentColors = cfg.accents.map((c) => new THREE.Color(c));
      targetRotY += 0.55;
    });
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
    const hoverY = prefersReduced ? 0 : Math.sin(elapsed * 1.5) * 0.1;
    pivotGroup.position.y = hoverY;
    const shadowScale = 1 - hoverY * 0.35;
    contactShadowMesh.scale.set(shadowScale, shadowScale, 1);

    // Smoothly interpolate 3D scoop, drizzle & floating accent colors when flavor pills are clicked
    [tubModel, coneModel].forEach((model) => {
      if (model.userData && model.userData.scoopMats) {
        model.userData.scoopMats.forEach((mat, i) => {
          mat.color.lerp(targetScoopColors[i % targetScoopColors.length], 0.1);
        });
      }
      if (model.userData && model.userData.drizzleMat) {
        model.userData.drizzleMat.color.lerp(targetDrizzleColor, 0.1);
      }
    });
    accentMaterials.forEach((mat, i) => {
      mat.color.lerp(targetAccentColors[i % targetAccentColors.length], 0.1);
    });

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
