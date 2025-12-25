import { useState } from "react";
import { Search, X } from "lucide-react";
import { products, type Product } from "@/lib/products";
import { Link } from "wouter";

interface SearchBarProps {
  onClose?: () => void;
}

export function SearchBar({ onClose }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results: Product[] = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="relative w-full max-w-sm">
      <div className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-sm bg-white/5 hover:border-white/40 transition-colors glass">
        <Search size={16} className="text-white/50 shrink-0" />
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="bg-transparent text-white placeholder-white/40 text-sm outline-none flex-1"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
            className="text-white/40 hover:text-white transition-colors shrink-0"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && query && (
        <div className="absolute top-full right-0 mt-2 glass-card max-h-96 overflow-y-auto z-50 w-80 border border-white/10">
          {results.length > 0 ? (
            <div className="divide-y divide-white/10">
              {results.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <a
                    onClick={() => {
                      setQuery("");
                      setIsOpen(false);
                      onClose?.();
                    }}
                    className="flex gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-16 object-cover rounded-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-serif text-white truncate">{product.name}</h4>
                      <p className="text-xs text-white/50 capitalize">{product.category}</p>
                      <p className="text-sm font-light text-white mt-1">${product.price}</p>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-white/50 text-sm">No products found</p>
            </div>
          )}
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
