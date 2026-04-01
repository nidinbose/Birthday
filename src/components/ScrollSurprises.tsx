"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Mail, Gift, Heart, Sparkles } from "lucide-react";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ScrollSurprises() {
  const router = useRouter();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax values for scroll-based lovings
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [50, -200]);
  const y4 = useTransform(scrollYProgress, [0, 1], [150, -400]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -45]);

  return (
    <div ref={containerRef} className="w-full flex flex-col items-center py-40 space-y-56 z-20 relative overflow-hidden">
      
      {/* Scroll Based Lovings (Parallax Hearts) */}
      <motion.div style={{ y: y1, rotate: rotate1 }} className="absolute left-[10%] top-[10%] text-premium-rose/10 pointer-events-none z-0">
        <Heart size={120} fill="currentColor" />
      </motion.div>
      <motion.div style={{ y: y2, rotate: rotate2 }} className="absolute right-[15%] top-[30%] text-premium-champagne/10 pointer-events-none z-0">
        <Heart size={80} fill="currentColor" />
      </motion.div>
      <motion.div style={{ y: y3, rotate: rotate2 }} className="absolute left-[20%] top-[60%] text-premium-gold/10 pointer-events-none z-0">
        <Heart size={150} fill="currentColor" />
      </motion.div>
      <motion.div style={{ y: y4, rotate: rotate1 }} className="absolute right-[10%] top-[80%] text-premium-rose/10 pointer-events-none z-0">
        <Heart size={100} fill="currentColor" />
      </motion.div>

      <SplashingBalloons />
      <SecretEnvelope />
      <GlowingGift />
      
      {/* Final Redirect Button */}
      <motion.div
         initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
         whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
         viewport={{ once: true, margin: "-150px" }}
         transition={{ duration: 1.5 }}
         className="pt-20 pb-40 z-10 relative"
      >
        <button 
           onClick={() => {
              // Add a slight transition delay to feel magical
              setTimeout(() => router.push('/surprise'), 500);
           }}
           className="group relative inline-flex h-20 items-center justify-center overflow-hidden rounded-full bg-premium-plum/50 backdrop-blur-2xl px-12 md:px-20 border border-premium-rose/30 shadow-[0_0_40px_-10px_rgba(241,194,187,0.4)] hover:shadow-[0_0_60px_-15px_rgba(241,194,187,0.6)] hover:border-premium-rose/60 transition-all duration-700"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-rose/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <div className="flex items-center space-x-4">
             <Sparkles size={24} className="text-premium-gold opacity-70 group-hover:opacity-100 transition-opacity" />
             <span className="font-sans text-premium-champagne uppercase tracking-[0.4em] text-sm md:text-lg relative z-10 w-full text-center whitespace-nowrap">
               Click to Surprise
             </span>
             <Sparkles size={24} className="text-premium-gold opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>
        </button>
      </motion.div>
    </div>
  );
}

function SplashingBalloons() {
  const [popped, setPopped] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, type: "spring" }}
      className="relative flex flex-col items-center cursor-pointer group z-10"
      onClick={() => setPopped(true)}
    >
       <div className="text-center mb-10 text-premium-rose/60 font-sans uppercase tracking-[0.4em] text-xs md:text-sm">
         {popped ? "Love is everywhere..." : "Pop the balloons!"}
       </div>
       
       <div className="relative w-64 h-64 flex items-center justify-center">
         <AnimatePresence>
           {!popped && (
             <motion.div
               exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
               transition={{ duration: 0.5 }}
               className="absolute z-10 flex items-center justify-center space-x-2"
             >
                <Balloon color="bg-premium-rose" delay={0} translateY={0} />
                <Balloon color="bg-premium-champagne" delay={0.2} translateY={-15} />
                <Balloon color="bg-[#d4af37]" delay={0.4} translateY={-5} />
             </motion.div>
           )}
         </AnimatePresence>
         
         {popped && (
           <div className="absolute inset-0 pointer-events-none">
             {Array.from({ length: 20 }).map((_, i) => {
               const angle = (Math.PI * 2 * i) / 20;
               const radius = Math.random() * 80 + 60;
               return (
                  <motion.div
                     key={i}
                     initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
                     animate={{ 
                       opacity: [1, 1, 0],
                       scale: [0.5, Math.random() * 1 + 1],
                       x: Math.cos(angle) * radius * (Math.random() * 1.5 + 1),
                       y: Math.sin(angle) * radius * (Math.random() * 1.5 + 1) - 100,
                     }}
                     transition={{ duration: 2.5, ease: "easeOut" }}
                     className={`absolute left-1/2 top-1/2 -ml-3 -mt-3 ${
                       i % 3 === 0 ? 'text-premium-rose' : i % 2 === 0 ? 'text-premium-champagne' : 'text-pink-400'
                     }`}
                  >
                    <Heart fill="currentColor" size={Math.random() * 16 + 16} />
                  </motion.div>
               );
             })}
           </div>
         )}
       </div>
    </motion.div>
  );
}

