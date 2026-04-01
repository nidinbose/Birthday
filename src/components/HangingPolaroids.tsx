"use client";
import { motion } from "framer-motion";
import Image from "next/image";

// 10 placeholder aesthetic images
const placeholderImages = [
  "/OptimizedImages/A1.jpg",
  "/OptimizedImages/A2.jpg",
  "/OptimizedImages/A4.jpg",
  "/OptimizedImages/A5.jpg",
  "/OptimizedImages/A7.jpg",
  "/OptimizedImages/A8.jpg",
  "/OptimizedImages/A1.jpg",
  "/OptimizedImages/A2.jpg",
  "/OptimizedImages/A4.jpg",
  "/OptimizedImages/A5.jpg",
];

export default function HangingPolaroids() {
  return (
    <section className="relative w-full py-20 md:py-40 overflow-hidden flex flex-col gap-20 md:gap-40 z-20">
      
      {/* DESKTOP: Horizontal Rope 1 */}
      <div className="relative w-full max-w-7xl mx-auto hidden md:block">
         {/* Subtle metallic rope */}
         <svg className="absolute top-0 left-0 w-full h-[150px]" preserveAspectRatio="none">
             <path d="M0 0 Q 50% 150px 100% 0" fill="transparent" stroke="rgba(241,194,187,0.3)" strokeWidth="1" />
         </svg>
         
         <div className="flex justify-around absolute top-[10px] w-full px-10 items-start">
           {placeholderImages.slice(0, 5).map((src, i) => (
              <DesktopPolaroid key={i} src={src} index={i} yOffset={[30, 60, 70, 60, 30][i]} />
           ))}
         </div>
      </div>

      {/* DESKTOP: Horizontal Rope 2 */}
      <div className="relative w-full max-w-7xl mx-auto hidden md:block mt-40">
         <svg className="absolute top-0 left-0 w-full h-[150px]" preserveAspectRatio="none">
             <path d="M0 0 Q 50% 150px 100% 0" fill="transparent" stroke="rgba(241,194,187,0.3)" strokeWidth="1" />
         </svg>
         
         <div className="flex justify-around absolute top-[10px] w-full px-10 items-start">
           {placeholderImages.slice(5, 10).map((src, i) => (
              <DesktopPolaroid key={i+5} src={src} index={i+5} yOffset={[30, 60, 70, 60, 30][i]} />
           ))}
         </div>
      </div>

      {/* MOBILE: Vertical Hanging Wire setup for perfect responsiveness */}
      <div className="md:hidden relative w-full flex flex-col items-center py-10 mt-10">
         {/* Vertical wire line going straight down */}
         <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-premium-rose/30 transform -translate-x-1/2 z-0" />
         
         {placeholderImages.map((src, i) => (
             <MobilePolaroid key={`m-${i}`} src={src} index={i} />
         ))}
      </div>

    </section>
  );
}

function DesktopPolaroid({ src, index, yOffset }: { src: string; index: number, yOffset: number }) {
  const baseRotation = (index % 2 === 0 ? 1 : -1) * (1 + Math.random() * 2);
  
  return (
    <motion.div
      initial={{ rotate: baseRotation, y: yOffset }}
      whileHover={{ scale: 1.15, rotate: 0, zIndex: 50, y: yOffset - 15 }}
      animate={{
        rotate: [baseRotation - 1, baseRotation + 1, baseRotation - 1],
      }}
      transition={{
        rotate: { duration: 5 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" },
        y: { type: "spring", stiffness: 100 },
        scale: { type: "spring", stiffness: 100 }
      }}
      className="relative flex flex-col items-center cursor-pointer transition-shadow will-change-transform"
      style={{ transformOrigin: "top center" }}
    >
      {/* Sleek metallic clip */}
      <div className="w-2 h-6 bg-gradient-to-b from-gray-300 to-gray-500 rounded-sm absolute -top-4 z-20 shadow-xl" />
      
      {/* Premium dark polaroid frame */}
      <div className="bg-[#120815] p-3 pb-12 rounded-lg border border-white/5 shadow-2xl w-48 lg:w-56 mt-1 relative overflow-hidden group">
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-black/50">
          <Image 
            src={src} 
            alt={`Memory ${index + 1}`} 
            fill
            sizes="(max-width: 1024px) 30vw, 20vw"
            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
            priority={index < 4} 
            loading={index >= 4 ? "lazy" : undefined}
          />
        </div>
        <div className="absolute bottom-4 w-full text-center left-0 font-serif text-sm text-premium-rose/60 italic tracking-wider group-hover:text-premium-rose transition-colors duration-500">
           Memories ✨
        </div>
      </div>
    </motion.div>
  );
}

function MobilePolaroid({ src, index }: { src: string; index: number }) {
  // Stagger left/right on the vertical line
  const isLeft = index % 2 === 0;
  const rotateTo = isLeft ? -4 : 4;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, type: "spring" }}
      className={`relative w-full flex ${isLeft ? 'justify-start' : 'justify-end'} px-[10vw] mb-16 z-10`}
    >
       <motion.div 
         className="relative flex flex-col items-center cursor-pointer will-change-transform"
         whileHover={{ scale: 1.05, zIndex: 50 }}
         animate={{ rotate: [rotateTo - 1, rotateTo + 1, rotateTo - 1] }}
         transition={{ rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
         style={{ transformOrigin: "top center" }}
       >
         {/* Sleek metallic clip attaching to the center wire */}
         <div className={`w-8 h-[2px] bg-gradient-to-r from-gray-400 to-gray-600 absolute top-4 z-20 shadow-md ${isLeft ? '-right-6' : '-left-6'}`} />
         
         <div className="bg-[#120815] p-[10px] pb-10 rounded-md border border-white/5 shadow-2xl w-[40vw] max-w-[180px] relative overflow-hidden group">
           <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-black/50">
             <Image 
               src={src} 
               alt={`Jo Memory ${index + 1}`} 
               fill
               sizes="50vw"
               className="object-cover opacity-80 grayscale group-hover:grayscale-0 transition-all duration-500"
               loading="lazy"
             />
           </div>
           <div className="absolute bottom-3 w-full text-center left-0 font-serif text-[10px] md:text-xs text-premium-rose/60 italic tracking-widest">
              Jo ✨
           </div>
         </div>
       </motion.div>
    </motion.div>
  );
}
