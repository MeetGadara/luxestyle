import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Hero3D({ backgroundImage }: { backgroundImage: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center perspective-1000"
      style={{ perspective: '1000px' }}
    >
      {/* Main Background with subtle parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        animate={{
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Elegant gradient overlay - minimal and refined */}
      <motion.div
        className="absolute inset-0 z-5"
        animate={{
          opacity: [0.4, 0.5, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(30, 30, 40, 0.2) 50%, rgba(0, 0, 0, 0.35) 100%)',
        }}
      />

      {/* Subtle light rays effect */}
      <motion.div
        className="absolute inset-0 z-5"
        style={{
          background: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)`,
        }}
        transition={{
          type: 'spring',
          damping: 50,
          stiffness: 100,
        }}
      />

      {/* Animated minimal shape - elegant and simple */}
      <motion.div
        className="absolute w-96 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
        style={{
          top: '35%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scaleX: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Second elegant line - perpendicular */}
      <motion.div
        className="absolute w-1 h-64 bg-gradient-to-b from-transparent via-white to-transparent opacity-15"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          opacity: [0.08, 0.25, 0.08],
          scaleY: [0.9, 1.1, 0.9],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />

      {/* Floating minimal particles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white opacity-20"
          animate={{
            y: [0, -100, 0],
            opacity: [0.1, 0.5, 0.1],
            x: Math.sin(i) * 50,
          }}
          transition={{
            duration: 7 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
          style={{
            top: `${30 + i * 20}%`,
            left: `${45 + (i - 1) * 15}%`,
          }}
        />
      ))}

      {/* Vignette effect for elegance */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.5)',
        }}
      />

      {/* Content layer */}
      <div className="relative z-20" />
    </div>
  );
}
