import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, Send, MailOpen, AlertCircle, Flower2, Clock } from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";

interface IncomingLetterProps {
  onComplete: () => void;
}

export default function IncomingLetter({ onComplete }: IncomingLetterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasClickedLetIn, setHasClickedLetIn] = useState(false);

  // Trigger expansion with interactive burst
  const handleOpenClick = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 35, ["🌷", "💌", "💖", "✨", "🌸", "🥰", "🧁", "🐾"]);
    setIsExpanded(true);
  };

  // Exit transition after clicking enter
  const handleProceed = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 20, ["✨", "🌸", "🐾", "💞", "💫", "🍯"]);
    setHasClickedLetIn(true);
    setTimeout(() => {
      onComplete();
    }, 700); // match fade-out duration
  };

  // Content lines for staggered typing animations
  const lines = [
    { text: "Out of all the people in this world, this tiny space on the internet chose your name first.", delay: 0.6 },
    { text: "Every animation, every color, every little detail here exists because someone wanted you to smile today.", delay: 1.8 },
    { text: "So if life gets heavy sometimes, come back here okay?", delay: 3.2 },
    { text: "This place will always remind you that you are loved, appreciated, and never forgotten. ♡", delay: 4.4 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center romantic-gradient px-4 sm:px-6 overflow-hidden select-none">
      
      {/* Decorative ambient background spots */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-pink-500/10 filter blur-[80px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px]- h-[250px] rounded-full bg-rose-400/10 filter blur-[100px] pointer-events-none animate-pulse-slow" />

      {/* Floating Sparkle Symbols */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 12 + 10}px`,
            }}
            animate={{ 
              y: [0, -15, 0], 
              opacity: [0.3, 0.8, 0.3],
              rotate: [0, 180, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✦
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!isExpanded ? (
          /* ================= UNOPENED ENVELOPE / CARD STATE ================= */
          <motion.div
            key="sealed-envelope"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15, y: -20 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="w-full max-w-md relative z-10 p-1 rounded-3xl bg-gradient-to-tr from-pink-400/20 via-rose-300/10 to-transparent border border-pink-400/20 shadow-2xl"
          >
            <div className="glass-card rounded-[22px] px-8 py-10 text-center flex flex-col items-center justify-center relative overflow-hidden group">
              
              {/* Envelope back flap visual mockup */}
              <div className="absolute -top-12 inset-x-0 h-24 bg-gradient-to-b from-white/5 to-transparent rounded-b-full pointer-events-none opacity-40 group-hover:bg-white/10 transition-colors" />

              {/* Pulsing Peony Brand Center */}
              <motion.div
                className="relative cursor-pointer mb-6"
                onClick={handleOpenClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-18 h-18 rounded-full bg-pink-950/50 border border-pink-400/40 flex items-center justify-center shadow-lg shadow-pink-500/20">
                  <Flower2 className="h-9 w-9 text-pink-400 fill-pink-500/20 animate-spin-slow" />
                </div>
                <div className="absolute -inset-1.5 rounded-full border-2 border-dashed border-pink-450/40 animate-ping opacity-60 pointer-events-none" />
              </motion.div>

              {/* Primary Greeting */}
              <h1 className="font-serif text-3xl font-black text-rose-900 leading-tight mb-2">
                🌷 Hi, Peony...
              </h1>

              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block mb-6 font-semibold select-none">
                A warm digital letter is waiting
              </p>

              {/* Glowing Interactive Click Me Prompt */}
              <motion.button
                onClick={handleOpenClick}
                className="relative py-2 px-6 rounded-full font-mono text-xs font-black tracking-widest uppercase cursor-pointer border border-pink-450/30 text-pink-400 bg-pink-950/40 shadow-md shadow-pink-950 hover:bg-pink-450/15 hover:border-pink-400 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                animate={{
                  boxShadow: ["0 0 0px rgba(255, 61, 127, 0.2)", "0 0 15px rgba(255, 61, 127, 0.55)", "0 0 0px rgba(255, 61, 127, 0.2)"]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut"
                }}
              >
                (click me)
              </motion.button>
              
              <div className="mt-8 text-[9px] font-mono text-zinc-500 flex items-center gap-1">
                <span>With sweet affection from Camz</span>
                <span>♥</span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================= EXPANDED COMPANION SCROLL ================= */
          <motion.div
            key="opened-companion"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={hasClickedLetIn ? { opacity: 0, scale: 1.05, y: -20 } : { opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full max-w-xl relative z-10 p-1.5 rounded-3xl bg-gradient-to-tr from-pink-400/30 via-purple-300/10 to-transparent border border-pink-400/20 shadow-2xl my-4"
          >
            <div className="glass-card rounded-[20px] p-6 sm:p-8 md:p-10 text-left relative overflow-hidden flex flex-col justify-between max-h-[90vh]">
              
              {/* Internal decorative stamp */}
              <div className="absolute top-4 right-4 text-xs font-mono font-bold text-pink-450/20 flex flex-col items-end opacity-40">
                <MailOpen className="h-6 w-6 stroke-1.5 mb-1" />
                <span>CONFIDENTIAL</span>
                <span>PEONY 1-OF-1</span>
              </div>

              {/* Letter Heading */}
              <div className="flex items-center gap-2 border-b border-pink-400/10 pb-4 mb-6">
                <span className="text-2xl animate-pulse">🌷</span>
                <div>
                  <h2 className="font-serif text-lg font-black text-rose-900">
                    Hi, Peony...
                  </h2>
                  <span className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase">
                    Deliveries of the digital sanctuary
                  </span>
                </div>
              </div>

              {/* Letter Body Scroll area */}
              <div className="overflow-y-auto pr-2 mb-6 space-y-5 scrollbar-thin">
                
                {/* Intro Line */}
                <motion.div
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="flex items-start gap-2 text-pink-400"
                >
                  <span className="text-xl shrink-0 mt-0.5 select-none text-rose-500">💌</span>
                  <p className="font-serif text-sm sm:text-base font-black leading-relaxed text-pink-400">
                    This message was created only for you.
                  </p>
                </motion.div>

                {/* Staggered poetic paragraphs */}
                {lines.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: line.delay, duration: 0.8 }}
                    className="pl-7"
                  >
                    <p className="font-serif text-sm leading-relaxed text-zinc-200">
                      {line.text}
                    </p>
                  </motion.div>
                ))}

                {/* Signature Block */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 5.4, duration: 0.7 }}
                  className="pt-4 border-t border-white/5 flex justify-between items-end"
                >
                  <div className="text-[10px] font-mono text-zinc-500 text-left">
                    <div>Origin coordinate: Safe Haven</div>
                    <div>Sent via absolute adoration</div>
                  </div>

                  <div className="text-right">
                    <span className="font-serif text-[11px] text-zinc-400 italic block mb-0.5">Always here, always listening</span>
                    <span className="font-serif text-base font-black text-rose-500 tracking-tight">
                      -Camz ♡
                    </span>
                  </div>
                </motion.div>

              </div>

              {/* Enter Button Action */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 6.0, duration: 0.6 }}
                className="pt-2"
              >
                <button
                  onClick={handleProceed}
                  className="w-full py-3 bg-gradient-to-r from-pink-400 to-rose-450 hover:from-pink-500 hover:to-rose-550 text-white font-mono text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg hover:shadow-pink-500/20 active:scale-99 cursor-pointer flex items-center justify-center gap-2 border border-white/10"
                >
                  <Heart className="h-4 w-4 fill-current text-white animate-pulse" /> Step Inside My Heart 🌱
                </button>
                <span className="text-[9px] font-mono text-zinc-500 text-center block mt-2">
                  Unpacks glowing stardust, peaceful ambient synth, & customizable flowerbeds.
                </span>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
