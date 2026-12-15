// Aylle Shop - Products Catalog Database
const PRODUCTS_DATA = [
  {
    id: "aylle-01",
    name: "Black Floral Handchain",
    category: "jewelry",
    price: 650,
    originalPrice: 850,
    discount: "24% OFF",
    rating: 4.9,
    reviewsCount: 7,
    soldCount: 11,
    isBestSeller: true,
    isNew: false,
    isFlashSale: true,
    image: "assets/images/black-floral-handchain-clean.png",
    secondaryImage: "assets/images/black-floral-handchain.png",
    description: "Elegant gold-tone delicate handchain bracelet featuring exquisite black floral charm embellishments and an attached finger ring chain. Lightweight, anti-tarnish, and gives a royal graceful touch to any outfit or occasion.",
    shades: [
      { name: "Black Floral & Gold", hex: "#1A1A1A" }
    ],
    features: [
      "Delicate Black Floral Charms",
      "Premium Gold Plating",
      "Adjustable Wrist & Ring Chain",
      "Anti-Tarnish Long Lasting Luster"
    ]
  },
  {
    id: "aylle-02",
    name: "Premium Quality Stainless Steel Handcuff",
    category: "jewelry",
    price: 450,
    originalPrice: 650,
    discount: "30% OFF",
    rating: 4.8,
    reviewsCount: 6,
    soldCount: 9,
    isBestSeller: true,
    isNew: false,
    isFlashSale: true,
    image: "assets/images/stainless-steel-handcuff-clean.png",
    secondaryImage: "assets/images/stainless-steel-handcuff.png",
    description: "Statement luxury open handcuff bracelet with intricate organic coral/branch cut-out filigree. Crafted from premium-grade stainless steel with a rich gleaming gold finish that won't fade or rust.",
    shades: [
      { name: "Luxe Gold", hex: "#D4AF37" }
    ],
    features: [
      "100% Stainless Steel Quality",
      "Rust & Water Resistant",
      "Adjustable Open Cuff Fit",
      "Statement Coral Branch Design"
    ]
  },
  {
    id: "aylle-03",
    name: "Luxury Handmade Press-On Nails",
    category: "pressons",
    price: 550,
    originalPrice: 800,
    discount: "31% OFF",
    rating: 5.0,
    reviewsCount: 8,
    soldCount: 10,
    isBestSeller: true,
    isNew: false,
    isFlashSale: true,
    image: "assets/images/luxury-handmade-pressons-clean.png",
    secondaryImage: "assets/images/luxury-handmade-pressons.png",
    description: "Handcrafted luxury salon-grade press-on nails in royal wine red / maroon. Decorated with 3D blooming white flower artwork, genuine mini faux pearls, shimmering rhinestones, and French tip accents. Reusable & durable.",
    shades: [
      { name: "Royal Floral Maroon Set", hex: "#5E0E1B" }
    ],
    features: [
      "100% Handmade Luxury Nail Art",
      "3D Pearls & Floral Jewels",
      "Reusable with Proper Care",
      "Includes Application Kit"
    ]
  },
  {
    id: "aylle-04",
    name: "Wine Red Cat Eye Square Nails (With Application Kit)",
    category: "pressons",
    price: 350,
    originalPrice: 500,
    discount: "30% OFF",
    rating: 4.9,
    reviewsCount: 9,
    soldCount: 12,
    isBestSeller: true,
    isNew: false,
    isFlashSale: true,
    image: "assets/images/wine-red-cateye-nails-clean.png",
    secondaryImage: "assets/images/wine-red-cateye-nails.png",
    description: "Deep glossy wine-red magnetic cat-eye press-on nails with sleek square shape. Features mesmerizing velvet cat-eye light reflection. Comes complete with full application kit (adhesive tabs, nail file & prep pad).",
    shades: [
      { name: "Wine Red Cat Eye Set", hex: "#670318" }
    ],
    features: [
      "Glossy Magnetic Cat-Eye Glow",
      "Full Application Kit Included",
      "Instant 5-Minute Salon Nails",
      "Comfortable Short Square Fit"
    ]
  },
  {
    id: "aylle-05",
    name: "Miss Rose Peel Off Nail Polish (Pack of 12)",
    category: "nail-paints",
    price: 899,
    originalPrice: 1350,
    discount: "33% OFF",
    rating: 4.9,
    reviewsCount: 10,
    soldCount: 12,
    isBestSeller: true,
    isNew: false,
    isFlashSale: true,
    image: "assets/images/pack-12-nail-paints-clean.png",
    secondaryImage: "assets/images/pack-12-nail-paints.png",
    description: "Value pack of 12 authentic Miss Rose peel-off nail polishes in vibrant everyday and party shades (shimmer blues, metallic copper, rich burgundy, ruby pink, emerald & neutral nudes). Odorless, quick-drying, and peels off effortlessly without acetone.",
    shades: [
      { name: "12 Mixed Color Pack", hex: "#B83253" }
    ],
    features: [
      "Pack of 12 Assorted Shades",
      "Easy Peel-Off Formulation",
      "No Acetone / Remover Needed",
      "Quick Dry & High Gloss Finish"
    ]
  },
  {
    id: "aylle-06",
    name: "Silver Butterfly Crystal Stud Earrings",
    category: "jewelry",
    price: 150,
    originalPrice: 250,
    discount: "40% OFF",
    rating: 4.8,
    reviewsCount: 5,
    soldCount: 6,
    isBestSeller: false,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/silver-butterfly-earrings-clean.png",
    secondaryImage: "assets/images/silver-butterfly-earrings.png",
    description: "Dainty Hansweet silver-tone butterfly stud earrings encrusted with sparkling faceted crystal stones. Lightweight, hypoallergenic, and perfect for everyday elegance or festive wear.",
    shades: [
      { name: "Silver Crystal", hex: "#C0C0C0" }
    ],
    features: [
      "Sparkling Crystal Embellishments",
      "Lightweight & Comfortable",
      "Hypoallergenic Earring Posts",
      "Delicate Butterfly Silhouette"
    ]
  },
  {
    id: "aylle-07",
    name: "Silver Bow Ribbon Metallic Stud Earrings",
    category: "jewelry",
    price: 250,
    originalPrice: 400,
    discount: "37% OFF",
    rating: 4.9,
    reviewsCount: 6,
    soldCount: 8,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/silver-bow-earrings-clean.png",
    secondaryImage: "assets/images/silver-bow-and-blossom.png",
    description: "Trendy JBG silver metallic ribbon bow stud earrings featuring textured reflective chrome finish. Eye-catching chic aesthetic that elevates any casual or formal outfit.",
    shades: [
      { name: "Metallic Chrome Silver", hex: "#E0E0E0" }
    ],
    features: [
      "High-Shine Chrome Metallic Finish",
      "Textured Ribbon Bow Design",
      "Lightweight & Secure Fit",
      "Coquette Aesthetic Trend"
    ]
  },
  {
    id: "aylle-08",
    name: "Blossom Minimal & Pretty 3-Pair Earring Set",
    category: "jewelry",
    price: 299,
    originalPrice: 450,
    discount: "33% OFF",
    rating: 5.0,
    reviewsCount: 7,
    soldCount: 9,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/blossom-earrings-set-clean.png",
    secondaryImage: "assets/images/silver-bow-and-blossom.png",
    description: "3-in-1 combo card featuring 3 gorgeous pairs of earrings: classic faux pearl studs, sparkling crystal solitaire studs, and pearl wreath bow drop earrings. Incredible value pack for multiple styling options.",
    shades: [
      { name: "3-Pair Combo Set", hex: "#F5F5F5" }
    ],
    features: [
      "Includes 3 Gorgeous Pairs",
      "Classic Pearl + Solitaire + Wreath Bow",
      "Mix & Match Everyday Styling",
      "Great Gift Item"
    ]
  },
  {
    id: "aylle-09",
    name: "Customized Reseller Deal (21 Products Mega Bundle)",
    category: "deals",
    price: 2800,
    originalPrice: 4200,
    discount: "33% OFF",
    rating: 5.0,
    reviewsCount: 9,
    soldCount: 11,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/customized-reseller-deal-clean.png",
    secondaryImage: "assets/images/customized-reseller-deal.png",
    description: "Mega 21-in-1 complete beauty & cosmetics bundle: includes liquid lipsticks, lip glosses, lip liners, eyebrow pencil, Creamy Cheeks blush, Fit Me compact powder, foundation tube, capsule mascara, glitter liner, Kuromi character gloss, highlighter pot, and more! Unbeatable bulk reseller deal.",
    shades: [
      { name: "21-Product Full Deal", hex: "#C71585" }
    ],
    features: [
      "Complete 21-Piece Makeup Kit",
      "Huge Reseller Value Bundle",
      "Lipsticks, Mascara, Blush & Liners",
      "Massive Savings Deal"
    ]
  },
  {
    id: "aylle-10",
    name: "Cute Teddy Bear Mousse Velvet Lipsticks",
    category: "lipsticks",
    price: 250,
    originalPrice: 350,
    discount: "29% OFF",
    rating: 4.9,
    reviewsCount: 7,
    soldCount: 10,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/teddy-bear-mousse-lipstick.jpg",
    secondaryImage: "assets/images/teddy-bear-mousse-lipstick.jpg",
    description: "Adorable keychain-style teddy bear mousse velvet lipsticks with a soft-focus matte velvet finish. Smooth, lightweight, non-drying formula in rich brown & terracotta shades — Rs. 250 each.",
    shades: [
      { name: "Shade #02 Cocoa Spice", hex: "#8B3A2B" },
      { name: "Shade #03 Sweet Brown", hex: "#7B342D" },
      { name: "Caramel Bear", hex: "#A0523D" }
    ],
    features: [
      "Velvet Mousse Matte Finish",
      "Cute Keychain Teddy Bear Packaging",
      "Smooth, Lightweight & Non-Drying",
      "Rs. 250 Each"
    ]
  },
  {
    id: "aylle-11",
    name: "Heart Combo Set",
    category: "jewelry",
    price: 799,
    originalPrice: 1150,
    discount: "31% OFF",
    rating: 5.0,
    reviewsCount: 6,
    soldCount: 9,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/heart-combo-set.jpg",
    secondaryImage: "assets/images/heart-combo-set.jpg",
    description: "Anti-tarnish and stainless steel 4-piece Heart Combo Set in a rich gleaming gold finish. Includes matching open heart pendant necklace, bracelet, ring, and stud earrings — waterproof and durable.",
    shades: [
      { name: "Gold Anti-Tarnish Set", hex: "#D4AF37" }
    ],
    features: [
      "Anti-Tarnish & Stainless Steel",
      "4-Piece Set: Necklace, Bracelet, Ring & Studs",
      "Waterproof & Long-Lasting Shine",
      "Perfect Everyday & Gift Combo"
    ]
  },
  {
    id: "aylle-12",
    name: "Best Seller Lipstick Pencils",
    category: "lipsticks",
    price: 150,
    originalPrice: 250,
    discount: "40% OFF",
    rating: 4.9,
    reviewsCount: 9,
    soldCount: 12,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/bestseller-lipstick-pencils.jpg",
    secondaryImage: "assets/images/bestseller-lipstick-pencils.jpg",
    description: "Creamy and richly pigmented matte color lipstick pencils that glide effortlessly on the lips. Long-lasting wear in trending everyday nude, brown, and mauve tones — Rs. 150 each.",
    shades: [
      { name: "No. 401 Warm Nude", hex: "#B5846F" },
      { name: "No. 403 Cinnamon Brown", hex: "#9E4D3B" },
      { name: "No. 405 Mocha Rose", hex: "#8B5048" },
      { name: "Espresso Nude", hex: "#6F4037" },
      { name: "Soft Caramel", hex: "#A86A4D" },
      { name: "Muted Cocoa", hex: "#8E6354" }
    ],
    features: [
      "Creamy & Highly Pigmented",
      "Smooth Matte Color Formula",
      "Easy Precision Application",
      "Rs. 150 Each"
    ]
  },
  {
    id: "aylle-13",
    name: "Trendy Brown Deal",
    category: "deals",
    price: 999,
    originalPrice: 1450,
    discount: "31% OFF",
    rating: 5.0,
    reviewsCount: 8,
    soldCount: 11,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/trendy-brown-deal.jpg",
    secondaryImage: "assets/images/trendy-brown-deal.jpg",
    description: "Our best seller deal for brown lovers! A curated 5-piece brown lip kit featuring Ultimate Lip Liner, Flormar Matte Lipstick Pencil (No. 410), Chocolate Liquid Lip Gloss, Bronzy Brown Lip Crayon, and Cute Teddy Bear Mousse Lipstick.",
    shades: [
      { name: "5-Piece Brown Lovers Deal", hex: "#6B3328" }
    ],
    features: [
      "Our Best Seller Deal for Brown Lovers",
      "5 Full-Size Brown Lip Essentials",
      "Matte, Gloss & Velvet Finishes",
      "Complete Bundle at Rs. 999"
    ]
  },
  {
    id: "aylle-14",
    name: "Stainless Steel Rimeston Bracelet",
    category: "jewelry",
    price: 699,
    originalPrice: 950,
    discount: "26% OFF",
    rating: 4.9,
    reviewsCount: 5,
    soldCount: 6,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/stainless-steel-rimeston-bracelet.jpg",
    secondaryImage: "assets/images/stainless-steel-rimeston-bracelet.jpg",
    description: "Delicate luxury Stainless Steel Rimeston Bracelet studded with shimmering floral/clover rhinestone links. Anti-tarnish, waterproof, and crafted for an effortless everyday sparkle.",
    shades: [
      { name: "Silver & Crystal Clover", hex: "#C8CED8" }
    ],
    features: [
      "100% Stainless Steel Quality",
      "Sparkling Floral Rhinestone Links",
      "Anti-Tarnish & Skin-Friendly",
      "Elegant Everyday & Party Bracelet"
    ]
  },
  {
    id: "aylle-15",
    name: "Pinterest Pendants (Starting from Rs. 450)",
    category: "jewelry",
    price: 450,
    originalPrice: 650,
    discount: "31% OFF",
    rating: 5.0,
    reviewsCount: 8,
    soldCount: 10,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/pinterest-pendants.jpg",
    secondaryImage: "assets/images/pinterest-pendants.jpg",
    description: "Trendy Pinterest-aesthetic dainty pendants crafted from premium stainless steel with colour guarantee! Choose from open hearts, swan crystals, bows, roses, and butterfly designs — starting from Rs. 450.",
    shades: [
      { name: "Gold Heart / Bow / Rose", hex: "#D4AF37" },
      { name: "Silver Heart / Pink Swan", hex: "#D1D5DB" },
      { name: "Purple Butterfly", hex: "#A855F7" },
      { name: "Triple Black Butterfly", hex: "#1F2937" }
    ],
    features: [
      "Stainless Steel with Colour Guarantee",
      "Starting from Rs. 450",
      "Pinterest Aesthetic Dainty Designs",
      "Waterproof & Anti-Tarnish Finish"
    ]
  },
  {
    id: "aylle-16",
    name: "Nude Brown Lipcombo",
    category: "lipsticks",
    price: 250,
    originalPrice: 380,
    discount: "34% OFF",
    rating: 4.9,
    reviewsCount: 6,
    soldCount: 9,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/nude-brown-lipcombo.jpg",
    secondaryImage: "assets/images/nude-brown-lipcombo.jpg",
    description: "Perfect 2-in-1 Nude Brown Lipcombo featuring a richly pigmented Ultimate Lip Liner paired with a Soft Velvet Matte Lip Gloss. Ideal everyday chocolate-nude shade combo at Rs. 250 each.",
    shades: [
      { name: "Nude Brown Liner & Gloss", hex: "#8E5B4B" }
    ],
    features: [
      "2-in-1 Lip Liner + Velvet Gloss Combo",
      "Creamy & Pigmented Nude Brown Tone",
      "Smooth Matte Velvet Finish",
      "Rs. 250 Each"
    ]
  },
  {
    id: "aylle-17",
    name: "Stainless Steel Clover Handcuff (White & Crystal)",
    category: "jewelry",
    price: 650,
    originalPrice: 900,
    discount: "28% OFF",
    rating: 4.9,
    reviewsCount: 7,
    soldCount: 9,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/stainless-steel-clover-handcuff-white.jpg",
    secondaryImage: "assets/images/stainless-steel-clover-handcuff-white.jpg",
    description: "Luxury stainless steel open handcuff bracelet featuring alternating white enamel and sparkling crystal clover motifs in a rich gold finish. Anti-tarnish, waterproof, and Rs. 650 each.",
    shades: [
      { name: "White & Crystal Gold", hex: "#F5F5F0" }
    ],
    features: [
      "100% Stainless Steel Anti-Tarnish",
      "White Enamel & Crystal Clovers",
      "Sleek Gold Finish",
      "Rs. 650 Each"
    ]
  },
  {
    id: "aylle-18",
    name: "Stainless Steel Clover Handcuff (Gold Crystal)",
    category: "jewelry",
    price: 650,
    originalPrice: 900,
    discount: "28% OFF",
    rating: 4.9,
    reviewsCount: 5,
    soldCount: 6,
    isBestSeller: false,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/stainless-steel-clover-handcuff-gold.jpg",
    secondaryImage: "assets/images/stainless-steel-clover-handcuff-gold.jpg",
    description: "Minimalist yet gleaming stainless steel clover handcuff bracelet crafted in gold with centered crystal stones in every clover. Non-tarnish, skin-friendly, and Rs. 650 each.",
    shades: [
      { name: "All-Gold Crystal Clover", hex: "#D4AF37" }
    ],
    features: [
      "100% Stainless Steel Quality",
      "Center Crystal Stone Clovers",
      "Waterproof & Colour Guarantee",
      "Rs. 650 Each"
    ]
  },
  {
    id: "aylle-19",
    name: "Stainless Steel Clover Handcuff (Black Double Band)",
    category: "jewelry",
    price: 650,
    originalPrice: 900,
    discount: "28% OFF",
    rating: 5.0,
    reviewsCount: 8,
    soldCount: 11,
    isBestSeller: true,
    isNew: true,
    isFlashSale: true,
    image: "assets/images/stainless-steel-clover-handcuff-black.jpg",
    secondaryImage: "assets/images/stainless-steel-clover-handcuff-black.jpg",
    description: "Statement double-band gold stainless steel handcuff featuring a bold black enamel center clover flanked by mini clovers. Anti-tarnish, durable, and Rs. 650 each.",
    shades: [
      { name: "Black Clover & Gold", hex: "#1A1A1A" }
    ],
    features: [
      "Double-Band Stainless Steel Cuff",
      "Bold Black Enamel Clover Design",
      "Anti-Tarnish & Rust Resistant",
      "Rs. 650 Each"
    ]
  }
];

