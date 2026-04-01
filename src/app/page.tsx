"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import CelebrationEffects from "@/components/CelebrationEffects";
import LoveMessage from "@/components/LoveMessage";
import RomanticLines from "@/components/RomanticLines";
import AudioPlayer from "@/components/AudioPlayer";
import BigTextBackground from "@/components/BigTextBackground";
import HangingPolaroids from "@/components/HangingPolaroids";
import ScrollSurprises from "@/components/ScrollSurprises";
import InteractiveHearts from "@/components/InteractiveHearts";
import KissingGift from "@/components/KissingGift";

export default function Home() {
  const [isCelebrating, setIsCelebrating] = useState(false);

  const handleCelebrate = () => {
    setIsCelebrating(true);
    // Smooth scroll down to the newly revealed content after the balloons fly
    setTimeout(() => {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
    }, 2000); 
  };

  return (
    // Locks scrolling exactly to the hero screen if they haven't celebrated yet
    <main className={`relative w-full min-h-screen ${!isCelebrating ? 'h-screen overflow-hidden' : ''}`}>
      
      {/* Interactive Global Touch FX */}
      <InteractiveHearts />
      
      {/* Background layer */}
      <BigTextBackground />
      
      {/* Interactive Floating Layers */}
      <AudioPlayer isCelebrating={isCelebrating} />
      <CelebrationEffects isCelebrating={isCelebrating} />
      
      {/* Story Flow */}
      <Hero onCelebrate={handleCelebrate} />
      
      {isCelebrating && (
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1.5 }}
           className="relative z-10 bg-gradient-to-b from-transparent via-[#0b040e]/40 to-transparent"
        >
          <LoveMessage />
          
          <KissingGift />
          
          <HangingPolaroids />
          
          <RomanticLines />

          <ScrollSurprises />
          
          <footer className="relative z-20 w-full py-24 border-t border-premium-rose/10 text-center flex flex-col items-center justify-center space-y-6">
            <p className="text-premium-rose/80 font-serif text-3xl tracking-[0.2em] font-light">
              Happy Birthday, Jo.
            </p>
            <p className="font-sans text-xs tracking-[0.3em] text-premium-champagne/50">
              FOREVER & ALWAYS
            </p>
          </footer>
        </motion.div>
      )}
    </main>
  );
}
