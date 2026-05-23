import React, { useState, useRef, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { triggerHeartBurst } from "./FloatingHearts";

export default function VirtualHug() {
  const [squeezeLevel, setSqueezeLevel] = useState(0);
  const [isSqueezing, setIsSqueezing] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [hugMessage, setHugMessage] = useState("Press & hold to send a cozy virtual hug 🧸");
  
  const timerRef = useRef<number | null>(null);

  const startSqueezing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsSqueezing(true);
    setHasCompleted(false);
    triggerHeartBurst(e, 8, ["💝", "🌸", "💕"]);

    timerRef.current = window.setInterval(() => {
      setSqueezeLevel((prev) => {
        if (prev >= 100) {
          clearInterval(timerRef.current!);
          setHasCompleted(true);
          setSqueezeLevel(100);
          return 100;
        }
        
        // Spawn small bursts at cursor throughout squeezing
        if (Math.random() > 0.6) {
          triggerHeartBurst(e, 2, ["💖", "💗"]);
        }

        return prev + 4;
      });
    }, 80);
  };

  const stopSqueezing = () => {
    setIsSqueezing(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (!hasCompleted) {
      // Fade back down if they let go early
      timerRef.current = window.setInterval(() => {
        setSqueezeLevel((prev) => {
          if (prev <= 0) {
            clearInterval(timerRef.current!);
            return 0;
          }
          return prev - 8;
        });
      }, 50);
    }
  };

  // Keep message updated based on state
  useEffect(() => {
    if (hasCompleted) {
      setHugMessage("HUG DELIVERED SUCCESFULLY! Heart fully recharged 🧸💖");
      
      // Spawn massive celebratory explosion
      const event = new CustomEvent("spawn-hearts", {
        detail: { 
          x: window.innerWidth / 2 - 50 + Math.random() * 100, 
          y: window.innerHeight / 2 - 50 + Math.random() * 100, 
          count: 24, 
          emojis: ["🧸", "💝", "🌸", "🎀", "💖", "🌷", "✨"] 
        },
      });
      window.dispatchEvent(event);
    } else if (squeezeLevel > 75) {
      setHugMessage("TIGHTEST WARM EMBRACE... 🌸 Hugometer breaking records!");
    } else if (squeezeLevel > 40) {
      setHugMessage("Squeeeeezing away your stresses... 💕");
    } else if (squeezeLevel > 10) {
      setHugMessage("Spreading emotional warmth... 💗");
    } else {
      setHugMessage("Press and hold the pink heart to snuggle 🧸");
    }
  }, [squeezeLevel, hasCompleted]);

  // Clean-up refs
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const resetHug = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 5, ["🌸", "💕"]);
    setSqueezeLevel(0);
    setHasCompleted(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl glass-card border border-rose-300/20 text-center relative overflow-hidden h-full min-h-[300px]">
      <div className="absolute top-2 right-2 flex items-center text-[10px] uppercase tracking-wider font-mono text-pink-400 bg-rose-200/40 px-2 py-0.5 rounded-full">
        <Sparkles className="h-3 w-3 mr-1 text-pink-400 animate-pulse" /> Interactive Space
      </div>

      <h3 className="font-serif text-lg xl:text-xl font-medium text-rose-800 mb-2">
        Virtual Hug Generator
      </h3>
      <p className="text-xs text-rose-700/80 max-w-xs mb-6">
        Press down and keep holding the magic heart below to wrap Peony in an unbreakable, warm cuddle.
      </p>

      {/* Main Hug Interactive stage */}
      <div className="relative flex items-center justify-center w-40 h-40">
        
        {/* Pulsing Back Glow while squeezing */}
        <AnimatePresence>
          {isSqueezing && (
            <motion.div
              className="absolute inset-0 rounded-full bg-pink-400/20 mix-blend-screen filter blur-xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: [1, 1.4, 1.2, 1.5, 1], 
                opacity: [0.3, 0.7, 0.5, 0.8, 0.3] 
              }}
              exit={{ opacity: 0, scale: 0.3 }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            />
          )}
        </AnimatePresence>

        {/* Circular progress track */}
        <svg className="w-full h-full -rotate-90 absolute pointer-events-none">
          <circle
            cx="80"
            cy="80"
            r="64"
            className="stroke-rose-300/20 fill-none"
            strokeWidth="6"
          />
          <motion.circle
            cx="80"
            cy="80"
            r="64"
            className="stroke-pink-400 fill-none"
            strokeWidth="6"
            strokeDasharray={2 * Math.PI * 64}
            animate={{ strokeDashoffset: 2 * Math.PI * 64 * (1 - squeezeLevel / 100) }}
            transition={{ ease: "linear" }}
          />
        </svg>

        {/* Interactive Button */}
        <motion.button
          onMouseDown={startSqueezing}
          onMouseUp={stopSqueezing}
          onMouseLeave={stopSqueezing}
          onTouchStart={startSqueezing}
          onTouchEnd={stopSqueezing}
          className={`w-28 h-28 rounded-full flex flex-col items-center justify-center cursor-pointer transition-colors shadow-inner outline-none ${
            hasCompleted 
              ? "bg-gradient-to-tr from-pink-400 to-rose-400 text-white shadow-pink-500/20 shadow-lg" 
              : isSqueezing 
                ? "bg-gradient-to-tr from-pink-400 to-rose-400 text-white" 
                : "bg-rose-300/60 border border-rose-400/20 text-rose-500 hover:bg-rose-300"
          }`}
          style={{ touchAction: "none" }}
          animate={
            hasCompleted
              ? { scale: [1, 1.1, 1] }
              : isSqueezing
                ? { scale: 1.05 + 0.001 * squeezeLevel, rotate: [0, -1, 1, -1, 0] }
                : { scale: 1 }
          }
          transition={{ repeat: isSqueezing ? Infinity : 0, duration: 0.5 }}
        >
          {hasCompleted ? (
            <div className="flex flex-col items-center">
              <span className="text-3xl filter drop-shadow">🧸</span>
              <span className="text-[10px] font-mono mt-1 font-semibold uppercase tracking-wide">Snuggly Done</span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Heart 
                className={`h-11 w-11 ${isSqueezing ? "fill-white stroke-white scale-110" : "fill-rose-500 stroke-rose-500"} transition-all`} 
              />
              <span className="text-[10px] mt-1 font-mono uppercase tracking-widest font-semibold text-rose-600">
                {squeezeLevel > 0 ? `${squeezeLevel}%` : "Squeeze"}
              </span>
            </div>
          )}
        </motion.button>

        {/* Sparkly completions */}
        {hasCompleted && (
          <motion.div 
            className="absolute -top-1 -right-1 text-yellow-400 select-none pointer-events-none"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            ✨
          </motion.div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={hugMessage}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className="mt-6 text-sm font-medium text-rose-800/80 max-w-xs"
        >
          {hugMessage}
        </motion.div>
      </AnimatePresence>

      {hasCompleted && (
        <motion.button
          onClick={resetHug}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 text-[10px] uppercase tracking-wider font-mono border border-rose-200 hover:bg-rose-50/50 cursor-pointer text-rose-600 px-3 py-1 rounded-full transition-all"
        >
          Give another embrace 💕
        </motion.button>
      )}
    </div>
  );
}
