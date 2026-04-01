"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface TapHeart {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function InteractiveHearts() {
  const [hearts, setHearts] = useState<TapHeart[]>([]);
  const colors = ["text-premium-rose", "text-premium-champagne", "text-pink-500", "text-purple-400"];

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      // Don't trigger on buttons or links to prevent interfering with UI
      if ((e.target as HTMLElement).closest('button, a')) return;
      
      const newHeart = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
      
      setHearts(prev => [...prev, newHeart]);
      
      // Remove heart after animation (2s)
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 2000);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      <AnimatePresence>
        {hearts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, scale: 0.5, x: heart.x - 24, y: heart.y - 24 }}
            animate={{ 
              opacity: [1, 1, 0], 
              scale: [0.5, 1.5, 2], 
              y: heart.y - 150 - (Math.random() * 50),
              x: heart.x - 24 + (Math.random() * 60 - 30) // slight drift
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`absolute ${heart.color} drop-shadow-lg`}
          >
            <Heart size={36} className="fill-current" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
