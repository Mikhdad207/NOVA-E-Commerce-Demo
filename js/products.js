/* ============================================================
   NOVAÉ — Product Catalogue Data
   ------------------------------------------------------------
   All products are fictional. Images are AI-generated
   placeholders created for this portfolio demo.
   ============================================================ */

const PRODUCTS = [
  {
    id: "aurelle-wool-coat",
    name: "Aurelle Wool Coat",
    category: "Outerwear",
    price: 289,
    shortDesc: "An oversized double-breasted coat in brushed camel wool.",
    longDesc:
      "Cut generously through the body, the Aurelle coat is tailored from a brushed camel wool blend with a soft, brushed hand-feel. Peak lapels, horn-effect buttons and a full satin lining make it the coat you reach for every day from October through April. Layer it over chunky knitwear or tailoring — the silhouette is designed to accommodate both.",
    images: ["assets/images/p01.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Camel", hex: "#b18a5e" },
      { name: "Charcoal", hex: "#3a3a3a" }
    ],
    badge: "New Season",
    featured: true
  },
  {
    id: "sienne-slip-dress",
    name: "Sienne Slip Dress",
    category: "Dresses",
    price: 159,
    shortDesc: "A bias-cut slip dress in washed champagne silk.",
    longDesc:
      "The Sienne is cut on the bias so it skims rather than clings, falling to a fluid midi length. Adjustable straps and a delicate V-neckline keep the line clean. Wear it alone in summer or under the Aurelle coat when the temperature drops — it was designed to do both.",
    images: ["assets/images/p02.jpg"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#e3d3b8" },
      { name: "Espresso", hex: "#4b352a" }
    ],
    badge: "Bestseller",
    featured: true
  },
  {
    id: "marlowe-knit-sweater",
    name: "Marlowe Knit Sweater",
    category: "Knitwear",
    price: 129,
    shortDesc: "A chunky cable-knit sweater in undyed merino wool.",
    longDesc:
      "Knitted from undyed merino wool, the Marlowe has a generous, drop-shoulder fit and a raised collar you can fold or scrunch. The cable pattern is knitted — not printed — so the texture is as good in the hand as it is in photographs. Slightly cropped to sit at the top of high-waisted trousers.",
    images: ["assets/images/p03.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#efe7da" },
      { name: "Oat", hex: "#cdbfa8" }
    ],
    badge: null,
    featured: true
  },
  {
    id: "celine-wide-trousers",
    name: "Céline Wide Trousers",
    category: "Tailoring",
    price: 145,
    shortDesc: "High-waisted wide-leg trousers with a pressed crease.",
    longDesc:
      "Our signature trouser: high-waisted, wide through the leg, and finished with a sharp pressed crease that holds its line wash after wash. The wool-blend twill drapes cleanly and resists creasing, making the Céline as practical for travel as it is polished for the office.",
    images: ["assets/images/p04.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Taupe", hex: "#a2917c" }
    ],
    badge: null,
    featured: false
  },
  {
    id: "vesper-silk-blouse",
    name: "Vesper Silk Blouse",
    category: "Tops",
    price: 119,
    shortDesc: "A relaxed silk blouse with mother-of-pearl buttons.",
    longDesc:
      "The Vesper is the blouse equivalent of a deep breath — relaxed through the body with a soft, open collar and mother-of-pearl buttons. The sandwashed silk has a matte finish that looks considered rather than precious, and it tucks as beautifully as it drapes loose.",
    images: ["assets/images/p05.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#f2ede3" },
      { name: "Sage", hex: "#a9b09a" }
    ],
    badge: null,
    featured: false
  },
  {
    id: "noa-denim-jacket",
    name: "Noa Denim Jacket",
    category: "Outerwear",
    price: 175,
    shortDesc: "A boxy ecru denim jacket with contrast stitching.",
    longDesc:
      "A fresh take on the classic trucker, the Noa is cut boxy and slightly cropped from rigid ecru denim that softens beautifully with wear. Tonal contrast stitching, oversized patch pockets and engraved buttons give it a quiet workwear character that pairs with everything from slip dresses to tailoring.",
    images: ["assets/images/p06.jpg"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ecru", hex: "#e6ddcc" },
      { name: "Indigo", hex: "#3c4a5e" }
    ],
    badge: "New Season",
    featured: false
  },
  {
    id: "elan-leather-tote",
    name: "Élan Leather Tote",
    category: "Accessories",
    price: 210,
    shortDesc: "A structured tote in vegetable-tanned leather.",
    longDesc:
      "The Élan tote is cut from vegetable-tanned leather that develops a rich patina over time. Unlined and hand-finished, it holds a 14-inch laptop, a paperback and everything in between. The interior slip pocket keeps keys and cards exactly where you left them.",
    images: ["assets/images/p07.jpg"],
    sizes: ["One Size"],
    colors: [
      { name: "Cognac", hex: "#8a5a33" },
      { name: "Black", hex: "#1c1a18" }
    ],
    badge: "Bestseller",
    featured: true
  },
  {
    id: "rivage-linen-shirt",
    name: "Rivage Linen Shirt",
    category: "Tops",
    price: 95,
    shortDesc: "A breezy linen shirt garment-washed for softness.",
    longDesc:
      "Woven from European flax and garment-washed for a lived-in softness, the Rivage is the shirt of long lunches and late summers. The relaxed collar sits open without collapsing, and the fabric only gets better — softer, lighter, more yours — with every wash.",
    images: ["assets/images/p08.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sand", hex: "#d8c9ae" },
      { name: "White", hex: "#f7f5f0" }
    ],
    badge: null,
    featured: false
  },
  {
    id: "solene-pleated-skirt",
    name: "Solène Pleated Skirt",
    category: "Skirts",
    price: 135,
    shortDesc: "A midi skirt with knife pleats that move as you do.",
    longDesc:
      "The Solène is built around movement: fine knife pleats that open with every step and fall back into a clean column when you stand still. The satin-back crepe has enough weight to drape without clinging, and the elasticated back waist keeps it comfortable from desk to dinner.",
    images: ["assets/images/p09.jpg"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Taupe", hex: "#a2917c" },
      { name: "Black", hex: "#1c1a18" }
    ],
    badge: null,
    featured: false
  },
  {
    id: "ondine-cashmere-scarf",
    name: "Ondine Cashmere Scarf",
    category: "Accessories",
    price: 79,
    shortDesc: "An oversized scarf in Grade-A Mongolian cashmere.",
    longDesc:
      "Woven from Grade-A Mongolian cashmere, the Ondine is generously oversized — part scarf, part wrap, part travel blanket. The twill weave gives it a subtle texture and a natural drape, and the fringed ends are twisted by hand. The kind of piece that gets borrowed and never returned.",
    images: ["assets/images/p10.jpg"],
    sizes: ["One Size"],
    colors: [
      { name: "Oatmeal", hex: "#d3c6b0" },
      { name: "Rust", hex: "#a9603c" }
    ],
    badge: null,
    featured: false
  },
  {
    id: "cassis-evening-gown",
    name: "Cassis Evening Gown",
    category: "Dresses",
    price: 329,
    shortDesc: "A floor-length satin gown with a draped neckline.",
    longDesc:
      "The Cassis is our idea of eveningwear: fluid espresso satin, a softly draped cowl neckline and a floor-skimming hem that pools just slightly. The bodice is boned lightly for structure without restriction. It asks for nothing more than bare shoulders and good lighting.",
    images: ["assets/images/p11.jpg"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Espresso", hex: "#4b352a" },
      { name: "Onyx", hex: "#22201e" }
    ],
    badge: "Limited",
    featured: true
  },
  {
    id: "tailleur-cropped-blazer",
    name: "Tailleur Cropped Blazer",
    category: "Tailoring",
    price: 198,
    shortDesc: "A cropped blazer with strong, sculpted shoulders.",
    longDesc:
      "The Tailleur rebalances the classic blazer: sculpted shoulders, a nipped waist and a cropped length that sits perfectly over high-waisted trousers and skirts. Fully canvassed and half-lined in satin, it holds its architecture all day without ever feeling stiff.",
    images: ["assets/images/p12.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Taupe", hex: "#a2917c" },
      { name: "Black", hex: "#1c1a18" }
    ],
    badge: "New Season",
    featured: false
  }
];
