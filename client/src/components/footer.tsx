import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      {/* Main Footer Content */}
      <div className="py-20 px-6 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold">LUXE</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Redefining modern luxury with timeless design and uncompromising quality since 2015.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 transition-all text-white/50 hover:text-white">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 transition-all text-white/50 hover:text-white">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 transition-all text-white/50 hover:text-white">
                <Twitter size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 transition-all text-white/50 hover:text-white">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/80">Shop</h4>
            <div className="flex flex-col space-y-3 text-sm text-white/50">
              <Link href="/men" className="hover:text-white transition-colors cursor-pointer">Men Collection</Link>
              <Link href="/women" className="hover:text-white transition-colors cursor-pointer">Women Collection</Link>
              <Link href="/accessories" className="hover:text-white transition-colors cursor-pointer">Accessories</Link>
              <Link href="/collections" className="hover:text-white transition-colors cursor-pointer">All Collections</Link>
              <a href="#" className="hover:text-white transition-colors">New Arrivals</a>
              <a href="#" className="hover:text-white transition-colors">Sale</a>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/80">Support</h4>
            <div className="flex flex-col space-y-3 text-sm text-white/50">
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
              <a href="#" className="hover:text-white transition-colors">Shipping & Delivery</a>
              <a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a>
              <a href="#" className="hover:text-white transition-colors">Size Guide</a>
              <a href="#" className="hover:text-white transition-colors">Care Instructions</a>
              <a href="#" className="hover:text-white transition-colors">Track Order</a>
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/80">About</h4>
            <div className="flex flex-col space-y-3 text-sm text-white/50">
              <a href="#" className="hover:text-white transition-colors">Our Story</a>
              <a href="#" className="hover:text-white transition-colors">Craftsmanship</a>
              <a href="#" className="hover:text-white transition-colors">Sustainability</a>
              <a href="#" className="hover:text-white transition-colors">Press</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
              <a href="#" className="hover:text-white transition-colors">Brand Ambassador</a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/80">Legal</h4>
            <div className="flex flex-col space-y-3 text-sm text-white/50">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
              <a href="#" className="hover:text-white transition-colors">Returns Policy</a>
              <a href="#" className="hover:text-white transition-colors">Warranty</a>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-12 border-y border-white/10">
          <div className="max-w-md">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-white/80">Stay Updated</h4>
            <p className="text-sm text-white/50 mb-4">Subscribe to receive exclusive offers and early access to new collections.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/5 border border-white/20 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/40 transition-colors"
              />
              <button className="px-6 py-2 bg-white text-black text-sm font-bold hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="py-8 px-6 container mx-auto border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">© 2024 LUXE. All rights reserved.</p>
          
          <div className="flex items-center gap-8 text-xs text-white/40">
            <span>Free Shipping on Orders Over $500</span>
            <span>•</span>
            <span>30-Day Returns</span>
            <span>•</span>
            <span>Secure Checkout</span>
          </div>

          <div className="flex gap-4 text-xs text-white/40">
            <span>SSL Secured</span>
            <span>•</span>
            <span>Worldwide Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
