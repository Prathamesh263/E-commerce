export type Category = "Men" | "Women" | "Kids";
export type ProductType = "T-Shirt" | "Hoodie" | "Jacket" | "Pants" | "Accessories";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  type: ProductType;
  image: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviews: number;
  isPopular?: boolean;
  isNew?: boolean;
  isCustomizable?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Classic Premium Cotton T-Shirt",
    description: "Our signature heavyweight cotton t-shirt with a relaxed fit. Perfect for everyday wear or as a canvas for your custom designs.",
    price: 35,
    originalPrice: 45,
    category: "Men",
    type: "T-Shirt",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#1e3a8a" },
    ],
    rating: 4.8,
    reviews: 124,
    isPopular: true,
    isCustomizable: true,
  },
  {
    id: "p2",
    name: "Oversized Minimalist Hoodie",
    description: "An ultra-soft fleece hoodie featuring a dropped shoulder design and minimalist aesthetic. Stay warm while looking effortlessly styled.",
    price: 75,
    category: "Women",
    type: "Hoodie",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Heather Grey", hex: "#9ca3af" },
      { name: "Charcoal", hex: "#374151" },
      { name: "Rose", hex: "#fb7185" },
    ],
    rating: 4.9,
    reviews: 89,
    isPopular: true,
    isCustomizable: true,
  },
  {
    id: "p3",
    name: "Urban Explorer Cargo Pants",
    description: "Durable cotton twill cargo pants with multiple utility pockets and an adjustable waistband. Built for the modern adventurer.",
    price: 85,
    category: "Men",
    type: "Pants",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Olive", hex: "#4b5320" },
      { name: "Black", hex: "#000000" },
      { name: "Khaki", hex: "#f0e68c" },
    ],
    rating: 4.5,
    reviews: 42,
    isNew: true,
  },
  {
    id: "p4",
    name: "Cropped Denim Jacket",
    description: "A vintage-inspired denim jacket with a modern cropped silhouette. The perfect layering piece for any casual outfit.",
    price: 110,
    originalPrice: 130,
    category: "Women",
    type: "Jacket",
    image: "https://images.unsplash.com/photo-1571512595679-052cc2900ce3?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571512595679-052cc2900ce3?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Light Blue", hex: "#add8e6" },
      { name: "Washed Black", hex: "#2f4f4f" },
    ],
    rating: 4.7,
    reviews: 215,
    isPopular: true,
  },
  {
    id: "p5",
    name: "Kids' PLAY Graphic Tee",
    description: "Soft, breathable cotton tee perfect for active kids. Features fun, vibrant prints that won't fade after washing.",
    price: 25,
    category: "Kids",
    type: "T-Shirt",
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    colors: [
      { name: "Yellow", hex: "#ffd700" },
      { name: "Red", hex: "#ff0000" },
      { name: "Sky Blue", hex: "#87ceeb" },
    ],
    rating: 4.6,
    reviews: 56,
  },
  {
    id: "p6",
    name: "Premium Leather Biker Jacket",
    description: "An investment piece. 100% genuine leather biker jacket tailored for a sleek fit. Features silver-tone hardware and asymmetric zip.",
    price: 299,
    category: "Men",
    type: "Jacket",
    image: "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Brown", hex: "#8b4513" },
    ],
    rating: 4.9,
    reviews: 310,
    isPopular: true,
  },
  {
    id: "p7",
    name: "Essential Seamless Leggings",
    description: "High-waisted seamless leggings engineered for maximum comfort and flexibility during workouts or lounging.",
    price: 55,
    category: "Women",
    type: "Pants",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Dusty Blue", hex: "#5f9ea0" },
      { name: "Plum", hex: "#dda0dd" },
    ],
    rating: 4.8,
    reviews: 840,
    isPopular: true,
  },
  {
    id: "p8",
    name: "Heavyweight Boxy T-Shirt",
    description: "A trendy oversized, boxy fit t-shirt made from dense cotton. Structured draped look without compromising breathability.",
    price: 45,
    category: "Men",
    type: "T-Shirt",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Off White", hex: "#f8f8ff" },
      { name: "Washed Black", hex: "#2f4f4f" },
      { name: "Sage", hex: "#8f9779" },
    ],
    rating: 4.6,
    reviews: 77,
    isNew: true,
    isCustomizable: true,
  }
];

export const CATEGORIES = ["Men", "Women", "Kids"];
export const PRODUCT_TYPES = ["T-Shirt", "Hoodie", "Jacket", "Pants", "Accessories"];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return PRODUCTS.filter(p => p.isPopular).slice(0, limit);
}
