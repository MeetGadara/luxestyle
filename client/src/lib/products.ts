import luxuryCoat from "@assets/generated_images/luxury_black_coat_fashion_model.png";
import luxuryDress from "@assets/generated_images/luxury_silk_dress_fashion_model.png";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "men" | "women" | "accessories";
  description: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Obsidian Wool Overcoat",
    price: 1250,
    category: "men",
    image: luxuryCoat,
    description: "Hand-stitched Italian wool overcoat with a modern silhouette. Featuring hidden buttons and a silk lining for ultimate comfort and style.",
  },
  {
    id: "2",
    name: "Liquid Silk Evening Gown",
    price: 2400,
    category: "women",
    image: luxuryDress,
    description: "A masterpiece of drapery, this liquid silk gown flows like water. The silver sheen catches the light with every movement.",
  },
  {
    id: "3",
    name: "Carbon Fiber Weekender",
    price: 890,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2574&auto=format&fit=crop",
    description: "Ultra-lightweight carbon fiber travel bag with leather accents. Durable, stylish, and perfect for the modern traveler.",
  },
  {
    id: "4",
    name: "Midnight Velvet Blazer",
    price: 950,
    category: "men",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2671&auto=format&fit=crop",
    description: "Deep midnight blue velvet blazer. Structured shoulders and a slim fit make this the perfect evening statement piece.",
  },
  {
    id: "5",
    name: "Ethereal Chiffon Blouse",
    price: 680,
    category: "women",
    image: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=2670&auto=format&fit=crop",
    description: "Sheer chiffon blouse with delicate embroidery. Romantic and airy, perfect for layering or wearing on its own.",
  },
  {
    id: "6",
    name: "Platinum Chronograph",
    price: 15000,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=2588&auto=format&fit=crop",
    description: "Limited edition platinum chronograph watch. Swiss movement, sapphire crystal face, and a crocodile leather strap.",
  },
  {
    id: "7",
    name: "Cashmere Turtleneck",
    price: 520,
    category: "men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2670&auto=format&fit=crop",
    description: "Premium pure cashmere turtleneck in charcoal. Exceptionally soft and warm for the discerning gentleman.",
  },
  {
    id: "8",
    name: "Silk Maxi Wrap Dress",
    price: 1850,
    category: "women",
    image: "https://images.unsplash.com/photo-1595777707802-a9b5bf5a58b8?q=80&w=2670&auto=format&fit=crop",
    description: "Elegant wrap dress in premium silk. Timeless design with versatile styling options.",
  },
  {
    id: "9",
    name: "Italian Leather Loafers",
    price: 780,
    category: "men",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2672&auto=format&fit=crop",
    description: "Handcrafted Italian leather loafers with premium construction. Comfort meets sophistication.",
  },
  {
    id: "10",
    name: "Pearl Statement Necklace",
    price: 1200,
    category: "women",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=2670&auto=format&fit=crop",
    description: "Luxurious freshwater pearl necklace with gold clasp. An iconic piece for any collection.",
  },
  {
    id: "11",
    name: "Wool Trench Coat",
    price: 1450,
    category: "women",
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=2670&auto=format&fit=crop",
    description: "Classic wool trench coat with modern tailoring. Timeless elegance in every stitch.",
  },
  {
    id: "12",
    name: "Designer Leather Belt",
    price: 420,
    category: "men",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2670&auto=format&fit=crop",
    description: "Premium full-grain leather belt with brushed metal buckle. Essential luxury accessory.",
  },
  {
    id: "13",
    name: "Luxury Sunglasses",
    price: 650,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2670&auto=format&fit=crop",
    description: "Hand-crafted luxury sunglasses with UV protection and premium lenses.",
  },
  {
    id: "14",
    name: "Silk Pajama Set",
    price: 540,
    category: "women",
    image: "https://images.unsplash.com/photo-1555632238-0461cd1afe9e?q=80&w=2670&auto=format&fit=crop",
    description: "Premium silk pajama set. Luxurious comfort for the bedroom.",
  },
  {
    id: "15",
    name: "Black Leather Oxford",
    price: 890,
    category: "men",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2672&auto=format&fit=crop",
    description: "Polished black leather oxford shoes. Perfect for formal occasions and everyday elegance.",
  },
  {
    id: "16",
    name: "Designer Handbag",
    price: 1950,
    category: "women",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2670&auto=format&fit=crop",
    description: "Italian leather designer handbag with gold hardware. A timeless luxury investment.",
  },
  {
    id: "17",
    name: "Merino Wool Sweater",
    price: 380,
    category: "men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2670&auto=format&fit=crop",
    description: "Fine merino wool sweater in neutral tones. Breathable, temperature-regulating comfort.",
  },
  {
    id: "18",
    name: "Lace Bodysuit",
    price: 620,
    category: "women",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=2670&auto=format&fit=crop",
    description: "Elegant lace bodysuit for layering or standalone wear. Sophisticated and timeless.",
  },
  {
    id: "19",
    name: "Leather Briefcase",
    price: 1100,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2574&auto=format&fit=crop",
    description: "Premium leather briefcase for the modern professional. Elegant and functional.",
  },
  {
    id: "20",
    name: "Cashmere Scarf",
    price: 340,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=2670&auto=format&fit=crop",
    description: "Luxurious cashmere scarf in neutral shades. Essential for refined style.",
  },
];
