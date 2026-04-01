"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface HeroProps {
  onCelebrate: () => void;
}

export default function Hero({ onCelebrate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-20 pb-10">
      
      {/* Subtle Premium Ambient Orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: -50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-premium-plum rounded-full filter blur-[100px] opacity-40 animate-float"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose-900 rounded-full filter blur-[120px] opacity-30 animate-float"
        style={{ animationDelay: "2s" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 flex flex-col items-center max-w-5xl"
      >
        <motion.div 
           initial={{ opacity: 0 }} 
           animate={{ opacity: 1 }} 
           transition={{ delay: 0.8, duration: 2 }}
           className="mb-6 flex items-center justify-center space-x-2 text-premium-rose opacity-80"
        >
          <Sparkles size={16} />
          <span className="font-sans text-xs tracking-[0.4em] uppercase font-light">
            A celebration of you
          </span>
          <Sparkles size={16} />
        </motion.div>

        <h1 className="font-serif text-[11vw] md:text-[7vw] lg:text-8xl font-black leading-tight mb-6 tracking-wide flex flex-col items-center">
          <span className="text-glow bg-clip-text text-transparent bg-gradient-to-br from-premium-champagne via-premium-rose to-[#d4af37] pb-2 text-center">
            Happy Birthday, Jo.
          </span>
        </h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="font-sans text-lg md:text-2xl text-premium-rose/80 mb-16 font-light tracking-[0.15em] max-w-2xl leading-relaxed"
        >
          I love you more than words can express
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1.5 }}
          transition={{ delay: 1.8, duration: 0.8, type: "spring" }}
          whileHover={{ 
            scale: 1.05, 
            boxShadow: "0 0 30px rgba(241, 194, 187, 0.4)",
            borderColor: "rgba(241, 194, 187, 0.8)"
          }}
          whileTap={{ scale: 0.98 }}
          onClick={onCelebrate}
          className="group relative px-10 py-20 bg-black/40 backdrop-blur-md text-premium-champagne font-sans font-light tracking-[0.2em] rounded-full text-sm md:text-base border border-premium-rose/30 shadow-2xl transition-all duration-500 overflow-hidden"
        >
          {/* Subtle button inner glow on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-premium-rose/0 via-premium-rose/10 to-premium-rose/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <span className="relative z-10 flex items-center gap-3 py-6">
           Evide click chyy chakkara 💖
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
