"use client";
import { motion } from "framer-motion";
import { Heart, Stars } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function SurprisePage() {
  useEffect(() => {
    // Fire a massive golden confetti blast on page load
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 70 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 }, colors: ['#f1c2bb', '#f5e6d3', '#e5b05c'] }));
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-[#0b040e] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,17,54,0.8)_0%,transparent_70%)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 text-center flex flex-col items-center max-w-2xl glass-card p-10 md:p-20 rounded-3xl"
      >
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="mb-8"
        >
           <Stars size={80} className="text-premium-gold stroke-1 opacity-80" />
        </motion.div>

        <h1 className="font-serif text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-br from-premium-champagne to-premium-rose mb-8 leading-tight">
          You are the best thing that ever happened to me.
        </h1>

        <p className="font-sans text-lg md:text-xl text-premium-rose/80 font-light tracking-wider leading-relaxed mb-12">
          Thank you for being you. Here is to a hundred more birthdays together. 
          I promise to always make you smile like you make me smile.
        </p>

        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full border border-premium-rose/50 text-premium-champagne font-sans tracking-widest text-sm uppercase hover:bg-premium-rose/10 transition-colors flex items-center gap-3"
          >
            <Heart size={16} className="text-premium-rose" /> Home
          </motion.button>
        </Link>
      </motion.div>
    </main>
  );
}
