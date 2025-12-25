import { useParams } from "wouter";
import { products } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";
import { motion } from "framer-motion";

export function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!product) return <div className="text-white pt-32 text-center">Product not found</div>;

  const sizes = ["XS", "S", "M", "L", "XL"];

  return (
    <div className="pt-32 pb-20 px-6 container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="aspect-[3/4] bg-neutral-900 overflow-hidden relative group"
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </motion.div>

        {/* Product Details */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="sticky top-32"
        >
          <span className="text-sm uppercase tracking-widest text-white/50">{product.category}</span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mt-4 mb-6">{product.name}</h1>
          <p className="text-2xl font-light text-white mb-8">${product.price.toLocaleString()}</p>
          
          <p className="text-white/70 leading-relaxed mb-12 font-light max-w-md">
            {product.description}
          </p>

          <div className="space-y-8">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/50 mb-4">Select Size</label>
              <div className="flex gap-4">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border flex items-center justify-center transition-all ${
                      selectedSize === size 
                        ? "bg-white text-black border-white" 
                        : "border-white/20 text-white/50 hover:border-white hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => selectedSize && addToCart(product, selectedSize)}
              disabled={!selectedSize}
              className={`w-full py-5 text-sm uppercase tracking-widest transition-all duration-300 ${
                selectedSize 
                  ? "bg-white text-black hover:bg-neutral-200" 
                  : "bg-neutral-900 text-neutral-600 cursor-not-allowed"
              }`}
            >
              {selectedSize ? "Add to Cart" : "Select a Size"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
