"use client";
import { motion } from "framer-motion";

const lines = [
  "You are my today and all of my tomorrows.",
  "Every moment with you is an absolute privilege.",
  "I fall in love with you more every single day."
];

export default function RomanticLines() {
  return (
    <section className="min-h-[150vh] py-32 px-6 flex flex-col items-center justify-center space-y-48 md:space-y-64 z-20 relative">
      {lines.map((line, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.95, y: 50, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="text-center max-w-4xl"
        >
          <h3 className="font-serif text-3xl md:text-5xl lg:text-[4vw] text-transparent bg-clip-text bg-gradient-to-br from-premium-champagne via-premium-rose to-premium-gold leading-[1.4] tracking-wider drop-shadow-2xl italic font-light">
            &quot;{line}&quot;
          </h3>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "80px", opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
            className="h-[1px] bg-gradient-to-r from-transparent via-premium-rose to-transparent mx-auto mt-10 rounded-full"
          />
        </motion.div>
      ))}
    </section>
  );
}
