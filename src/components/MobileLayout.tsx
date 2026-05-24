import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Sparkles, Smile, MessageCircleHeart, BookOpen, Clock, 
  Calendar, ArrowRight, ChevronRight, ChevronLeft, ShieldCheck, CheckCircle2 
} from "lucide-react";
import { 
  DAILY_REMINDERS, COMPLIMENTS, SPECIAL_REASONS, LOVE_NOTES, 
  EMOTIONAL_TIMELINE, MEMORY_GALLERY, CUSTOM_PEONY_IMAGE, PEONY_PROFILE_IMAGE 
} from "../data";
import { triggerHeartBurst } from "./FloatingHearts";
import VirtualHug from "./VirtualHug";
import EmotionGarden from "./EmotionGarden";
import SideQuestSystem from "./SideQuestSystem";
import MascotCompanion from "./MascotCompanion";
import MoodSelector from "./MoodSelector";
import MuseumGallery from "./MuseumGallery";
import { useGarden } from "./GardenContext";
import { getMoodTheme } from "../lib/moodConfig";

export default function MobileLayout() {
  const { state } = useGarden();
  const currentMood = state.currentMood || "Peaceful";
  const theme = getMoodTheme(currentMood);

  const [activeTab, setActiveTab] = useState<"reminders" | "letters" | "reasons" | "timeline" | "memories" | "garden" | "quests" | "mood" | "museum">("reminders");
  const [complimentIdx, setComplimentIdx] = useState(0);
  const [smileCount, setSmileCount] = useState(0);
  const [showFlowers, setShowFlowers] = useState(false);
  
  // States for custom mobile carousel (Reminders)
  const [reminderIdx, setReminderIdx] = useState(0);
  
  // Letter state
  const [selectedNote, setSelectedNote] = useState<typeof LOVE_NOTES[0] | null>(null);

  const handleNextReminder = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 5, ["🌸", "💕"]);
    setReminderIdx((prev) => (prev + 1) % DAILY_REMINDERS.length);
  };

  const handlePrevReminder = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 5, ["🌸", "💕"]);
    setReminderIdx((prev) => (prev - 1 + DAILY_REMINDERS.length) % DAILY_REMINDERS.length);
  };

  const generateMobileCompliment = (e: React.MouseEvent | React.TouchEvent) => {
    triggerHeartBurst(e, 16, ["🌸", "💕", "🎀", "🧸", "✨"]);
    setComplimentIdx((prev) => (prev + 1) % COMPLIMENTS.length);
    setSmileCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen romantic-gradient flex flex-col pb-20 select-none">
      
      {/* MOBILE HERO COVER */}
      <div className="pt-8 px-6 pb-6 text-center text-rose-950 relative overflow-hidden">
        {/* Floating background blobs */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-pink-200/30 filter blur-3xl rounded-full pointer-events-none" />

        <div className="flex justify-between items-center z-10 relative mb-6">
          <div className="flex items-center gap-1.5">
            <Heart className="h-4 w-4 fill-rose-400 stroke-rose-400" />
            <span className="font-serif font-semibold text-xs tracking-wider uppercase text-rose-800">
              For Peony 🌸
            </span>
          </div>

          <div className="flex items-center gap-1 text-[10px] font-mono bg-white/50 backdrop-blur rounded-full px-2.5 py-1 border border-rose-100/40 text-rose-600 font-semibold shadow-xs">
            <Smile className="h-3.5 w-3.5 fill-pink-50" /> Smiles: {smileCount}
          </div>
        </div>

        {/* Interactive Tappable Circle Avatar */}
        <div 
          onClick={(e) => {
            triggerHeartBurst(e, 10, showFlowers ? ["💖", "✨"] : ["🌸", "💕"]);
            setShowFlowers(!showFlowers);
          }}
          className="relative mx-auto w-44 h-44 rounded-full overflow-hidden p-1.5 bg-white shadow-xl shadow-rose-100/55 border border-rose-200/40 mt-4 cursor-pointer active:scale-95 transition-all"
        >
          <div className="w-full h-full rounded-full overflow-hidden relative bg-rose-50">
            <AnimatePresence mode="wait">
              {!showFlowers ? (
                <motion.img
                  key="portrait"
                  src={PEONY_PROFILE_IMAGE}
                  alt="My Sweet Peony Portrait"
                  className="absolute inset-0 object-cover w-full h-full filter saturate-[1.05]"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <motion.img
                  key="flowers"
                  src={CUSTOM_PEONY_IMAGE}
                  alt="Watercolor Peonies for Peony"
                  className="absolute inset-0 object-cover w-full h-full filter saturate-95"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  referrerPolicy="no-referrer"
                />
              )}
            </AnimatePresence>
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-white/60 pointer-events-none" />
          <div className="absolute -bottom-1 -right-1 bg-rose-400 text-[10px] uppercase tracking-wide font-mono px-2.5 py-1 rounded-full text-white font-bold shadow-md">
            {!showFlowers ? "Tap for Garden 🌸" : "Tap for Me 💖"}
          </div>
        </div>

        <h1 className="font-serif text-2xl font-black tracking-tight text-rose-950 mt-6 leading-tight">
          To the Loveliest <span className="sparkle-text">Peony</span>
        </h1>
        <p className="text-xs text-rose-700/85 mt-2 max-w-xs mx-auto italic font-serif glass-card py-2 px-3 rounded-xl border border-rose-300/10 shadow-xs">
          “You are warm cocoa, cozy rain, and a gentle song played on the finest piano, all combined into one human.”
        </p>
      </div>

      {/* CORE MOBILE SHELF INTERACTIVES */}
      <div className="px-5 flex flex-col gap-6">

        {/* COMPLIMENT BUBBLE POP (Interactive touch area) */}
        <div 
          onClick={generateMobileCompliment}
          onTouchStart={(e) => {
            // Mobile specific bubble vibration
            triggerHeartBurst(e, 8);
          }}
          className="glass-card rounded-2xl p-5 border border-rose-350/20 hover:border-rose-450/40 text-center relative py-6 shadow-xs active:scale-98 transition-all cursor-pointer"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
            ✨ Tap for warmth
          </div>

          <div className="min-h-[105px] flex flex-col justify-center mt-2 px-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={complimentIdx}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-center"
              >
                <p className="font-serif text-sm italic text-rose-950 leading-relaxed font-semibold">
                  "{COMPLIMENTS[complimentIdx].text}"
                </p>
                <p className="text-[10px] text-pink-500 font-mono mt-2 tracking-wide">
                  {COMPLIMENTS[complimentIdx].subtext}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="text-[9px] text-rose-400 font-mono text-center mb-0 mt-4">
            Tap anywhere on this card to release happy hearts! 💕
          </div>
        </div>

        {/* EMBEDDED COZY INTUITIVE SHIELD (VIRTUAL HUGS) */}
        <div>
          <VirtualHug />
        </div>

        {/* COZY CATEGORIZED SWIPEABLE SECTIONS */}
        <div className="glass-card rounded-2xl border border-rose-350/25 overflow-hidden">
          {/* Section Selector Tabstrip */}
          <div className="flex overflow-x-auto border-b border-rose-100/60 bg-rose-200/45 scrollbar-none shrink-0 flex-nowrap">
            {[
              { id: "reminders", label: "Care 🌸" },
              { id: "mood", label: "Mood 🌈" },
              { id: "museum", label: "Museum 🏛️" },
              { id: "letters", label: "Letters 💌" },
              { id: "reasons", label: "Sparks ✨" },
              { id: "timeline", label: "Log ⏰" },
              { id: "garden", label: "Garden 🌱" },
              { id: "quests", label: "Quests 🎮" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={(e) => {
                  triggerHeartBurst(e, 4, ["🌸", "🧸"]);
                  setActiveTab(tab.id as any);
                }}
                className={`flex-1 py-3 px-4 text-xs font-serif font-black tracking-wide cursor-pointer transition-all shrink-0 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-rose-200 text-rose-800 shadow-inner border-b-2 border-pink-400 font-bold"
                    : "text-rose-600 hover:bg-rose-200/30 text-rose-550"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-4 bg-rose-300/40 text-left min-h-[300px]">
            
            {/* TAB CONTENT: REMINDERS CAROUSEL */}
            {activeTab === "reminders" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 text-center justify-between"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono tracking-widest text-pink-400 font-semibold bg-pink-100/30 px-2 py-0.5 rounded">
                    DAILY EMOTIONAL LOG
                  </span>
                  <span className="text-[10px] font-mono text-rose-400">
                    {reminderIdx + 1} of {DAILY_REMINDERS.length}
                  </span>
                </div>

                <div className="min-h-[140px] flex flex-col justify-center text-left py-2">
                  <span className="text-[10px] font-mono text-rose-500 uppercase font-bold tracking-wide">
                    {DAILY_REMINDERS[reminderIdx].trigger}
                  </span>
                  <h4 className="font-serif text-sm font-bold text-rose-950 mt-1">
                    "{DAILY_REMINDERS[reminderIdx].affirmation}"
                  </h4>
                  <p className="text-xs text-rose-800/80 mt-1 leading-relaxed">
                    {DAILY_REMINDERS[reminderIdx].reassurance}
                  </p>
                  
                  <div className="mt-4 p-2.5 bg-pink-50/50 border border-pink-100/50 rounded-xl">
                    <p className="text-[10px] font-mono text-pink-500 italic">
                      💡 Tip: {DAILY_REMINDERS[reminderIdx].comfortTip}
                    </p>
                  </div>
                </div>

                {/* Touch controls for slide */}
                <div className="flex justify-center items-center gap-6 mt-2">
                  <button
                    onClick={handlePrevReminder}
                    className="p-1.5 rounded-full border border-rose-400/30 text-rose-750 bg-rose-200 hover:bg-rose-300 shadow-xs cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[10px] font-semibold text-rose-600">
                    Sway Notes
                  </span>
                  <button
                    onClick={handleNextReminder}
                    className="p-1.5 rounded-full border border-rose-400/30 text-rose-750 bg-rose-200 hover:bg-rose-300 shadow-xs cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB CONTENT: LETTERS SHELF */}
            {activeTab === "letters" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-3"
              >
                <p className="text-[10px] font-mono uppercase tracking-widest text-pink-500 font-semibold text-center mb-1">
                  Tap to Unfold an Envelope 💌
                </p>

                {LOVE_NOTES.map((note) => (
                  <div
                    key={note.id}
                    onClick={(e) => {
                      triggerHeartBurst(e, 8, ["💝", "🌸"]);
                      setSelectedNote(note);
                    }}
                    className="p-3 bg-rose-200 border border-rose-300/20 rounded-xl shadow-xs text-left active:scale-98 transition-transform cursor-pointer hover:border-pink-400/50"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-mono text-pink-400 tracking-tight">
                        {note.date}
                      </span>
                      <Calendar className="h-3 w-3 text-pink-300" />
                    </div>
                    <h4 className="font-serif text-xs font-extrabold text-rose-950">
                      {note.title}
                    </h4>
                    <p className="text-[10px] text-rose-800/70 truncate mt-1">
                      {note.excerpt}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* TAB CONTENT: SPARKS (Reasons Why Special) */}
            {activeTab === "reasons" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-3"
              >
                {SPECIAL_REASONS.map((reason) => (
                  <div
                    key={reason.id}
                    className={`p-3 bg-black/40 border ${theme.border} py-3.5 rounded-xl shadow relative overflow-hidden`}
                  >
                    <div className="absolute top-1 right-2 text-xl filter drop-shadow opacity-60">
                      {reason.emoji}
                    </div>
                    <h4 className={`font-serif text-xs font-bold mb-1 pr-6 ${theme.textHeading}`}>
                      {reason.title}
                    </h4>
                    <p className={`text-[10px] leading-relaxed font-sans pr-4 ${theme.textSecondary}`}>
                      {reason.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* TAB CONTENT: TIMELINE LOG */}
            {activeTab === "timeline" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative border-l border-pink-100 pl-4 py-2 ml-2 flex flex-col gap-6"
              >
                {EMOTIONAL_TIMELINE.map((item) => (
                  <div key={item.id} className="relative">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-pink-300 border border-white flex items-center justify-center shadow-xs">
                      <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                    </div>

                    <span className="text-[9px] font-mono bg-pink-50 border border-pink-100 text-pink-600 font-semibold uppercase px-1.5 py-0.5 rounded">
                      {item.timeOfDay.split("—")[0]}
                    </span>

                    <h4 className="font-serif text-xs font-bold text-rose-950 mt-1">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-rose-800/70 font-sans leading-tight mt-0.5">
                      {item.description}
                    </p>
                    <p className="text-[10px] font-serif italic text-rose-500/80 mt-1">
                      “{item.quote}”
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "garden" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 text-left"
              >
                <EmotionGarden />
              </motion.div>
            )}

            {activeTab === "quests" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 text-left"
              >
                <SideQuestSystem />
                
                <div className="mt-6 pt-4 border-t border-rose-450/15">
                  <MascotCompanion />
                </div>
              </motion.div>
            )}

            {activeTab === "mood" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-4 text-left"
              >
                <MoodSelector />
              </motion.div>
            )}

            {activeTab === "museum" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-4 text-left"
              >
                <MuseumGallery />
              </motion.div>
            )}

          </div>
        </div>

        {/* MEMORY MINI FRAMES */}
        <div>
          <div className="flex items-center gap-1.5 mb-2 pl-1 select-none">
            <Sparkles className="h-3.5 w-3.5 text-rose-400" />
            <h3 className="font-serif text-xs font-extrabold text-rose-900 tracking-wide uppercase">
              Peony's Heart Chest
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {MEMORY_GALLERY.map((mem) => (
              <div
                key={mem.id}
                className="glass-card p-2.5 rounded-lg border border-rose-300/15 shadow-xs text-left"
              >
                <div className={`py-4 rounded bg-gradient-to-b ${mem.gradient} flex items-center justify-center mb-2 aspect-square relative`}>
                  <div className="absolute top-1 left-1 bg-white/60 backdrop-blur font-mono text-[8px] text-rose-600/80 font-bold uppercase rounded px-1">
                    {mem.season}
                  </div>
                  <span className="text-3xl filter drop-shadow">{mem.emoji}</span>
                </div>
                <h4 className="font-serif text-[11px] font-black tracking-tight text-rose-950">
                  {mem.title}
                </h4>
                <p className="text-[9px] text-rose-800/80 leading-tight font-sans mt-0.5">
                  {mem.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* COMFORT STATS */}
        <div className="glass-card p-4 rounded-xl border border-rose-350/20 text-center select-none py-6 mt-8">
          <Heart className="h-6 w-6 text-pink-400 fill-pink-300 mx-auto animate-pulse-slow mb-2" />
          <h4 className="font-serif text-sm font-bold text-rose-950">
            A Safe Room for Peony 🌸
          </h4>
          <p className="text-[10px] text-rose-800/70 italic leading-relaxed font-serif max-w-xs mx-auto mt-1">
            "You can return here anytime the world feels too noisy. This space is yours, forever holding you safe."
          </p>
          <div className="text-[8px] font-mono uppercase tracking-widest text-rose-500 mt-4">
            Forever Cherished • Made with Love
          </div>
        </div>

      </div>

      {/* FULL NOTE DIALOG OVERLAY (Mobile) */}
      <AnimatePresence>
        {selectedNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div
              onClick={() => setSelectedNote(null)}
              className="absolute inset-0 bg-rose-950/20 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="relative w-full max-w-sm bg-rose-200/95 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-rose-450/40 z-11 text-left flex flex-col focus:outline-none"
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="absolute top-0 inset-x-6 h-1.5 bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 rounded-b-md" />

              <div className="flex items-center justify-between border-b border-rose-100/60 pb-3 mb-4">
                <span className="font-mono text-[8px] text-pink-500 uppercase tracking-widest">
                  Letter to Peony
                </span>
                <button
                  onClick={() => setSelectedNote(null)}
                  className="text-[9px] font-mono py-0.5 px-1.5 border border-rose-200 hover:bg-rose-50 rounded cursor-pointer transition-all"
                >
                  Close
                </button>
              </div>

              <div className="max-h-[300px] overflow-y-auto pr-1">
                <h3 className="font-serif text-md font-bold text-rose-950 mb-3">
                  {selectedNote.title}
                </h3>
                <p className="font-serif text-xs leading-relaxed text-rose-900 whitespace-pre-wrap italic">
                  {selectedNote.fullContent}
                </p>
                <p className="font-serif text-[11px] text-pink-600 font-bold text-right mt-6 mr-2 italic">
                  — {selectedNote.signature}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
