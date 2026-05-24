import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useGarden } from "./GardenContext";
import { GalleryItem } from "../types";
import { DEFAULT_GALLERY } from "../lib/gardenStore";
import { getMoodTheme } from "../lib/moodConfig";
import { 
  Camera, Film, Plus, Trash2, Maximize2, X, Sparkles, FolderHeart, Calendar, FileText, UploadCloud 
} from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";

type MediaCategory = "All" | "Dates" | "Memes" | "Warmth" | "Wanderlust" | "Custom";

export default function MuseumGallery() {
  const { state, addGalleryItem, deleteGalleryItem } = useGarden();
  const gallery = state.gallery || DEFAULT_GALLERY;
  const currentMood = state.currentMood || "Peaceful";
  const theme = getMoodTheme(currentMood);
  
  // Navigation & Category Filtering
  const [selectedCategory, setSelectedCategory] = useState<MediaCategory>("All");
  
  // Create / Upload state
  const [isUploading, setIsUploading] = useState(false);
  const [caption, setCaption] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState<"Dates" | "Memes" | "Warmth" | "Wanderlust" | "Custom">("Custom");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lightbox selection
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  // Filtered Media Lists
  const filteredItems = gallery.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category === selectedCategory;
  });

  // Handle Drag & Drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");
    if (!isImage && !isVideo) {
      alert("Please upload an image or video file! 🌸");
      return;
    }

    setMediaType(isVideo ? "video" : "image");

    // Convert file to Base64 read stream for offline local storage persistence
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      if (uploadEvent.target?.result) {
        setPreviewUrl(uploadEvent.target.result as string);
      }
    };
    reader.readAsDataURL(file);
    
    // Auto populate date if empty
    if (!date) {
      const today = new Date().toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
      setDate(today);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Submit media to global local state
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewUrl) return;

    addGalleryItem({
      url: previewUrl,
      type: mediaType,
      caption: caption || "Charming uncaptioned snapshot ♥",
      date: date || new Date().toLocaleDateString(),
      category: category
    });

    // Reset fields
    setPreviewUrl("");
    setCaption("");
    setIsUploading(false);
  };

  return (
    <div className="flex flex-col gap-6 text-left w-full">
      
      {/* Upper info panel */}
      <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b ${theme.border}`}>
        <div>
          <h3 className={`font-serif text-base font-black flex items-center gap-1.5 ${theme.textHeading}`}>
            <span>🏛️</span> Peony's Museum Gallery
          </h3>
          <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest leading-relaxed">
            A beautiful high-contrast catalog of shared hearts
          </p>
        </div>

        <button
          onClick={(e) => {
            triggerHeartBurst(e, 8, ["📌", "📸"]);
            setIsUploading(!isUploading);
          }}
          className={`px-4 py-2 bg-gradient-to-r ${theme.gradientBtn} text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md ${theme.shadow} cursor-pointer self-stretch sm:self-auto justify-center`}
        >
          {isUploading ? "Hide Board ✕" : "Add Memory +"}
        </button>
      </div>

      {/* Expandable Memory Uploader Box */}
      <AnimatePresence>
        {isUploading && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div 
              className={`p-5 rounded-2xl bg-black/40 border ${theme.border} grid grid-cols-1 md:grid-cols-2 gap-5`}
            >
              
              {/* Drag n Drop Upload Area */}
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center flex flex-col items-center justify-center cursor-pointer min-h-[190px] transition-all relative ${
                  dragActive 
                    ? `border-${theme.primary}-400 bg-black/50 scale-99` 
                    : previewUrl 
                    ? "border-white/10 bg-black/25" 
                    : `border-white/15 bg-black/10 ${theme.borderHover}`
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*,video/*"
                  className="hidden" 
                />

                {previewUrl ? (
                  <div className="absolute inset-2 rounded-lg overflow-hidden flex items-center justify-center border border-white/5">
                    {mediaType === "image" ? (
                      <img 
                      src={previewUrl} 
                      alt="Upload preview" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    ) : (
                      <video 
                        src={previewUrl} 
                        className="w-full h-full object-cover" 
                        muted 
                        playsInline
                        loop
                        controls={false}
                      />
                    )}
                    
                    <div className="absolute inset-0 bg-black/40 hover:bg-black/60 transition-colors flex items-center justify-center text-white text-[10px] font-mono font-bold uppercase opacity-0 hover:opacity-100">
                      Change File (Click)
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 pointer-events-none select-none">
                    <div className={`p-3 bg-black/20 rounded-full border border-white/5 inline-block ${theme.textPrimary}`}>
                      <UploadCloud className="h-6 w-6 animate-pulse" />
                    </div>
                    <p className="text-xs font-serif font-black text-zinc-100">
                      Drag & Drop Photo or Video
                    </p>
                    <p className="text-[10px] font-mono text-zinc-455">
                      or click to browse local files
                    </p>
                    <span className="text-[8px] font-mono text-zinc-500 uppercase block">
                      Saved safely & offline inside Sandbox
                    </span>
                  </div>
                )}
              </div>

              {/* Caption and meta Form Fields */}
              <div className="flex flex-col gap-3 justify-between">
                <div className="space-y-3 text-left">
                  <div>
                    <label className={`text-[9.5px] font-mono uppercase ${theme.textPrimary} block mb-1 font-bold`}>
                      Lovely Caption
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g. Eating street food at 2AM under midnight light..."
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      className={`w-full px-3 py-2 text-xs bg-black/30 border border-white/5 rounded-xl text-zinc-100 outline-none ${theme.borderHover}`}
                      maxLength={110}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={`text-[9.5px] font-mono uppercase ${theme.textPrimary} block mb-1 font-bold`}>
                        Category Tag
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as any)}
                        className={`w-full px-2.5 py-2 text-xs bg-black/35 border border-white/5 rounded-xl text-zinc-300 outline-none cursor-pointer focus:border-white/10`}
                      >
                        <option value="Custom" className="bg-zinc-900 text-white">Custom 💝</option>
                        <option value="Dates" className="bg-zinc-900 text-white">Dates 🚗</option>
                        <option value="Memes" className="bg-zinc-900 text-white">Memes 😹</option>
                        <option value="Warmth" className="bg-zinc-900 text-white">Warmth 💕</option>
                        <option value="Wanderlust" className="bg-zinc-900 text-white">Wanderlust 🏞️</option>
                      </select>
                    </div>

                    <div>
                      <label className={`text-[9.5px] font-mono uppercase ${theme.textPrimary} block mb-1 font-bold`}>
                        Dating Date
                      </label>
                      <input 
                        type="text"
                        placeholder="e.g. May 24, 2026"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={`w-full px-3 py-2 text-xs bg-black/30 border border-white/5 rounded-xl text-zinc-100 outline-none ${theme.borderHover}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2.5 mt-4">
                  <button
                    onClick={handleSubmit}
                    disabled={!previewUrl}
                    className={`flex-1 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                      previewUrl 
                        ? `bg-${theme.primary === "pink" ? "pink" : theme.primary}-500 text-white shadow-md hover:bg-${theme.primary === "pink" ? "pink" : theme.primary}-600` 
                        : "bg-black/30 text-zinc-600 cursor-not-allowed border border-white/5"
                    }`}
                  >
                    Commit to Museum Cabinet 📜
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewUrl("");
                      setCaption("");
                      setIsUploading(false);
                    }}
                    className="px-4 py-2 bg-black/10 text-zinc-400 hover:text-zinc-100 rounded-xl text-xs font-mono transition-all border border-white/5 hover:bg-black/30"
                  >
                    Cancel
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Tabs list */}
      <div className={`flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-none border-b ${theme.borderHighlight} select-none text-[10px] uppercase font-bold tracking-wider font-mono`}>
        {["All", "Dates", "Memes", "Warmth", "Wanderlust", "Custom"].map((tab) => {
          const isActive = selectedCategory === tab;
          return (
            <button
              key={tab}
              onClick={(e) => {
                triggerHeartBurst(e, 5, ["📁"]);
                setSelectedCategory(tab as any);
              }}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                isActive 
                  ? `${theme.bgLight} ${theme.textAccent} border-${theme.primary === "pink" ? "pink" : theme.primary}-400/25` 
                  : "bg-transparent text-zinc-450 border-transparent hover:text-zinc-200"
              }`}
            >
              {tab === "All" ? "Everything 🗃️" : tab}
            </button>
          );
        })}
      </div>

      {/* Media Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="border border-dashed border-white/10 rounded-2xl p-12 text-center flex flex-col items-center justify-center min-h-[220px]">
          <FolderHeart className={`h-10 w-10 mb-2 animate-bounce-slow ${theme.textPrimary}`} />
          <h4 className={`font-serif text-sm font-black mb-1 ${theme.textAccent}`}>
            No memories logged under this category
          </h4>
          <p className="text-xs font-serif text-zinc-400 italic max-w-sm leading-relaxed">
            Add some custom memories! Upload a photo of your dates or a cute short video of flowers swaying under autumn wind.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
                className={`group rounded-2xl bg-black/40 border border-white/5 hover:border-${theme.primary}-500/20 shadow-md ${theme.shadow} overflow-hidden flex flex-col justify-between transition-all duration-300`}
              >
                {/* Media Container Box */}
                <div className="relative aspect-video w-full overflow-hidden bg-black/60">
                  {item.type === "image" ? (
                    <img 
                      src={item.url} 
                      alt={item.caption} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 origin-center"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <video 
                        src={item.url} 
                        className="w-full h-full object-cover" 
                        muted 
                        playsInline
                        loop
                        autoPlay
                      />
                      <div className="absolute bottom-1 right-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-zinc-400 flex items-center gap-1 font-mono uppercase tracking-widest font-black">
                        <Film className="h-2 w-2" /> Video clip
                      </div>
                    </div>
                  )}

                  {/* Dark subtle fade overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/20 opacity-80" />

                  {/* Hover Quick Actions */}
                  <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setActiveItem(item)}
                      className="p-1.5 bg-black/60 hover:bg-black/85 text-white rounded-lg transition-all"
                      title="View full cinematic aspect"
                    >
                      <Maximize2 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => deleteGalleryItem(item.id)}
                      className="p-1.5 bg-black/80 hover:bg-red-700 hover:text-white text-zinc-200 rounded-lg transition-all"
                      title="Remove memory"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Category Tag overlay */}
                  <div className={`absolute bottom-2 left-2 px-2.5 py-0.5 bg-black/70 border border-white/10 text-[8px] font-mono rounded-full font-black uppercase text-zinc-300`}>
                    {item.category}
                  </div>
                </div>

                {/* Caption Panel & text details */}
                <div className="p-3.5 space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <p className="font-serif text-xs font-semibold leading-relaxed text-zinc-200 line-clamp-2">
                       "{item.caption}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 border-t border-white/5 pt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-2.5 w-2.5 opacity-60" /> {item.date}
                    </span>
                    <button
                      onClick={() => setActiveItem(item)}
                      className={`${theme.textPrimary} hover:text-white flex items-center gap-0.5 uppercase tracking-wider font-extrabold`}
                    >
                      Inspect 👀
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* LIGHTBOX FULLSCREEN MODAL */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 flex flex-col justify-center items-center z-50 p-4 sm:p-8 select-none"
            onClick={() => setActiveItem(null)}
          >
            {/* Close trigger */}
            <button
              onClick={() => setActiveItem(null)}
              className={`absolute top-4 right-4 sm:top-8 sm:right-8 bg-zinc-900 border border-white/10 p-2.5 sm:p-3 rounded-full hover:text-white transition-all z-50 cursor-pointer ${theme.textPrimary}`}
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Box */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 220, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[75vh] bg-neutral-950 rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-center items-center relative shadow-2xl"
            >
              {activeItem.type === "image" ? (
                <img 
                  src={activeItem.url} 
                  alt={activeItem.caption} 
                  className="w-full max-h-[75vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <video 
                  src={activeItem.url} 
                  className="w-full max-h-[75vh]" 
                  controls 
                  autoPlay
                  playsInline
                  loop
                />
              )}
            </motion.div>

            {/* Cinematic caption drawer */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-6 text-center max-w-2xl bg-zinc-950 border border-white/10 p-4 rounded-xl backdrop-blur"
            >
              <div className="inline-block px-2.5 py-0.5 bg-white/5 border border-white/10 text-[8px] font-mono text-zinc-300 uppercase rounded-full font-black mb-2">
                {activeItem.category} memory
              </div>
              <p className="font-serif text-sm font-black text-white leading-relaxed mb-2">
                "{activeItem.caption}"
              </p>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                Recorded Date: {activeItem.date}
              </span>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
