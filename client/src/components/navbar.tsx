import { Link, useLocation } from "wouter";
import { useCart } from "@/lib/cart-context";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { SearchBar } from "./search-bar";

export function Navbar() {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/men", label: "Men" },
    { href: "/women", label: "Women" },
    { href: "/accessories", label: "Accessories" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b",
        isScrolled 
          ? "glass py-4 border-white/10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl" 
          : "py-6 bg-transparent border-transparent"
      )}
    >
      <div className="container mx-auto px-6">
        {/* Main Navbar Row */}
        <div className="flex justify-between items-center">
          {/* Left: Mobile Menu Button + Desktop Links */}
          <div className="flex items-center gap-12">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex gap-12">
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="text-sm uppercase tracking-widest hover:text-white/70 transition-colors text-white font-light cursor-pointer"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Center: Logo */}
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-white cursor-pointer">
            LUXE
          </Link>

          {/* Right: Search + Cart */}
          <div className="flex items-center gap-6">
            <div className="hidden md:block">
              <SearchBar onClose={() => setMobileMenuOpen(false)} />
            </div>
            <Link href="/cart" className="relative group text-white cursor-pointer shrink-0">
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-white text-black text-[10px] flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full glass border-t border-white/10 p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-5 mt-2">
          <SearchBar onClose={() => setMobileMenuOpen(false)} />
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="text-lg uppercase tracking-widest text-white font-light cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
