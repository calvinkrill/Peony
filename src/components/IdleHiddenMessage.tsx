import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Key, Heart, Sparkles, HelpCircle, CornerDownRight, X } from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";
import { useGarden } from "./GardenContext";
import { getMoodTheme } from "../lib/moodConfig";

export default function IdleHiddenMessage() {
  const { state } = useGarden();
  const currentMood = state.currentMood || "Peaceful";
  const theme = getMoodTheme(currentMood);

  const [isIdle, setIsIdle] = useState(false);
  const [secondsIdle, setSecondsIdle] = useState(0);

  const isIdleRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const secondsTimerRef = useRef<number | null>(null);

  // Keep ref in sync so our event listener closure has access to the updated state without re-binding.
  useEffect(() => {
    isIdleRef.current = isIdle;
  }, [isIdle]);

  useEffect(() => {
    // Reset function
    const resetTimer = () => {
      // CRITICAL: If the hidden message is already showing, do NOT close it automatically.
      // This allows users to read, interact, and click close triggers manually.
      if (isIdleRef.current) return;

      setIsIdle(false);
      setSecondsIdle(0);

      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (secondsTimerRef.current) window.clearInterval(secondsTimerRef.current);

      // Start the 60 seconds idle trigger timer
      timerRef.current = window.setTimeout(() => {
        setIsIdle(true);
      }, 60000); // 60 seconds

      // Track exact seconds increment for internal counting
      secondsTimerRef.current = window.setInterval(() => {
        setSecondsIdle((prev) => prev + 1);
      }, 1000);
    };

    // Activity event listeners
    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"];
    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    // Run first timer setup
    resetTimer();

    // Listener for manual triggers
    const triggerHandler = () => {
      setIsIdle(true);
    };
    window.addEventListener("trigger_hidden_message", triggerHandler);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (secondsTimerRef.current) window.clearInterval(secondsTimerRef.current);
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
      window.removeEventListener("trigger_hidden_message", triggerHandler);
    };
  }, []);

  const handleClose = (e: React.MouseEvent) => {
    // Burst beautiful icons according to the theme
    const themeEmotes = theme.primary === "blue" 
      ? ["💙", "🌧️", "💧", "✨", "🔑"] 
      : theme.primary === "orange"
      ? ["🧡", "🔥", "⚡", "✨", "🔑"]
      : theme.primary === "purple"
      ? ["💜", "💤", "💫", "✨", "🔑"]
      : theme.primary === "teal"
      ? ["💚", "🍃", "🌊", "✨", "🔑"]
      : theme.primary === "amber"
      ? ["💛", "☀️", "🌟", "✨", "🔑"]
      : theme.primary === "indigo"
      ? ["💙", "🌌", "🔮", "✨", "🔑"]
      : ["💖", "🌸", "⭐", "✨", "🔑"];

    triggerHeartBurst(e, 25, themeEmotes);
    setIsIdle(false);
    setSecondsIdle(0);
  };

  return (
    <AnimatePresence>
      {isIdle && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="fixed inset-0 z-50 bg-black/98 backdrop-blur-md flex items-center justify-center px-6 overflow-y-auto select-none"
        >
          {/* Subtle slow spinning stellar dust particle background tuned to the current theme */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-45">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute ${theme.textPrimary} text-xs text-center font-mono select-none`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-30, 30, -30],
                  opacity: [0.12, 0.65, 0.12],
                  scale: [0.85, 1.3, 0.85],
                }}
                transition={{
                  duration: 5 + Math.random() * 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {theme.primary === "blue" ? "💧" : theme.primary === "orange" ? "🔥" : theme.primary === "purple" ? "🔮" : theme.primary === "teal" ? "🍃" : theme.primary === "amber" ? "☀️" : theme.primary === "indigo" ? "🌌" : "🌸"}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ type: "spring", stiffness: 100, damping: 22, delay: 0.2 }}
            className={`w-full max-w-lg relative p-1 rounded-3xl bg-gradient-to-tr from-black via-zinc-900 to-zinc-800 border ${theme.border} shadow-2xl my-8 text-left`}
          >
            {/* Ambient light spill behind the card matching the current theme color */}
            <div className={`absolute -inset-1 blur-xl opacity-20 -z-10 rounded-3xl ${theme.bgLight}`} />

            <div className="bg-[#0b080c]/98 rounded-[22px] p-6 sm:p-8 md:p-10 relative overflow-hidden space-y-6 border border-white/5">
              
              {/* Top Banner Secret Indicator */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className={`p-2 bg-black/50 rounded-xl border ${theme.border} ${theme.textPrimary}`}>
                    <Key className="h-4.5 w-4.5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif text-[13px] font-black text-white tracking-wide uppercase flex items-center gap-1.5">
                      🗝 Hidden Message Found...
                    </h3>
                    <p className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest">
                      Uncovered via 60s screen stillness detection
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="p-1.5 px-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-[10px] font-mono text-zinc-400 hover:text-white cursor-pointer transition-colors"
                  title="Close and resume"
                >
                  ✕
                </button>
              </div>

              {/* Poetic Message Box */}
              <div className="space-y-4 font-serif text-sm leading-relaxed text-zinc-205">
                <p className={`font-bold italic border-l-2 pl-3 ${theme.textPrimary} ${theme.borderHighlight || theme.border}`}>
                  If you discovered this, it means you stayed a little longer.
                </p>

                <p className="pl-3 text-zinc-350">
                  Most people would have left already, but you stayed.
                </p>

                <div className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-3 font-serif">
                  <p className={`text-xs font-bold font-mono uppercase tracking-widest ${theme.textPrimary}`}>
                     So here’s the truth the website was hiding:
                  </p>
                  
                  <p className="italic text-zinc-100 font-bold">
                    You are deeply appreciated in ways you probably don’t notice.
                  </p>

                  <div className="space-y-1 text-sm text-zinc-300 pl-4 border-l border-white/5 font-serif">
                    <div>The way you speak,</div>
                    <div>the way you care,</div>
                    <div>the way your presence changes the mood of a room...</div>
                  </div>

                  <p className="text-xs font-mono text-zinc-400 font-medium flex items-center gap-1.5">
                    <CornerDownRight className={`h-3.5 w-3.5 shrink-0 ${theme.textPrimary}`} />
                    <span>someone noticed all of it.</span>
                  </p>
                </div>

                <p className="pl-3 text-zinc-350">
                  And maybe this website was never just a website.
                </p>

                <p className={`font-bold pl-3 ${theme.textAccent}`}>
                  Maybe it was a quiet reminder that you matter more than you think. 🌸
                </p>
              </div>

              {/* Bottom footer and dismiss button */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-zinc-500">
                  <Sparkles className={`h-3 w-3 animate-spin-slow ${theme.textPrimary}`} />
                  <span>Stayed idle for {secondsIdle} seconds ({currentMood} Theme)</span>
                </div>

                <button
                  onClick={handleClose}
                  className={`px-4 py-2 bg-gradient-to-r ${theme.gradientBtn} text-white font-mono text-[10px] uppercase font-black tracking-widest rounded-xl transition-all hover:shadow-lg cursor-pointer text-center`}
                >
                  Keep Exploring 🌸
                </button>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