// Promotional Coupons
const PROMO_COUPONS = {
  "AYLLE10": { discountPercent: 10, minOrder: 500, description: "10% Off on orders above Rs. 500" },
  "ALLY10": { discountPercent: 10, minOrder: 500, description: "10% Off on orders above Rs. 500" },
  "WELCOME15": { discountPercent: 15, minOrder: 1000, description: "15% Welcome Discount for New Customers" },
  "GLAM20": { discountPercent: 20, minOrder: 2000, description: "20% Super Glam discount on bundle orders" }
};

// Customer Reviews Data
const TESTIMONIALS_DATA = [
  {
    name: "Ayesha Malik",
    city: "Lahore",
    rating: 5,
    date: "2 days ago",
    comment: "Black Floral Handchain bohot khoobsurat ha! Same jesa picture me tha wesa hi aya. Finishing bohot pyari hai aur delivery sirf 2 din me mil gayi.",
    product: "Black Floral Handchain"
  },
  {
    name: "Fatima Noor",
    city: "Karachi",
    rating: 5,
    date: "4 days ago",
    comment: "Luxury handmade pressons meri wedding function k liye perfect rahe! 3D flowers aur pearls ki quality top notch ha. Highly recommended!",
    product: "Luxury Handmade Press-On Nails"
  },
  {
    name: "Zainab Khan",
    city: "Islamabad",
    rating: 5,
    date: "1 week ago",
    comment: "Silver Bow earrings and Blossom 3-pair set bohot cute hain! Quality bohat achi hai aur price bhi reasonable hai.",
    product: "Silver Bow & Blossom Earring Set"
  },
  {
    name: "Hina Riaz",
    city: "Rawalpindi",
    rating: 5,
    date: "3 days ago",
    comment: "Customized 21 products deal mangwai thi, pure Rs. 2800 me itna sara makeup mil gaya! Saari items 100% original aur zabardast hain.",
    product: "Customized Reseller Deal (21 Products)"
  }
];
