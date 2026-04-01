"use client";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

export default function CelebrationEffects({ isCelebrating }: { isCelebrating: boolean }) {
  const [balloons, setBalloons] = useState<number[]>([]);
  const colors = ["#ffd1dc", "#e6e6fa", "#d8b4e2", "#ffb6c1", "#ffc0cb"];

  useEffect(() => {
    if (isCelebrating) {
      // Confetti burst
      const duration = 6 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 60 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      // Trigger Balloons
      setBalloons(Array.from({ length: 30 }, (_, i) => i));
      
      return () => clearInterval(interval);
    }
  }, [isCelebrating]);

  if (!isCelebrating) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {balloons.map((id) => {
          const color = colors[id % colors.length];
          const left = `${Math.random() * 100}%`;
          const delay = Math.random() * 2;
          const duration = Math.random() * 4 + 4; // 4 to 8 seconds

          return (
            <motion.div
              key={id}
              initial={{ y: "110vh", opacity: 0 }}
              animate={{ y: "-110vh", opacity: [0, 1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration, delay, ease: "easeOut" }}
              className="absolute drop-shadow-xl"
              style={{
                left,
                backgroundColor: color,
                width: "80px",
                height: "100px",
                borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
                boxShadow: "inset -10px -10px 15px rgba(0,0,0,0.1)",
              }}
            >
              <div className="absolute w-[2px] h-[60px] bg-white opacity-60 left-1/2 bottom-[-60px]"></div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
