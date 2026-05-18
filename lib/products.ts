import { Product, Review } from "./types";

export const products: Product[] = [
  {
    id: "tote-bag-1",
    name: "Botanical Dream Tote Bag",
    category: "Tote Bags",
    price: 849,
    originalPrice: 1099,
    description: "Hand-painted botanical tote bag with vibrant floral patterns",
    longDescription:
      "Each tote bag is a wearable work of art, hand-painted with intricate botanical patterns using fabric-safe paints. The colours are heat-set to ensure lasting vibrancy through repeated washing. Made from 100% natural cotton canvas, this bag is both beautiful and functional — perfect for markets, beaches, or everyday errands.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&q=80",
    ],
    tags: ["Handpainted", "Eco-friendly", "Cotton"],
    inStock: true,
    isBestseller: true,
    customizable: true,
    rating: 4.9,
    reviews: 38,
  },
  {
    id: "tote-bag-2",
    name: "Mandala Art Tote Bag",
    category: "Tote Bags",
    price: 799,
    description: "Intricate mandala design hand-painted on premium canvas",
    longDescription:
      "A meditation in art — this tote bag features a meticulously hand-drawn mandala pattern that radiates symmetry and calm. Each bag takes 3-4 hours to complete. The mandala is painted using specialized fabric paint in rich terracotta and gold tones, sealed for durability.",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&q=80",
    ],
    tags: ["Mandala", "Handpainted", "Cotton"],
    inStock: true,
    isNew: true,
    customizable: true,
    rating: 4.8,
    reviews: 22,
  },
  {
    id: "bookmark-1",
    name: "Watercolour Floral Bookmarks",
    category: "Bookmarks",
    price: 199,
    description: "Set of 4 handcrafted watercolour bookmarks",
    longDescription:
      "A set of four beautifully painted watercolour bookmarks, each featuring delicate floral illustrations. Made on 300gsm cold-press watercolour paper, laminated for protection, and finished with a golden tassel. These make every reading session a little more magical.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&auto=format&q=80",
    ],
    tags: ["Watercolour", "Set of 4", "Laminated"],
    inStock: true,
    isBestseller: true,
    customizable: false,
    rating: 5.0,
    reviews: 56,
  },
  {
    id: "bookmark-2",
    name: "Pressed Flower Bookmarks",
    category: "Bookmarks",
    price: 249,
    description: "Real pressed flowers encased in resin bookmarks",
    longDescription:
      "Each bookmark features real pressed flowers carefully preserved in crystal-clear resin. No two bookmarks are alike — the natural variation in the flowers makes each one unique. Lightweight, durable, and utterly beautiful.",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&q=80",
    ],
    tags: ["Resin", "Pressed Flowers", "Unique"],
    inStock: true,
    isNew: true,
    customizable: false,
    rating: 4.9,
    reviews: 31,
  },
  {
    id: "greeting-card-1",
    name: "Handpainted Birthday Card",
    category: "Greeting Cards",
    price: 299,
    description: "Watercolour birthday card with gold lettering, made with love",
    longDescription:
      "A truly one-of-a-kind birthday card, hand-painted in watercolour with gold calligraphy lettering. Comes with a matching envelope. Because some moments deserve more than a printed card — they deserve something made with heart.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&q=80",
    ],
    tags: ["Watercolour", "Gold Lettering", "Personalised"],
    inStock: true,
    isBestseller: true,
    customizable: true,
    rating: 5.0,
    reviews: 74,
  },
  {
    id: "greeting-card-2",
    name: "Floral Wedding Card",
    category: "Greeting Cards",
    price: 349,
    description: "Luxurious hand-painted wedding card with floral wreath design",
    longDescription:
      "Celebrate love with this exquisite hand-painted wedding card. A delicate floral wreath frames the heartfelt message, painted in soft blush, ivory, and gold. Personalise it with the couple's names for a truly special keepsake.",
    image:
      "https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=600&auto=format&q=80",
    ],
    tags: ["Wedding", "Floral", "Personalised"],
    inStock: true,
    customizable: true,
    rating: 4.9,
    reviews: 29,
  },
  {
    id: "stone-art-1",
    name: "Mandala Painted River Stone",
    category: "Stone Art",
    price: 549,
    description: "Hand-painted mandala on natural river stone — a meditative art piece",
    longDescription:
      "Smooth natural river stones become canvases for intricate mandala art. Each stone is hand-selected for its perfect shape, then painted with fine-tipped brushes in rich earthy tones. These pieces bring a grounding, meditative energy to any space — perfect as a paperweight, shelf decoration, or thoughtful gift.",
    image:
      "https://images.unsplash.com/photo-1549740425-5e9ed4d8cd34?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1549740425-5e9ed4d8cd34?w=600&auto=format&q=80",
    ],
    tags: ["Stone", "Mandala", "Meditative"],
    inStock: true,
    isBestseller: true,
    customizable: true,
    rating: 4.8,
    reviews: 43,
  },
  {
    id: "stone-art-2",
    name: "Painted Story Pebbles Set",
    category: "Stone Art",
    price: 699,
    description: "Set of 5 hand-painted pebbles with whimsical nature scenes",
    longDescription:
      "A magical set of five hand-painted pebbles, each telling a different story — a moonlit forest, a blooming garden, a stormy sea. These make wonderful home decorations or a unique way to inspire storytelling for children.",
    image:
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600&auto=format&q=80",
    ],
    tags: ["Set of 5", "Whimsical", "Gift"],
    inStock: true,
    isNew: true,
    customizable: false,
    rating: 4.9,
    reviews: 17,
  },
  {
    id: "fridge-magnet-1",
    name: "3D Resin Floral Fridge Magnets",
    category: "Fridge Magnets",
    price: 399,
    description: "Set of 3 handmade 3D resin magnets with real dried flowers",
    longDescription:
      "These charming 3D resin fridge magnets encase real dried flowers in crystal-clear resin, creating tiny windows into a miniature garden. Each set contains 3 unique magnets with strong neodymium magnets embedded. Add a touch of botanical beauty to your kitchen, office, or any magnetic surface.",
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&q=80",
    ],
    tags: ["Resin", "Dried Flowers", "Set of 3"],
    inStock: true,
    isBestseller: true,
    customizable: false,
    rating: 4.9,
    reviews: 62,
  },
  {
    id: "fridge-magnet-2",
    name: "Handpainted Miniature Art Magnets",
    category: "Fridge Magnets",
    price: 449,
    description: "Set of 4 tiny hand-painted landscape magnets",
    longDescription:
      "Miniature masterpieces for your refrigerator! Each magnet is hand-painted with a tiny landscape — rolling hills, sunsets, ocean waves, and mountain peaks. The detail in each tiny painting is remarkable. Set of 4, each approximately 4cm x 4cm, with strong magnet backing.",
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&q=80",
    ],
    tags: ["Miniature", "Landscape", "Set of 4"],
    inStock: true,
    customizable: true,
    rating: 4.7,
    reviews: 28,
  },
  {
    id: "spotify-plaque-1",
    name: "Personalised Spotify Song Plaque",
    category: "Spotify Plaques",
    price: 1299,
    originalPrice: 1599,
    description: "Custom Spotify plaque with your favourite song on premium canvas",
    longDescription:
      "Turn your favourite song into a piece of art! This personalised Spotify plaque features the album artwork, song title, artist name, and a scannable Spotify code — so anyone who sees it can listen to the song. Printed on premium canvas with hand-painted decorative border by Pradnya. A perfect anniversary, birthday, or 'just because' gift.",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&auto=format&q=80",
    ],
    tags: ["Personalised", "Music", "Gift", "Canvas"],
    inStock: true,
    isBestseller: true,
    customizable: true,
    rating: 5.0,
    reviews: 89,
  },
  {
    id: "spotify-plaque-2",
    name: "Spotify Plaque with Watercolour Art",
    category: "Spotify Plaques",
    price: 1499,
    description: "Premium Spotify plaque with hand-painted watercolour background",
    longDescription:
      "The ultimate music-meets-art gift. Your chosen song's details are set against a bespoke hand-painted watercolour background — painted just for you, matching the mood of the song. Includes a scannable Spotify code. Every piece is signed by Pradnya.",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&q=80",
    ],
    tags: ["Watercolour", "Luxury", "Personalised"],
    inStock: true,
    isNew: true,
    customizable: true,
    rating: 5.0,
    reviews: 34,
  },
];

