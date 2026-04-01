"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";

export default function LoveMessage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const fullText = "Jo, from the moment you came into my life, everything became brighter, softer, and more meaningful. You are not just my love, you are my peace, my happiness, and my forever. On your special day, I just want you to know how deeply I cherish you. Happy Birthday, my Jo. my baBy my ponn ummmahhh ✨";

  return (
    <section className="min-h-screen py-32 px-6 flex flex-col items-center justify-center relative overflow-hidden" ref={ref}>
      <motion.div 
        initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
        animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="glass-card max-w-4xl w-full p-8 md:p-16 lg:p-24 rounded-2xl z-20 text-center relative border border-white/5 shadow-2xl"
      >
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="mx-auto mb-10 flex cursor-default justify-center"
        >
          <Heart size={32} className="text-premium-rose stroke-1" fill="rgba(241,194,187,0.2)" />
        </motion.div>
        
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-premium-champagne to-premium-rose/50 mb-12 tracking-wide uppercase">
          A Note for Jo
        </h2>
        
        <p className="font-sans text-lg md:text-2xl text-premium-champagne/90 leading-loose font-light tracking-[0.05em] text-justify md:text-center">
          {fullText.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.04, duration: 0.2 }}
            >
              {char}
            </motion.span>
          ))}
        </p>
      </motion.div>

      {/* Very subtle background ambient hearts */}
      {isInView && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {Array.from({ length: 10 }).map((_, i) => (
             <motion.div
               key={i}
               initial={{ y: "100vh", opacity: 0, scale: Math.random() * 0.5 + 0.5 }}
               animate={{ y: "-10vh", opacity: [0, 0.2, 0] }}
               transition={{ duration: Math.random() * 10 + 15, repeat: Infinity, delay: Math.random() * 5 }}
               className="absolute top-0 text-premium-gold/30 filter blur-sm"
               style={{ left: `${Math.random() * 100}%` }}
             >
               <Heart size={48} className="stroke-1" />
             </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
