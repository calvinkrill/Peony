/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Monitor, Smartphone, Star, Flower2, Wifi, WifiOff, Cloud, RefreshCw, Sparkles } from "lucide-react";
import FloatingHearts, { triggerHeartBurst } from "./components/FloatingHearts";
import MusicPlayer from "./components/MusicPlayer";
import DesktopLayout from "./components/DesktopLayout";
import MobileLayout from "./components/MobileLayout";
import { GardenProvider } from "./components/GardenContext";
import IncomingLetter from "./components/IncomingLetter";
import IdleHiddenMessage from "./components/IdleHiddenMessage";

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
  const [showIncomingLetter, setShowIncomingLetter] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStep, setLoadingStep] = useState(LOADING_STEPS[0]);
  
  // Layout states
  const [isDesktopView, setIsDesktopView] = useState(true);
  const [isOverridden, setIsOverridden] = useState(false);

  // Online / Offline states with simulated toast triggers
  const [isOnline, setIsOnline] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<"online" | "offline" | "syncing">("online");

  const toggleNetworkMode = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 18, isOnline ? ["☁️", "💤", "🔒", "🐾"] : ["🌐", "✨", "💫", "⚡"]);
    
    if (isOnline) {
      setToastType("offline");
      setToastMessage("Cloud Sync Dormant ☁️. Offline Sanctuary mode activated safely in local memory!");
      setIsOnline(false);
      setTimeout(() => setToastMessage(null), 4500);
    } else {
      setToastType("syncing");
      setToastMessage("Connecting to safely encrypted stardust node... ⚡");
      
      setTimeout(() => {
        setIsOnline(true);
        setToastType("online");
        setToastMessage("Connected successfully! 🌸 Realtime Emotion Sync Active.");
        setTimeout(() => setToastMessage(null), 3500);
      }, 1550);
    }
  };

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
    if (showIncomingLetter) return;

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
  }, [showIncomingLetter]);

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
    <GardenProvider>
      <div className="relative min-h-screen text-rose-800 antialiased selection:bg-pink-500/35">
        
        {/* GLOBAL PARTICLES FLOATING COMPONENT */}
        <FloatingHearts />

        {/* 60s IDLE DETECTOR FOR THE HIDDEN MESSAGE */}
        {!showIncomingLetter && !isLoading && (
          <IdleHiddenMessage />
        )}

        {/* DYNAMIC BACKUP SYNC OVERLAY TOAST */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-black/95 backdrop-blur-md border border-white/10 text-zinc-100 flex items-start gap-3 shadow-2xl max-w-sm select-none"
            >
              {toastType === "online" && (
                <div className="p-1.5 bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 rounded-lg shrink-0">
                  <Wifi className="h-4 w-4" />
                </div>
              )}
              {toastType === "offline" && (
                <div className="p-1.5 bg-zinc-900 border border-white/5 text-zinc-400 rounded-lg shrink-0">
                  <WifiOff className="h-4 w-4" />
                </div>
              )}
              {toastType === "syncing" && (
                <div className="p-1.5 bg-amber-955/80 border border-amber-500/20 text-amber-400 rounded-lg shrink-0 animate-spin">
                  <RefreshCw className="h-4 w-4" />
                </div>
              )}
              <div>
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-white">
                  {toastType === "syncing" ? "Encrypting Tunnel" : toastType === "online" ? "Cloud Sync Active" : "Offline Sanctuary Active"}
                </p>
                <p className="text-[10px] text-zinc-400 font-sans leading-normal mt-0.5">
                  {toastMessage}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      {/* INTERACTIVE ENTRANCE MESSAGE LETTER CARD */}
      <AnimatePresence>
        {showIncomingLetter && (
          <IncomingLetter onComplete={() => setShowIncomingLetter(false)} />
        )}
      </AnimatePresence>

      {/* ANIME IMMERSIVE LOADING SCREEN */}
      <AnimatePresence>
        {!showIncomingLetter && isLoading && (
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
      {!showIncomingLetter && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col min-h-screen"
        >
          {/* FLOATING TOP UTILITIES HEADER BAR */}
          <div className="fixed top-0 inset-x-0 z-40 bg-rose-50/45 backdrop-blur-md border-b border-rose-300/10 px-4 md:px-8 py-2.5 flex justify-between items-center shadow-lg">
            
            {/* Left Brand Identity & Network Selector */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 select-none">
                <Heart className="h-4 w-4 text-pink-500 fill-pink-500 animate-pulse" />
                <span className="font-serif font-black text-xs md:text-sm text-white tracking-tight">
                  Peony’s Safe Room
                </span>
              </div>

              {/* Highly Interactive Online/Offline Switcher & Indicator */}
              <button
                onClick={toggleNetworkMode}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8px] sm:text-[9.5px] font-mono uppercase tracking-wider font-bold transition-all shadow-xs cursor-pointer ${
                  toastType === "syncing"
                    ? "bg-amber-950/40 border-amber-500/30 text-amber-400"
                    : isOnline
                    ? "bg-emerald-950/40 border-emerald-500/20 text-emerald-400 hover:bg-emerald-950/65"
                    : "bg-zinc-900 border-white/5 text-zinc-400 hover:bg-zinc-800"
                }`}
                title="Toggle Online Cloud Sync vs. Offline Sanctuary Mode"
              >
                <span className="relative flex h-1.5 w-1.5 mr-0.5">
                  {isOnline && toastType !== "syncing" && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  )}
                  {toastType === "syncing" && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  )}
                  <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                    toastType === "syncing" 
                      ? "bg-amber-400" 
                      : isOnline 
                      ? "bg-emerald-400" 
                      : "bg-zinc-500"
                  }`}></span>
                </span>
                
                {toastType === "syncing" ? (
                  <span className="flex items-center gap-1">
                    <RefreshCw className="h-2.5 w-2.5 animate-spin" /> Syncing...
                  </span>
                ) : isOnline ? (
                  <span className="hidden sm:inline">Online Sync</span>
                ) : (
                  <span className="hidden sm:inline">Offline Mode</span>
                )}
                
                {/* Fallback label for tiny screens */}
                <span className="sm:hidden">{isOnline ? "On" : "Off"}</span>
              </button>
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
    </GardenProvider>
  );
}
