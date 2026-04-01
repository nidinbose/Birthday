"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "lucide-react";

export default function KissingGift() {
  const [opened, setOpened] = useState(false);
  
  const kisses = ["💋", "😘", "🥰", "💌", "💖", "💋", "💋"]; // extra weight on lips/kisses

  return (
    <div className="w-full flex flex-col items-center py-24 relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative flex flex-col items-center cursor-pointer group"
        onClick={() => setOpened(true)}
      >
        <div className="text-center mb-8 text-premium-rose/60 font-sans uppercase tracking-[0.4em] text-xs md:text-sm">
          {opened ? "Sending endless kisses to my Jo..." : "Tap to open your special gift..."}
        </div>
        
        <div className="relative w-40 h-40 flex items-center justify-center">
          <AnimatePresence>
            {!opened && (
              <motion.div
                animate={{ 
                   rotate: [-5, 5, -5],
                   scale: [1, 1.05, 1],
                   filter: ["drop-shadow(0px 0px 5px rgba(241,194,187,0.2))", "drop-shadow(0px 0px 30px rgba(241,194,187,0.7))", "drop-shadow(0px 0px 5px rgba(241,194,187,0.2))"] 
                }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                exit={{ scale: 0, opacity: 0, rotate: 180 }}
                className="relative z-10"
              >
                <div className="relative">
                  {/* Subtle glow behind the gift */}
                  <div className="absolute inset-0 bg-premium-rose/20 rounded-full blur-2xl scale-125"></div>
                  <Gift size={96} className="text-premium-rose stroke-1 relative z-10" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The giant kiss emoji as the core left over object */}
          {opened && (
             <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: [0.8, 1.2, 1] }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="absolute text-7xl z-10 drop-shadow-2xl"
             >
               😘
             </motion.div>
          )}

          {/* The splashing kisses */}
          {opened && (
            <div className="absolute inset-0 pointer-events-none z-20">
              {Array.from({ length: 45 }).map((_, i) => {
                const angle = (Math.random() * Math.PI) + Math.PI; // Upwards trajectory
                const speed = Math.random() * 350 + 150;
                const emoji = kisses[Math.floor(Math.random() * kisses.length)];
                
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
                    animate={{ 
                      opacity: [1, 1, 0.8, 0],
                      scale: [0.5, Math.random() * 2 + 1.5, Math.random() * 3 + 2],
                      x: Math.cos(angle) * speed + (Math.random() * 100 - 50),
                      y: Math.sin(angle) * speed - 200 - (Math.random() * 300),
                      rotate: Math.random() * 720 - 360
                    }}
                    transition={{ duration: 2.5 + Math.random() * 2, ease: "easeOut" }}
                    className="absolute left-1/2 top-1/2 -ml-6 -mt-6 text-3xl md:text-5xl"
                  >
                    {emoji}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
