"use client";
import { useState, useRef, useEffect } from "react";
import { Play, Pause, Music } from "lucide-react";
import { motion } from "framer-motion";

interface AudioPlayerProps {
  isCelebrating?: boolean;
}

export default function AudioPlayer({ isCelebrating = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((e) => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; 
    }
  }, []);

  // Auto-play when celebration is triggered by clicking the hero button
  useEffect(() => {
    if (isCelebrating && audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => console.log("Auto-play blocked:", e));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCelebrating]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 md:w-14 md:h-14 bg-[#120815]/80 backdrop-blur-xl border border-premium-rose/30 shadow-2xl rounded-full flex items-center justify-center text-premium-champagne hover:bg-premium-rose/10 transition-colors"
      >
        {isPlaying ? <Pause size={20} className="stroke-1" /> : <Music size={20} className="stroke-1" />}
      </motion.button>
      
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        loop
      />
    </div>
  );
}
