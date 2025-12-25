import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Product } from "@/lib/products";
import { Link } from "wouter";

export function ProductCard({ product }: { product: Product }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/product/${product.id}`}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative group cursor-pointer w-full aspect-[3/4] perspective-1000"
      >
        <div
          className="absolute inset-0 bg-cover bg-center rounded-sm transition-all duration-500 ease-out group-hover:shadow-2xl group-hover:shadow-white/10"
          style={{
            backgroundImage: `url(${product.image})`,
            transform: "translateZ(0px)",
          }}
        >
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        <div
          className="absolute bottom-0 left-0 p-6 w-full transform translate-z-20 transition-all duration-500 group-hover:translate-y-[-10px]"
          style={{ transform: "translateZ(30px)" }}
        >
          <h3 className="text-xl font-serif font-medium text-white mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {product.name}
          </h3>
          <p className="text-sm font-light text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