export const categories = [
  "All",
  "Tote Bags",
  "Bookmarks",
  "Greeting Cards",
  "Stone Art",
  "Fridge Magnets",
  "Spotify Plaques",
];

export const testimonials: Review[] = [
  {
    id: "1",
    name: "Sneha Kulkarni",
    rating: 5,
    comment:
      "I ordered the Spotify plaque for my husband's anniversary and he cried happy tears. Pradnya painted the most beautiful watercolour background that matched our wedding song perfectly. The quality is outstanding.",
    product: "Spotify Plaque with Watercolour Art",
    date: "2025-01-15",
    avatar: "SK",
  },
  {
    id: "2",
    name: "Rohan Mehta",
    rating: 5,
    comment:
      "The mandala stone art is absolutely stunning. I use it as a paperweight on my desk and everyone who visits comments on it. You can tell so much love and effort goes into each piece.",
    product: "Mandala Painted River Stone",
    date: "2025-02-03",
    avatar: "RM",
  },
  {
    id: "3",
    name: "Ananya Sharma",
    rating: 5,
    comment:
      "Bought the botanical tote bag and got SO many compliments. The painting is incredibly detailed and hasn't faded at all after multiple washes. Worth every rupee!",
    product: "Botanical Dream Tote Bag",
    date: "2025-03-20",
    avatar: "AS",
  },
  {
    id: "4",
    name: "Priya Joshi",
    rating: 5,
    comment:
      "The custom birthday card made my mother cry. Pradnya incorporated little details I mentioned about her and created something truly personal. This is not just art, it's a memory.",
    product: "Handpainted Birthday Card",
    date: "2025-04-01",
    avatar: "PJ",
  },
  {
    id: "5",
    name: "Vikram Nair",
    rating: 5,
    comment:
      "The resin fridge magnets with dried flowers are so delicate and beautiful. Great packaging, fast delivery, and the magnets are stronger than I expected. My wife loves them.",
    product: "3D Resin Floral Fridge Magnets",
    date: "2025-04-18",
    avatar: "VN",
  },
  {
    id: "6",
    name: "Deepika Rao",
    rating: 5,
    comment:
      "I commissioned a custom tote bag with my family's favourite flowers and it came out better than I imagined. Pradnya is so talented and communicative throughout the process.",
    product: "Custom Order",
    date: "2025-05-02",
    avatar: "DR",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products;
  return products.filter((p) => p.category === category);
}
