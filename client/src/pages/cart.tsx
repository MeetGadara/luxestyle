import { useCart } from "@/lib/cart-context";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Trash2, Minus, Plus } from "lucide-react";

export function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const [, setLocation] = useLocation();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-white pt-20">
        <h1 className="text-4xl font-serif mb-6">Your Cart is Empty</h1>
        <Link href="/collections" className="px-8 py-3 bg-white text-black uppercase tracking-widest text-sm hover:bg-neutral-200 transition-colors cursor-pointer">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 container mx-auto text-white">
      <h1 className="text-5xl font-serif mb-12 text-center md:text-left">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {items.map((item) => (
            <motion.div 
              key={`${item.id}-${item.size}`}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="flex gap-6 border-b border-white/10 pb-8"
            >
              <div className="w-24 h-32 bg-neutral-900 shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-serif">{item.name}</h3>
                    <p className="text-lg">${item.price.toLocaleString()}</p>
                  </div>
                  <p className="text-sm text-white/50 mt-1">Size: {item.size}</p>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-4 border border-white/20 px-3 py-1">
                    <button 
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="text-white/50 hover:text-white"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-sm w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="text-white/50 hover:text-white"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id, item.size)}
                    className="text-white/40 hover:text-red-400 transition-colors flex items-center gap-2 text-sm uppercase tracking-wider"
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white/5 p-8 h-fit glass-card">
          <h2 className="text-2xl font-serif mb-8">Order Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-white/70">
              <span>Subtotal</span>
              <span>${total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-white/70">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-serif">
              <span>Total</span>
              <span>${total.toLocaleString()}</span>
            </div>
          </div>

          <button 
            onClick={() => setLocation("/checkout")}
            className="w-full py-4 bg-white text-black uppercase tracking-widest hover:bg-neutral-200 transition-colors font-bold"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
