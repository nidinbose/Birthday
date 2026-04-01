"use client";
import { motion } from "framer-motion";

export default function BigTextBackground() {
  const textStrings = ["MY EVERYTHING", "HAPPY BIRTHDAY JO", "MY FOREVER", "LOVE"];
  
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.02] md:opacity-[0.03] flex flex-col justify-between py-10 md:py-20 mix-blend-screen">
      {textStrings.map((text, i) => (
        <motion.div
          key={i}
          className="whitespace-nowrap font-serif font-black text-[12rem] md:text-[22rem] lg:text-[26rem] leading-none text-premium-rose uppercase tracking-tight"
          initial={{ x: i % 2 === 0 ? "100%" : "-100%" }}
          animate={{ x: i % 2 === 0 ? "-100%" : "200%" }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 90 + i * 20,
            ease: "linear",
          }}
        >
           {text} • {text} • {text} • {text}
        </motion.div>
      ))}
    </div>
  );
}
