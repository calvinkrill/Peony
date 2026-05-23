/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Monitor, Smartphone, Star, Flower2 } from "lucide-react";
import FloatingHearts, { triggerHeartBurst } from "./components/FloatingHearts";
import MusicPlayer from "./components/MusicPlayer";
import DesktopLayout from "./components/DesktopLayout";
import MobileLayout from "./components/MobileLayout";

const LOADING_STEPS = [
  "Awakening the garden... 🌱",
  "Warming up the cozy soil... ☀️",
  "Watering with pure affection... 💧",
  "Polishing glowing stardust... ✨",
  "Inflating cuddly teddy bears... 🧸",
  "Knitting soft emotional blankets... 🌸",
  "Opening the doors of warmth... 💞",
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStep, setLoadingStep] = useState(LOADING_STEPS[0]);
  
  // Layout states
  const [isDesktopView, setIsDesktopView] = useState(true);
  const [isOverridden, setIsOverridden] = useState(false);

  // Automatic media query/width tracker
  useEffect(() => {
    const handleResize = () => {
      if (!isOverridden) {
        setIsDesktopView(window.innerWidth >= 1024);
      }
    };
    
    // Initial check
    handleResize();
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOverridden]);

  // Loading timeline simulated beautifully
  useEffect(() => {
    let progressInterval: number;
    let textInterval: number;

    const startTime = Date.now();
    const duration = 4000; // 4 seconds loading for poetic immersion

    progressInterval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setLoadingProgress(progress);

      if (progress >= 100) {
        clearInterval(progressInterval);
        clearInterval(textInterval);
        setTimeout(() => {
          setIsLoading(false);
        }, 600);
      }
    }, 40);

    let stepIdx = 0;
    textInterval = window.setInterval(() => {
      stepIdx += 1;
      if (stepIdx < LOADING_STEPS.length) {
        setLoadingStep(LOADING_STEPS[stepIdx]);
      }
    }, 550);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  const handleLayoutSelector = (e: React.MouseEvent, useDesktop: boolean) => {
    triggerHeartBurst(e, 8, ["🌸", "💕", "✨"]);
    setIsDesktopView(useDesktop);
    setIsOverridden(true);
  };

  const handleResetAutoLayout = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 5, ["🌸"]);
    setIsOverridden(false);
    setIsDesktopView(window.innerWidth >= 1024);
  };

  return (
    <div className="relative min-h-screen text-rose-800 antialiased selection:bg-pink-500/35">
      
      {/* GLOBAL PARTICLES FLOATING COMPONENT */}
      <FloatingHearts />

      {/* ANIME IMMERSIVE LOADING SCREEN */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center romantic-gradient px-6 text-center select-none"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* Spinning/pulsing peony graphic */}
            <motion.div
              className="relative mb-8"
              animate={{ 
                rotate: 360,
                scale: [1, 1.15, 1],
              }}
              transition={{ 
                rotate: { repeat: Infinity, duration: 18, ease: "linear" },
                scale: { repeat: Infinity, duration: 2.2, ease: "easeInOut" }
              }}
            >
              <div className="w-20 h-20 rounded-full bg-pink-950/40 border border-pink-400/35 flex items-center justify-center shadow-lg shadow-pink-500/10">
                <Flower2 className="h-10 w-10 text-pink-400 fill-pink-500/20" />
              </div>
              <motion.div 
                className="absolute -top-1 -right-1 text-pink-400 text-lg"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                ✨
              </motion.div>
            </motion.div>

            <motion.h2 
              className="font-serif text-2xl font-black text-rose-950 mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              For Beautiful <span className="sparkle-text">Peony</span> 🌸
            </motion.h2>

            <p className="text-xs text-rose-600/70 italic font-serif mb-6 max-w-xs">
              “Building a digital space where you can hide from the cold world...”
            </p>

            {/* Custom loader element */}
            <div className="w-56 h-1.5 bg-rose-100 rounded-full overflow-hidden mb-3 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-pink-400 via-rose-450 to-pink-300"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            <div className="h-4 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={loadingStep}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="font-mono text-[10px] text-pink-450 font-semibold uppercase tracking-wider"
                >
                  {loadingStep}
                </motion.span>
              </AnimatePresence>
            </div>

            <span className="font-mono text-[11px] text-rose-400 mt-2 font-semibold">
              {loadingProgress}% Complete
            </span>

          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE WEB LAYOUT STAGE */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col min-h-screen"
        >
          {/* FLOATING TOP UTILITIES HEADER BAR */}
          <div className="fixed top-0 inset-x-0 z-40 bg-rose-50/45 backdrop-blur-md border-b border-rose-300/10 px-4 md:px-8 py-2.5 flex justify-between items-center shadow-lg">
            
            {/* Left Brand Identity */}
            <div className="flex items-center gap-1.5 select-none pr-2">
              <Heart className="h-4 w-4 text-pink-500 fill-pink-500 animate-pulse" />
              <span className="font-serif font-black text-xs md:text-sm text-white tracking-tight">
                Peony’s Safe Room
              </span>
            </div>

            {/* Layout selectors with dynamic preview tooltips */}
            <div className="flex items-center gap-2">
              
              {/* Desktop Mode Toggle */}
              <button
                onClick={(e) => handleLayoutSelector(e, true)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full cursor-pointer text-[10px] uppercase font-mono tracking-wider font-semibold transition-all ${
                  isDesktopView && isOverridden
                    ? "bg-gradient-to-r from-pink-500 to-rose-450 text-white shadow-md shadow-pink-500/20"
                    : isDesktopView && !isOverridden
                      ? "bg-rose-200 text-rose-800 font-bold border border-rose-300/10"
                      : "bg-rose-300/30 text-rose-600 hover:bg-rose-300/50"
                }`}
                title="Force Desktop layout"
              >
                <Monitor className="h-3 w-3" />
                <span className="hidden md:inline">Cinematic View</span>
              </button>

              {/* Mobile Mode Toggle */}
              <button
                onClick={(e) => handleLayoutSelector(e, false)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full cursor-pointer text-[10px] uppercase font-mono tracking-wider font-semibold transition-all ${
                  !isDesktopView && isOverridden
                    ? "bg-gradient-to-r from-pink-500 to-rose-450 text-white shadow-md shadow-pink-500/20"
                    : !isDesktopView && !isOverridden
                      ? "bg-rose-200 text-rose-800 font-bold border border-rose-300/10"
                      : "bg-rose-300/30 text-rose-600 hover:bg-rose-300/50"
                }`}
                title="Force Cozy Mobile layout"
              >
                <Smartphone className="h-3 w-3" />
                <span className="hidden md:inline">Cozy Swipe View</span>
              </button>

              {/* Layout Auto-Reset Indicator */}
              {isOverridden && (
                <button
                  onClick={handleResetAutoLayout}
                  className="px-2 py-1 text-[8px] tracking-wider font-mono text-pink-400 hover:text-pink-300 border border-pink-400/20 rounded-full hover:bg-rose-300/40 cursor-pointer"
                  title="Return to auto-adaptive layout based on screen width"
                >
                  Reset Auto
                </button>
              )}
            </div>

            {/* Right: Embedded Synthesized Melody Player */}
            <div className="flex items-center">
              <MusicPlayer />
            </div>

          </div>

          {/* SPACING COMPENSATOR FOR THE FLOATING WEB BAR */}
          <div className="h-[54px] w-full" />

          {/* RENDER THE CORRESPONDING ACTIVE SCREEN */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              {isDesktopView ? (
                <motion.div
                  key="desktop-mode"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.4 }}
                >
                  <DesktopLayout />
                </motion.div>
              ) : (
                <motion.div
                  key="mobile-mode"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <MobileLayout />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

        </motion.div>
      )}

    </div>
  );
}