function Balloon({ color, delay, translateY = 0 }: { color: string, delay: number, translateY?: number }) {
   return (
      <motion.div
        animate={{ y: [translateY, translateY - 15, translateY] }}
        transition={{ repeat: Infinity, duration: 3, delay, ease: "easeInOut" }}
        className={`relative w-16 h-20 rounded-[50%] ${color} shadow-lg flex-shrink-0 border border-white/20`}
        style={{ borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%" }}
      >
        {/* Balloon string */}
        <div className="absolute w-[1px] h-[50px] bg-white/30 left-1/2 bottom-[-50px]"></div>
        {/* Balloon shine */}
        <div className="absolute w-3 h-6 bg-white/20 left-3 top-3 rounded-full rotate-[-20deg]"></div>
      </motion.div>
   )
}

function SecretEnvelope() {
  const [opened, setOpened] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 100, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{ duration: 1.2, type: "spring", bounce: 0.2 }}
      className="relative flex flex-col items-center cursor-pointer group w-[90vw] md:w-auto z-10"
      onClick={() => setOpened(true)}
    >
      <motion.div 
         animate={{ y: opened ? -10 : [0, -5, 0] }}
         transition={{ repeat: opened ? 0 : Infinity, duration: 3, ease: "easeInOut" }}
         className="text-center mb-6 text-premium-rose/60 font-sans uppercase tracking-[0.4em] text-xs md:text-sm"
      >
        {opened ? "A secret for you..." : "Tap to open"}
      </motion.div>
      
      <div className="relative w-[85vw] md:w-[28rem] h-56 md:h-64 glass-card flex items-center justify-center overflow-hidden transition-all duration-700 shadow-2xl border border-premium-rose/10 group-hover:border-premium-rose/30">
        <Mail size={56} className={`text-premium-champagne absolute transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] stroke-1 ${opened ? 'opacity-0 scale-50 rotate-6' : 'opacity-100 scale-100 rotate-0'}`} />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="absolute inset-[10px] md:inset-[20px] bg-[#0b040e]/90 rounded p-6 md:p-8 text-center font-sans text-sm md:text-xl text-premium-champagne border border-premium-rose/10 flex items-center justify-center shadow-inner leading-loose tracking-wide italic font-light"
        >
          &quot;My world is better because you are in it. Happy Birthday beautiful.&quot;
        </motion.div>
      </div>
    </motion.div>
  );
}

function GlowingGift() {
  const [opened, setOpened] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{ duration: 1.2, type: "spring" }}
      className="relative flex flex-col items-center cursor-pointer group z-10"
      onClick={() => setOpened(true)}
    >
      <div className="text-center mb-10 text-premium-rose/60 font-sans uppercase tracking-[0.4em] text-xs md:text-sm">
        {opened ? "Another gift for Jo..." : "A little something..."}
      </div>
      
      <div className="relative w-40 h-40 flex items-center justify-center">
        {!opened && (
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.4, 0.1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute inset-[-40%] bg-premium-rose rounded-full filter blur-[50px] z-0" 
          />
        )}
        
        <Gift size={64} className={`text-premium-rose relative z-10 stroke-1 transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${opened ? 'opacity-0 scale-[3] rotate-[45deg]' : 'opacity-100 scale-100'}`} />
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={opened ? { opacity: 1 } : { opacity: 0 }}
           className="absolute z-20 flex space-x-4 pointer-events-none"
        >
           <motion.div animate={opened ? { y: -80, x: -40, opacity: [1, 0], scale: [0.5, 1.5] } : { y: 0, x: 0 }} transition={{ duration: 2, ease: "easeOut" }}>
             <Heart className="text-premium-rose stroke-1" fill="rgba(241,194,187,0.3)" size={48} />
           </motion.div>
           <motion.div animate={opened ? { y: -120, x: 10, opacity: [1, 0], scale: [0.5, 1.8] } : { y: 0, x: 0 }} transition={{ duration: 2.5, ease: "easeOut", delay: 0.2 }}>
             <Heart className="text-premium-champagne stroke-1" fill="rgba(245,230,211,0.2)" size={56} />
           </motion.div>
           <motion.div animate={opened ? { y: -70, x: 60, opacity: [1, 0], scale: [0.5, 1.2] } : { y: 0, x: 0 }} transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}>
             <Heart className="text-premium-gold stroke-1" fill="rgba(229,176,92,0.2)" size={40} />
           </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
