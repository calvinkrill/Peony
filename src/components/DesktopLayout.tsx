import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Sparkles, Smile, MessageCircleHeart, BookOpen, Clock, 
  ChevronRight, Calendar, ArrowRight, CornerDownLeft, Volume2, ShieldCheck, CheckCircle2 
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
import { MOODS_DATA, getMoodTheme } from "../lib/moodConfig";

export default function DesktopLayout() {
  const { state } = useGarden();
  const currentMood = state.currentMood || "Peaceful";
  const activeDetail = MOODS_DATA[currentMood] || MOODS_DATA.Peaceful;
  const theme = getMoodTheme(currentMood);

  const [complimentIdx, setComplimentIdx] = useState(0);
  const [smileCount, setSmileCount] = useState(0);
  const [selectedNote, setSelectedNote] = useState<typeof LOVE_NOTES[0] | null>(null);
  const [activeReminderIdx, setActiveReminderIdx] = useState(0);
  const [currentTime, setCurrentTime] = useState("");
  const [rightTab, setRightTab] = useState<"archives" | "garden" | "quests" | "mood" | "museum">("archives");

  // Live time ticker to ground Peony in safety
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleComplimentClick = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 14, ["💕", "🌸", "💖", "✨", "🎀"]);
    setComplimentIdx((prev) => (prev + 1) % COMPLIMENTS.length);
    setSmileCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen romantic-gradient flex overflow-hidden relative">
      {/* Dynamic Ambient Underlay themed to user's active mood */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${activeDetail.bgGradient} opacity-25 pointer-events-none transition-all duration-1000 z-0`} 
      />
      
      {/* LEFT PANE - Cinematic Cover Dashboard (Fixed) */}
      <div className="w-[42%] h-screen relative flex flex-col justify-between p-12 border-r border-rose-100/50 bg-white/20 select-none z-10">
        
        {/* Floating Sparkle element */}
        <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-rose-200/20 mix-blend-multiply filter blur-3xl rounded-full animate-pulse-slow pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex flex-col gap-1 text-left">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <Heart className="h-5 w-5 fill-rose-400 stroke-rose-400" />
              </motion.div>
              <span className="font-serif font-semibold text-rose-800 tracking-wider text-sm uppercase">
                Sanctuary for Peony 🌸
              </span>
            </div>
            {/* Interactive Mood Pill */}
            <button
              onClick={(e) => {
                triggerHeartBurst(e, 8, [activeDetail.emoji, "🌸"]);
                setRightTab("mood");
              }}
              className="mt-1 flex items-center gap-1.5 bg-rose-100/80 hover:bg-rose-200 transition-colors px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-rose-700/90 hover:text-rose-800 border border-rose-350/40 cursor-pointer shadow-sm text-center self-start"
            >
              <span>Vibe: {activeDetail.emoji} {activeDetail.label}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] text-rose-500/80 bg-rose-50/70 border border-rose-100 rounded-full px-3 py-1">
            <Clock className="h-3 w-3 animate-pulse" />
            <span>Cozy Time: {currentTime || "Sunset"}</span>
          </div>
        </div>

        {/* Central Cinematic Overlapping Polaroids */}
        <div className="relative z-10 flex-1 flex flex-col justify-center items-center py-6">
          <div className="relative w-72 h-[340px] flex items-center justify-center">
            
            {/* 1st Polaroid: Blooming Peonies (Back Card) */}
            <motion.div 
              className="absolute bg-rose-200 p-3 pb-8 rounded-xl shadow-lg border border-rose-300/30 w-56 transform"
              initial={{ rotate: -15, scale: 0.9, opacity: 0, x: -20 }}
              animate={{ rotate: -8, scale: 1, opacity: 1, x: -10 }}
              transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
              whileHover={{ rotate: -4, scale: 1.05, zIndex: 12, y: -10 }}
            >
              <div className="relative rounded-lg overflow-hidden h-44 bg-rose-50 border border-rose-50">
                <img
                  src={CUSTOM_PEONY_IMAGE}
                  alt="Charming Blooming Peonies for Peony"
                  className="object-cover w-full h-full filter saturate-[0.95]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-serif text-[11px] text-center text-rose-500 mt-2 font-semibold italic">
                Peony's Garden 🌸
              </p>
            </motion.div>

            {/* 2nd Polaroid: Her Gorgeous Portrait (Front Card) */}
            <motion.div 
              className="absolute bg-rose-200 p-3 pb-8 rounded-xl shadow-xl border border-rose-300/30 w-56 transform z-10"
              initial={{ rotate: 15, scale: 0.9, opacity: 0, x: 20 }}
              animate={{ rotate: 6, scale: 1, opacity: 1, x: 10 }}
              transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 100 }}
              whileHover={{ rotate: 2, scale: 1.06, zIndex: 12, y: -10 }}
              onClick={(e) => {
                triggerHeartBurst(e, 12, ["💖", "🌸", "✨"]);
              }}
            >
              <div className="relative rounded-lg overflow-hidden h-44 bg-rose-50 border border-rose-50">
                <img
                  src={PEONY_PROFILE_IMAGE}
                  alt="My Sweet Peony Portrait"
                  className="object-cover w-full h-full filter saturate-[1.05]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-serif text-[11px] text-center text-rose-600 mt-2 font-bold uppercase tracking-wider">
                My Beautiful Star 💖
              </p>
              <div className="absolute top-1 right-1 bg-pink-500 text-[8px] px-1.5 py-0.5 text-white font-mono rounded font-semibold uppercase tracking-wider">
                Tap Me
              </div>
            </motion.div>

          </div>

          <div className="mt-4 text-center max-w-sm">
            <h1 className="font-serif text-3xl xl:text-4xl font-extrabold tracking-tight text-rose-950 leading-tight">
              To the most lovely, <br />
              <span className="sparkle-text">sweetest Peony</span> 🌸
            </h1>
            <p className="text-xs text-rose-600/70 italic mt-3 font-serif">
              “In a universe full of spinning rocks and endless stars, there is a glowing room in my thoughts that belongs only to you.”
            </p>
          </div>
        </div>

        {/* Bottom micro quote display */}
        <div className="relative z-10 text-center border-t border-rose-100/40 pt-4 flex flex-col items-center gap-1.5">
          <p className="text-[11px] font-mono text-rose-400 uppercase tracking-widest">
            Always remember:
          </p>
          <p className="text-xs text-rose-800/80 font-medium">
            You are deeply, safely, and beautifully loved. 🧸
          </p>
        </div>

      </div>

      {/* RIGHT PANE - Immersive Storytelling Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto h-screen relative px-16 py-14">
        
        {/* Sub-Header Greeting */}
        <div className="mb-12 flex justify-between items-center glass-card p-4 rounded-xl shadow-md">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-rose-500 font-semibold mb-1">
              Your Digital Sanctuary
            </h2>
            <p className="text-lg font-serif italic text-rose-950">
              Take a quiet moment. Sit back, smile, and let this warmth wrap around you.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-rose-700 font-mono bg-pink-100/50 px-3 py-1.5 rounded-full border border-pink-200/40 shadow-sm animate-bounce-slow">
            <Smile className="h-4 w-4 text-pink-500 animate-pulse" /> Smile Meter: {smileCount}
          </div>
        </div>

        {/* Cinematic Tab Selector */}
        <div className="mb-8 flex bg-rose-250/20 p-1.5 rounded-full border border-pink-400/10 max-w-3xl shadow-sm">
          {[
            { id: "archives", label: "Sanctuary Archives 💌" },
            { id: "mood", label: "Mood Companion 🌈" },
            { id: "museum", label: "Museum Gallery 🏛️" },
            { id: "garden", label: "Magical Garden 🌸" },
            { id: "quests", label: "Side Quests 🎮" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={(e) => {
                triggerHeartBurst(e, 8, ["🌸", "✨", "💖"]);
                setRightTab(tab.id as any);
              }}
              className={`flex-1 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full cursor-pointer transition-all ${
                rightTab === tab.id
                  ? `bg-gradient-to-r ${theme.gradientBtn} text-white shadow`
                  : "text-rose-600 hover:text-rose-950 hover:bg-rose-250/25"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {rightTab === "archives" && (
            <motion.div
              key="archives"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 xl:grid-cols-2 gap-8"
            >
          
          {/* SECTION 1: Daily Reminder (Acoustic Warmth) */}
          <div className="col-span-1 xl:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-4 w-4 text-rose-400" />
              <h3 className="font-serif text-lg font-bold text-rose-900 tracking-wide uppercase text-xs">
                Gentle Reminders for Peony
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DAILY_REMINDERS.map((reminder, idx) => (
                <motion.div
                  key={reminder.id}
                  onClick={() => setActiveReminderIdx(idx)}
                  className={`p-5 rounded-2xl cursor-pointer text-left transition-all border outline-none ${
                    activeReminderIdx === idx
                      ? "glass-card-darker border-rose-300 shadow-md transform -translate-y-0.5"
                      : "glass-card border-white/40 hover:border-rose-100 hover:bg-white/40 shadow-sm"
                  }`}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold bg-rose-100 text-rose-500 px-2 py-0.5 rounded-full font-mono uppercase">
                      {reminder.trigger}
                    </span>
                    <CheckCircle2 className={`h-4 w-4 transition-colors ${activeReminderIdx === idx ? "text-pink-500" : "text-rose-100"}`} />
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-rose-900 mb-1">
                    "{reminder.affirmation}"
                  </h4>
                  <p className="text-xs text-rose-700/80 leading-relaxed mb-3">
                    {reminder.reassurance}
                  </p>
                  <p className="text-[10px] font-mono text-pink-500 italic bg-white/40 p-2 rounded-lg border border-pink-100/50">
                    💡 Comfort Tip: {reminder.comfortTip}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 2: Interactive Compliment Button */}
          <div className="col-span-1">
            <div className="flex flex-col items-center justify-center p-6 rounded-2xl glass-card border border-rose-100 h-full text-center relative overflow-hidden group min-h-[300px]">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-50/20 to-rose-100/20 pointer-events-none group-hover:scale-105 transition-transform duration-700" />
              
              <div className="absolute top-2 left-2 flex items-center text-[10px] uppercase tracking-wider font-mono text-pink-400 bg-pink-50/50 px-2 py-0.5 rounded-full">
                <MessageCircleHeart className="h-3 w-3 mr-1 text-pink-400 fill-pink-100/10" /> Compliment box
              </div>

              <div className="mb-6">
                <div className="w-14 h-14 rounded-full bg-pink-50 flex items-center justify-center mx-auto shadow-sm">
                  <Smile className="h-7 w-7 text-rose-400" />
                </div>
              </div>

              <h3 className="font-serif text-lg xl:text-xl font-medium text-rose-700/80 mb-2">
                Healing Compliment Sparkler
              </h3>
              
              <div className="min-h-[100px] flex flex-col justify-center px-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={complimentIdx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-serif text-sm italic text-rose-950 font-medium">
                      "{COMPLIMENTS[complimentIdx].text}"
                    </p>
                    <p className="text-[11px] text-pink-500 font-mono mt-2 font-medium">
                      ~ {COMPLIMENTS[complimentIdx].subtext}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                onClick={handleComplimentClick}
                className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white font-medium text-xs tracking-wider uppercase shadow-pink-100/60 shadow-lg hover:shadow-xl hover:scale-102 transform cursor-pointer transition-all active:scale-98"
              >
                Press here for warmth ✨
              </button>
            </div>
          </div>

          {/* SECTION 3: Dedicated Hug Section (Virtual Hugs) */}
          <div className="col-span-1">
            <VirtualHug />
          </div>

          {/* SECTION 4: Unfolding Secret Letters */}
          <div className="col-span-1 xl:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-4 w-4 text-rose-400" />
              <h3 className="font-serif text-sm font-bold text-rose-900 tracking-wide uppercase">
                Floating Secret Love Notes
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LOVE_NOTES.map((note) => (
                <motion.div
                  key={note.id}
                  className="glass-card rounded-2xl p-5 border border-rose-300/20 hover:border-pink-400/40 hover:bg-rose-200/50 shadow-md transition-all text-left flex flex-col justify-between"
                  style={{ minHeight: "200px" }}
                  whileHover={{ y: -5 }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-medium text-pink-400 uppercase">
                        {note.date}
                      </span>
                      <Calendar className="h-3.5 w-3.5 text-pink-200" />
                    </div>
                    <h4 className="font-serif text-sm font-bold text-rose-900 mb-1.5">
                      {note.title}
                    </h4>
                    <p className="text-xs text-rose-800/70 font-serif leading-relaxed line-clamp-3">
                      {note.excerpt}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      triggerHeartBurst(e, 8, ["💌", "✨", "🌸"]);
                      setSelectedNote(note);
                    }}
                    className="mt-4 flex items-center gap-1.5 text-[10px] text-pink-500 font-mono tracking-wider font-semibold uppercase hover:text-pink-600 transition-colors pointer-events-auto cursor-pointer self-start"
                  >
                    Open Letter <ArrowRight className="h-3 w-3" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 5: "Reasons Why You're Special" Grid */}
          <div className="col-span-1 xl:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Heart className={`h-4 w-4 ${theme.textPrimary} fill-current`} />
              <h3 className={`font-serif text-sm font-bold tracking-wide uppercase ${theme.textHeading}`}>
                What makes you incredibly special, Peony
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SPECIAL_REASONS.map((reason) => (
                <div
                  key={reason.id}
                  className={`glass-card border ${theme.border} ${theme.borderHover} p-5 rounded-2xl shadow-md ${theme.shadow} transition-all relative overflow-hidden group`}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-full flex items-center justify-end pr-3 pt-3 pointer-events-none group-hover:scale-110 transition-transform">
                    <span className="text-xl filter drop-shadow">{reason.emoji}</span>
                  </div>

                  <h4 className={`font-serif text-sm font-bold mb-2 ${theme.textHeading}`}>
                    {reason.title}
                  </h4>
                  <p className={`text-xs leading-relaxed font-sans pr-4 ${theme.textSecondary}`}>
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 6: Appreciation Timeline (Hourly Love) */}
          <div className="col-span-1 xl:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-rose-400" />
              <h3 className="font-serif text-sm font-bold text-rose-900 tracking-wide uppercase">
                Your Day, Wrapped in Devotion
              </h3>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-rose-100">
              <div className="relative border-l-2 border-pink-100 pl-6 ml-4 flex flex-col gap-8">
                {EMOTIONAL_TIMELINE.map((item) => (
                  <div key={item.id} className="relative text-left">
                    {/* Circle marker on line */}
                    <div className="absolute -left-[32px] top-1 w-4 h-4 rounded-full bg-pink-300 border-2 border-white flex items-center justify-center shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    </div>

                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-pink-50 border border-pink-100 text-pink-600 font-semibold uppercase">
                        {item.timeOfDay}
                      </span>
                    </div>

                    <h4 className="font-serif text-sm font-semibold text-rose-950">
                      {item.title}
                    </h4>
                    <p className="text-xs text-rose-800/70 mb-2 leading-relaxed max-w-2xl font-sans">
                      {item.description}
                    </p>
                    <p className="text-xs font-serif italic text-rose-600/60 bg-pink-100/10 py-1.5 px-3 border-l-2 border-pink-300">
                      “{item.quote}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 7: Memory Gallery */}
          <div className="col-span-1 xl:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-rose-400" />
              <h3 className="font-serif text-sm font-bold text-rose-900 tracking-wide uppercase">
                Our Memory & Comfort Chest
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {MEMORY_GALLERY.map((mem) => (
                <div
                  key={mem.id}
                  className="glass-card p-3.5 pb-6 rounded-lg shadow-sm border border-rose-300/20 text-left cursor-default transform hover:rotate-1 hover:scale-102 transition-all"
                >
                  <div className={`p-4 rounded-md bg-gradient-to-b ${mem.gradient} aspect-square flex items-center justify-center relative overflow-hidden mb-3`}>
                    <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-white/60 backdrop-blur font-mono text-[9px] text-rose-600 font-bold uppercase tracking-wider">
                      {mem.season}
                    </div>

                    <div className="text-5xl filter drop-shadow">{mem.emoji}</div>
                  </div>

                  <h4 className="font-serif text-sm font-bold text-rose-950 mb-1">
                    {mem.title}
                  </h4>
                  <p className="text-[11px] text-rose-800/70 font-sans leading-relaxed">
                    {mem.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

            </motion.div>
          )}

          {rightTab === "garden" && (
            <motion.div
              key="garden"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="glass-card p-6 rounded-2xl border border-rose-105/10 shadow-xl col-span-1 xl:col-span-2"
            >
              <EmotionGarden />
            </motion.div>
          )}

          {rightTab === "quests" && (
            <motion.div
              key="quests"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 xl:grid-cols-2 gap-6 col-span-1 xl:col-span-2"
            >
              <div className="col-span-1 glass-card p-6 rounded-2xl border border-rose-105/10 shadow-xl">
                <SideQuestSystem />
              </div>
              <div className="col-span-1 glass-card p-6 rounded-2xl border border-rose-105/10 shadow-xl">
                <MascotCompanion />
              </div>
            </motion.div>
          )}

          {rightTab === "mood" && (
            <motion.div
              key="mood"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="glass-card p-6 rounded-2xl border border-rose-105/10 bg-white/40 shadow-xl col-span-1 xl:col-span-2"
            >
              <MoodSelector />
            </motion.div>
          )}

          {rightTab === "museum" && (
            <motion.div
              key="museum"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="glass-card p-6 rounded-2xl border border-rose-105/10 bg-white/40 shadow-xl col-span-1 xl:col-span-2"
            >
              <MuseumGallery />
            </motion.div>
          )}
        </AnimatePresence>

        {/* SECTION 8: Final Emotional Sign-off */}
        <div className="mt-16 border-t border-rose-200/50 pt-16 text-center select-none pb-12 max-w-xl mx-auto">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-550 border border-rose-200 shadow-inner bg-pink-100 mb-4 animate-bounce-slow">
            <Heart className="h-5 w-5 fill-rose-500 stroke-rose-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-rose-950 mb-4">
            A Safe Garden Created Only For You
          </h2>
          <p className="text-xs text-rose-700/80 leading-relaxed italic font-serif mb-6">
            “No matter what you face today, tomorrow, or in any distant season, Peony, know that you are treasured beyond words. The universe is incredibly soft on your side. Return here whenever your heart needs a warm digital blanket.”
          </p>
          <div className="font-mono text-[9px] uppercase tracking-widest text-rose-400">
            Infinite Blessings & Infinite Smiles
          </div>
        </div>

      </div>

      {/* DETAILED DIALOG MODAL (For reading Love Notes/Letters) */}
      <AnimatePresence>
        {selectedNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div
              onClick={() => setSelectedNote(null)}
              className="absolute inset-0 bg-rose-950/20 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Letter Panel */}
            <motion.div
              className="relative w-full max-w-lg bg-rose-200/95 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-rose-400/30 z-11 text-left flex flex-col focus:outline-none"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Envelope visual edge */}
              <div className="absolute top-0 inset-x-8 h-2 bg-gradient-to-r from-pink-300 via-rose-300 to-amber-300 rounded-b-lg" />
              
              <div className="flex items-center justify-between border-b border-rose-100/70 pb-4 mb-6">
                <div>
                  <span className="font-mono text-[10px] text-pink-500 uppercase tracking-wider">
                    Secret Dispatch
                  </span>
                  <h4 className="font-serif text-xs italic text-rose-500 font-medium">
                    {selectedNote.date}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedNote(null)}
                  className="text-xs font-mono py-1 px-2 border hover:bg-rose-50 border-rose-200 rounded cursor-pointer transition-all"
                >
                  Close
                </button>
              </div>

              <div className="flex-1 max-h-[350px] overflow-y-auto pr-2">
                <h3 className="font-serif text-xl font-bold text-rose-950 mb-4 tracking-tight">
                  {selectedNote.title}
                </h3>
                
                {/* Simulated typewriter or soft letter lines */}
                <p className="font-serif text-[13px] text-rose-900 leading-relaxed whitespace-pre-wrap italic">
                  {selectedNote.fullContent}
                </p>
                
                <p className="font-serif text-sm text-pink-600 font-semibold text-right mt-8 mr-4 italic">
                  — {selectedNote.signature}
                </p>
              </div>

              {/* Bottom footer stamp */}
              <div className="mt-8 pt-4 border-t border-rose-100/50 flex justify-between items-center text-[10px] uppercase font-mono text-rose-400">
                <span>Stamped with adoration</span>
                <span>✨ 🌸 ✨</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
