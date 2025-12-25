import heroBg from "@assets/generated_images/luxury_fashion_clothing_brand_dark_hero_aesthetic.png";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Hero3D } from "@/components/hero-3d";

export function Home() {
  return (
    <div className="bg-black">
      {/* Hero Section with 3D Effects */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <Hero3D backgroundImage={heroBg} />

        {/* Hero Content */}
        <div className="absolute inset-0 z-30 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.h1 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-6xl md:text-9xl font-serif font-bold text-white mb-6 tracking-tighter drop-shadow-2xl"
            >
              AESTHETIC
            </motion.h1>
            <motion.p
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
               className="text-lg md:text-xl font-light text-white/90 tracking-[0.2em] uppercase drop-shadow-lg"
            >
              The New Standard of Luxury
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-12"
            >
              <Link href="/collections" className="inline-block px-8 py-3 border border-white/50 text-white uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300 cursor-pointer backdrop-blur-sm bg-white/5">
                Discover Collection
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-32 px-6 container mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white">Latest Arrivals</h2>
          <Link href="/collections" className="text-white/60 hover:text-white border-b border-white/20 pb-1 uppercase text-xs tracking-widest transition-colors cursor-pointer">
             View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Vision / Parallax Section */}
      <section className="py-32 bg-white text-black overflow-hidden relative">
         <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
                Crafted for the <br/>
                <span className="italic">Obsessed.</span>
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed opacity-80 max-w-md">
                We believe that true luxury lies in the details that others overlook. Every stitch, every seam, every silhouette is a testament to our dedication to perfection.
              </p>
            </div>
            <div className="relative h-[600px] w-full overflow-hidden rounded-lg">
               <motion.div 
                 whileInView={{ scale: 1.1 }} 
                 transition={{ duration: 1.5, ease: "easeOut" }}
                 className="w-full h-full bg-cover bg-center"
                 style={{ backgroundImage: `url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2670&auto=format&fit=crop)` }}
               />
            </div>
         </div>
      </section>
    </div>
  );
}
