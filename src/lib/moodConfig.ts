export interface MoodDetail {
  id: string;
  emoji: string;
  label: string;
  bgGradient: string; // Tailwind bg gradient overlay classes
  glowColor: string; // shadow/glow colors
  textColor: string;
  accentText: string;
  musicalStyle: string;
  chordDesc: string;
  chords: number[][]; // MIDI chords mapping to distinct synthesizer palettes
  customAdvice: string[];
  cocoQuote: string;
}

export const MOODS_DATA: Record<string, MoodDetail> = {
  Happy: {
    id: "Happy",
    emoji: "😊",
    label: "Happy",
    bgGradient: "from-pink-900/60 via-amber-950/20 to-rose-950/40 border-amber-500/30",
    glowColor: "rgba(245, 158, 11, 0.15)",
    textColor: "text-amber-200",
    accentText: "text-amber-300",
    musicalStyle: "Sweet Sunrise Major",
    chordDesc: "Cheerful, warm major seventh chimes celebrating your joy.",
    chords: [
      [60, 64, 67, 71], // Cmaj7 (C4, E4, G4, B4)
      [65, 69, 72, 76], // Fmaj7 (F4, A4, C5, E5)
      [62, 66, 69, 73], // Dmaj7 (D4, F#4, A4, C#5)
      [67, 71, 74, 78], // Gmaj7 (G4, B4, D5, F#5)
    ],
    customAdvice: [
      "Your high spirits are infectious! Write down a cheerful thought in the garden.",
      "Today is a perfect day to celebrate being exactly who you are.",
      "Let yourself smile fully. I'm so glad to see you feeling this light!",
      "Save this warm feeling in your heart's library. You deserve every ounce of it."
    ],
    cocoQuote: "Your happy energy sparkles like morning dew, Peony! Let's skip around the garden together! 🐰✨"
  },
  Sad: {
    id: "Sad",
    emoji: "😢",
    label: "Sad",
    bgGradient: "from-blue-950/70 via-rose-950/10 to-indigo-950/60 border-blue-400/20",
    glowColor: "rgba(59, 130, 246, 0.15)",
    textColor: "text-blue-200",
    accentText: "text-blue-300",
    musicalStyle: "Nostalgic Rainfall Minor",
    chordDesc: "Soothing, gentle minor cascades mirroring a quiet autumn dusk.",
    chords: [
      [57, 60, 64, 67], // Am7 (A3, C4, E4, G4)
      [53, 57, 60, 64], // Fmaj7 (F3, A3, C4, E4)
      [50, 53, 57, 60], // Dm7 (D3, F3, A3, C4)
      [55, 59, 62, 65], // G7 (G3, B3, D4, F4)
    ],
    customAdvice: [
      "It is absolutely okay to feel quiet and grey today. No performing needed.",
      "Let my words wrap around you like a soft, heavy blanket. I'm right here.",
      "Healing isn't a race. Just breathing through this day is a massive success.",
      "Your sadness is safe with me. Let's list a cozy quiet memory."
    ],
    cocoQuote: "Oh Peony, it's okay to have soft rainy days. Let me hold your hand while we listen to the chimes... 🌧️💖"
  },
  Angry: {
    id: "Angry",
    emoji: "😠",
    label: "Angry",
    bgGradient: "from-red-950/70 via-rose-950/20 to-orange-950/50 border-orange-500/20",
    glowColor: "rgba(239, 68, 68, 0.12)",
    textColor: "text-orange-200",
    accentText: "text-orange-350",
    musicalStyle: "Calming Grounding Harmonic",
    chordDesc: "Slow, reassuring resolutions that quietly dissipate heavy heat.",
    chords: [
      [53, 58, 60, 65], // Fsus2/sus4
      [55, 60, 62, 67], // Gsus2/sus4
      [57, 62, 64, 69], // Asus2/sus4
      [53, 57, 60, 64], // Fmaj7
    ],
    customAdvice: [
      "Take a step back. Your frustration is valid, but you deserve a break from it.",
      "Exhale the storm. Imagine the anger slowly cooling into soft mist over the lake.",
      "Nothing needs to be solved this very minute. Protect your inner peace first.",
      "Let's plant a flower together to channel this storm into graceful growth."
    ],
    cocoQuote: "Deep breath, tiny shrimp! Release the fire and let's turn it into soft, warm wind. I'm with you. 💨🥕"
  },
  Tired: {
    id: "Tired",
    emoji: "😴",
    label: "Tired",
    bgGradient: "from-zinc-900/80 via-rose-950/15 to-purple-950/40 border-purple-550/15",
    glowColor: "rgba(168, 85, 247, 0.1)",
    textColor: "text-purple-200",
    accentText: "text-purple-300",
    musicalStyle: "Drifting Velvet Sleep",
    chordDesc: "Slow-decaying dreamwave tones designed to induce restful sleep.",
    chords: [
      [48, 55, 60, 64], // C major arpeggio, very spaced out
      [52, 59, 64, 67], // Em7
      [53, 60, 64, 67], // Fmaj7
      [48, 55, 62, 67], // Cadd9
    ],
    customAdvice: [
      "Close the curtains, Peony. You've carried so much. Rest is extremely productive.",
      "No more scrolling. Your eyes and active mind deserve total snug darkness.",
      "Lie down. Feel the mattress supporting your heavy limbs completely.",
      "Lullaby Synth is set to deep, slow drift. Let yourself wander into slumber."
    ],
    cocoQuote: "Lay down, fuzzy head... I will keep watch of the garden. Drift away sweetly... 🌌💤"
  },
  Lonely: {
    id: "Lonely",
    emoji: "🥺",
    label: "Lonely",
    bgGradient: "from-rose-950/60 via-pink-950/40 to-indigo-950/50 border-rose-400/30",
    glowColor: "rgba(244, 63, 126, 0.15)",
    textColor: "text-rose-200",
    accentText: "text-rose-100",
    musicalStyle: "Echoing Cozy Embrace",
    chordDesc: "Enveloping, warm arpeggios that hug you through the digital divide.",
    chords: [
      [53, 60, 64, 69], // Fmaj79
      [57, 64, 67, 71], // Am9
      [48, 55, 59, 64], // Cmaj7
      [53, 57, 60, 64], // Fmaj7
    ],
    customAdvice: [
      "Even across miles or quiet screen lines, a slice of my heart remains with you.",
      "I am thinking of you right now. You are held in absolute fond appreciation.",
      "You are never a burden. You are deeply cherished and wanted.",
      "Shall we unlock an affectionate sticker? Send a mental hug to me."
    ],
    cocoQuote: "Boop! You are never alone as long as I'm in your pocket. Cozy hugs coming your way! 🧸💕"
  },
  Overwhelmed: {
    id: "Overwhelmed",
    emoji: "🤯",
    label: "Overwhelmed",
    bgGradient: "from-violet-950/70 via-rose-950/20 to-neutral-900/60 border-purple-400/20",
    glowColor: "rgba(139, 92, 246, 0.14)",
    textColor: "text-violet-200",
    accentText: "text-violet-300",
    musicalStyle: "Soft Solfeggio 528Hz",
    chordDesc: "Minimal, repetitive therapeutic tones to unlock brain tension.",
    chords: [
      [52, 57, 62, 67], // Spaced out fourths (pure open interval peace)
      [52, 59, 64, 67], // Em7
      [50, 57, 62, 67], // Dsus4
      [52, 57, 60, 64], // Aminor open
    ],
    customAdvice: [
      "Let's pare life back to the next five minutes. Just breathe and choose one thing.",
      "The global noise is too loud. Silence the outer world; you've done enough.",
      "Drop those shoulders. Unclench your teeth. Let gravity carry you.",
      "No deadlines matter here in our stardust cottage. It's completely safe."
    ],
    cocoQuote: "Stop looking at the mountain, Peony. Just look at this single blade of grass. You're safe. 🌾🕯️"
  },
  Calm: {
    id: "Calm",
    emoji: "🍃",
    label: "Calm",
    bgGradient: "from-emerald-950/60 via-teal-950/25 to-rose-950/35 border-teal-500/20",
    glowColor: "rgba(20, 184, 166, 0.12)",
    textColor: "text-teal-200",
    accentText: "text-teal-300",
    musicalStyle: "Zen Meadow Flute",
    chordDesc: "Whispering major pentatonic scales floating over a static, peaceful river.",
    chords: [
      [60, 62, 67, 72], // Csus2/C5
      [53, 55, 60, 65], // Fsus2/F5
      [57, 59, 64, 67], // Am7
      [55, 57, 62, 67], // G5
    ],
    customAdvice: [
      "What a gorgeously soft frame of mind. Savor this quiet, peaceful drift.",
      "Our little virtual garden looks incredibly tranquil in this teal-green ambient.",
      "Let this calm ripple out. It is a beautiful gift you offer to your soul.",
      "Sip something warm and listen to the organic lullaby tempo."
    ],
    cocoQuote: "The breeze feels so cozy today, doesn't it? Let's watch the lilies sparkle in the pond... 🌸🍃"
  },
  Unmotivated: {
    id: "Unmotivated",
    emoji: "🥱",
    label: "Unmotivated",
    bgGradient: "from-amber-950/60 via-rose-950/15 to-yellow-950/40 border-yellow-350/20",
    glowColor: "rgba(234, 179, 8, 0.1)",
    textColor: "text-amber-100",
    accentText: "text-amber-250",
    musicalStyle: "Cozy Fireside Jazz",
    chordDesc: "Playful, relaxed seventh extensions that demand nothing from you.",
    chords: [
      [53, 57, 60, 64], // Fmaj7
      [52, 55, 59, 62], // Em7
      [50, 53, 57, 60], // Dm7
      [48, 52, 55, 59], // Cmaj7
    ],
    customAdvice: [
      "You don't need to conquer the universe today. Just cozying up is enough.",
      "If you only did 1% today, that is still infinitely more than zero. Proud of you.",
      "Allow yourself to look at pretty photos in our museum gallery without guilt.",
      "Lie down or doodle a tiny flower. Creativity starts with idle spacing."
    ],
    cocoQuote: "No motivation? Hooray! That means it's legal cozy nap-time for bunny rabbits! 😴🍰"
  },
  Anxious: {
    id: "Anxious",
    emoji: "😰",
    label: "Anxious",
    bgGradient: "from-indigo-950/70 via-rose-950/10 to-blue-950/50 border-purple-500/25",
    glowColor: "rgba(129, 140, 248, 0.15)",
    textColor: "text-indigo-200",
    accentText: "text-indigo-350",
    musicalStyle: "Vera Causa Consolation",
    chordDesc: "Repeating, predictable safe structures that anchor racing thoughts.",
    chords: [
      [60, 64, 67, 72], // Predictable C major tonic
      [60, 64, 67, 72], 
      [57, 60, 64, 67], // Amin7 (gentle departure)
      [60, 64, 67, 72], // Home C
    ],
    customAdvice: [
      "Your mind is telling you scary stories right now. Remember: they're just thoughts.",
      "Hear my voice: You are entirely safe in this digital sanctuary. Slow down.",
      "Breathe in for four seconds. Hold for four. Out for four. Repeat with me.",
      "None of these phantom worries can touch the core of your immense goodness."
    ],
    cocoQuote: "Shh, listen to my soft heartbeat... thrum, thrum... everything is okay, sweetheart. 🐇💕"
  },
  Loved: {
    id: "Loved",
    emoji: "🥰",
    label: "Loved",
    bgGradient: "from-pink-950/80 via-rose-950/30 to-red-950/40 border-rose-450/30",
    glowColor: "rgba(236, 72, 153, 0.2)",
    textColor: "text-rose-100",
    accentText: "text-pink-300",
    musicalStyle: "Heavenly Harp Arpeggio",
    chordDesc: "Lush, sweeping sparkles reflecting the abundance of your warm heart.",
    chords: [
      [60, 64, 67, 72], // Peak major sparkles
      [64, 67, 71, 76], // Em79
      [65, 69, 72, 79], // Fmaj79
      [67, 71, 74, 79], // Gmaj9
    ],
    customAdvice: [
      "It makes my heart swell to know you feel cherished. You deserve all the love!",
      "You are the brightest star in my sky. Let's record a happy date in our gallery.",
      "Let's plant a bright pink glowing Tulip today to celebrate this warm connection.",
      "You are precious, essential, and so very beautiful inside and out."
    ],
    cocoQuote: "Bunny cuddle time! I'm exploding into affectionate fairy dust right now! 🌸🍬"
  },
  Excited: {
    id: "Excited",
    emoji: "✨",
    label: "Excited",
    bgGradient: "from-rose-950/50 via-pink-900/60 to-amber-950/30 border-pink-400/40",
    glowColor: "rgba(244, 63, 94, 0.2)",
    textColor: "text-pink-100",
    accentText: "text-amber-250",
    musicalStyle: "Bouncing Stardust Major",
    chordDesc: "Bubbly, fast-tempo major arpeggios full of sparkling high chimes.",
    chords: [
      [65, 69, 72, 79], // Fmaj7
      [67, 71, 74, 81], // G6/9
      [69, 72, 76, 83], // Am7
      [72, 76, 79, 86], // Cmaj9
    ],
    customAdvice: [
      "Let's channel this happy spark! Go check out the garden development.",
      "Your energy is incredible. Upload a sweet happy memory that matches this vibe!",
      "I am smiling just watching you feel this way. Keep glowing, Peony!",
      "The universe is answering your bright frequency. Let's start a side quest!"
    ],
    cocoQuote: "Wheee! I'm bouncing around! Let's do a double-tap-flip on Coco for extra sparkles! 🌟🐰"
  },
  Drained: {
    id: "Drained",
    emoji: "🔋",
    label: "Drained",
    bgGradient: "from-stone-900/80 via-neutral-950/60 to-rose-950/20 border-rose-800/20",
    glowColor: "rgba(120, 113, 108, 0.1)",
    textColor: "text-stone-300",
    accentText: "text-rose-350",
    musicalStyle: "Cozy Cave Low-Pass Ambient",
    chordDesc: "Deep, soothing bass resonances that demand zero active energy.",
    chords: [
      [41, 48, 55, 60], // Extremely deep F major grounding chord
      [45, 52, 57, 62], // Deep A minor support
      [41, 48, 55, 60], // Grounded
      [43, 50, 57, 62], // Deep G major anchor
    ],
    customAdvice: [
      "Battery is at 1%. Absolutely zero chores or screen performance are requested.",
      "Just lie down. Let's do a quiet, comforting breathing loop. Let me hold you.",
      "No need to reply. Some days are meant for silence and pure charging. Sleep snug.",
      "Our sanctuary is safe to do absolutely nothing in. Sinking into the static."
    ],
    cocoQuote: "Zzz... let's lie down on a cloud, Peony. Don't worry about anything at all... ☁️🥕"
  },
  Peaceful: {
    id: "Peaceful",
    emoji: "🕊️",
    label: "Peaceful",
    bgGradient: "from-rose-950/20 via-neutral-900/40 to-teal-950/20 border-rose-100/10",
    glowColor: "rgba(254, 243, 199, 0.08)",
    textColor: "text-rose-200",
    accentText: "text-rose-100",
    musicalStyle: "Ethereal Echo Flute",
    chordDesc: "Sustained major chords evoking an untroubled spring lake at sunrise.",
    chords: [
      [53, 57, 60, 64], // Fmaj7
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [55, 59, 62, 67], // G6
    ],
    customAdvice: [
      "Your heart is a serene mirror of peace right now. I'm so glad you feel this.",
      "Breathe in the gentle, static rose warmth. Everything is as it should be.",
      "What a beautiful quiet space to be in. The garden thrives in this harmony.",
      "Shall we sit back and listen to the ambient piano chimes?"
    ],
    cocoQuote: "Quiet sigh of comfort... the stars are safe, the ground is soft, you are loved. 🕊️✨"
  },
  Overthinking: {
    id: "Overthinking",
    emoji: "💭",
    label: "Overthinking",
    bgGradient: "from-indigo-950/80 via-rose-950/20 to-purple-950/60 border-indigo-400/20",
    glowColor: "rgba(99, 102, 241, 0.15)",
    textColor: "text-indigo-200",
    accentText: "text-indigo-350",
    musicalStyle: "Mind-Clearing Raindrop",
    chordDesc: "Tranquil, deep patterns that wash away repetitive feedback loop loops.",
    chords: [
      [57, 64, 67, 72], // Deep comforting suspensions
      [53, 60, 64, 67], 
      [55, 62, 65, 69], 
      [57, 64, 67, 71],
    ],
    customAdvice: [
      "Thoughts are just passengers in a train, Peony. Let them pass by without boarding.",
      "You don't have to figure out your entire future tonight. Rest on this moment.",
      "Write your frantic thought into our Emotion Garden—let it grow into a calm flower.",
      "Your brain is running a marathon. Let the cozy rabbit massager soothe it."
    ],
    cocoQuote: "Too many balloons in your head? Let's take a tiny pin and pop them one by one! 🎈📌"
  },
  Stressed: {
    id: "Stressed",
    emoji: "😫",
    label: "Stressed",
    bgGradient: "from-rose-950/70 via-red-950/20 to-stone-900/60 border-rose-400/20",
    glowColor: "rgba(225, 29, 72, 0.14)",
    textColor: "text-rose-105",
    accentText: "text-rose-300",
    musicalStyle: "Anti-Tension Resonator",
    chordDesc: "Deep harmonic roots that release active physical and mental tightness.",
    chords: [
      [50, 57, 60, 64], // Root D minor comforting resolution
      [53, 60, 64, 67], // Fmaj7
      [45, 52, 55, 59], // Am6 anchor
      [48, 55, 59, 64], // Cmaj7 release
    ],
    customAdvice: [
      "No tasks, no requirements, no obligations. Clear your desk for 15 minutes.",
      "You've been holding yourself so rigidly. Drop those shoulders and let go.",
      "I promise you that everything will work out fine. You don't have to carry it all today.",
      "Shall we listen to the soft, rhythmic lulling tone of our windchimes?"
    ],
    cocoQuote: "Give your heavy worries to me, Peony! I'll store them in my special hollow tree. 🌳💕"
  }
};

export function getMoodTheme(moodId: string) {
  switch (moodId) {
    case "Sad":
      return {
        primary: "blue",
        bgLight: "bg-blue-950/40",
        bgCard: "bg-blue-950/25 border-blue-500/15",
        bgCardRaw: "bg-blue-950/25",
        border: "border-blue-450/15",
        borderHover: "hover:border-blue-400/35 focus:border-blue-450/40",
        borderHighlight: "border-blue-400/25",
        textPrimary: "text-blue-400",
        textAccent: "text-blue-300",
        textSecondary: "text-blue-200/80",
        textDescription: "text-blue-100/70",
        textHeading: "text-blue-50",
        badge: "bg-blue-950/60 text-blue-400 border-blue-450/20",
        gradientBtn: "from-blue-500 to-cyan-450 hover:from-blue-600 hover:to-cyan-500",
        shadow: "shadow-blue-950/20"
      };
    case "Angry":
      return {
        primary: "orange",
        bgLight: "bg-orange-950/45",
        bgCard: "bg-orange-950/25 border-orange-500/15",
        bgCardRaw: "bg-orange-950/25",
        border: "border-orange-450/15",
        borderHover: "hover:border-orange-400/35 focus:border-orange-450/40",
        borderHighlight: "border-orange-400/25",
        textPrimary: "text-orange-400",
        textAccent: "text-orange-350",
        textSecondary: "text-orange-200/80",
        textDescription: "text-orange-100/70",
        textHeading: "text-orange-100",
        badge: "bg-orange-950/60 text-orange-455 border-orange-450/20",
        gradientBtn: "from-orange-500 to-red-450 hover:from-orange-600 hover:to-red-550",
        shadow: "shadow-orange-950/20"
      };
    case "Tired":
    case "Overwhelmed":
      return {
        primary: "purple",
        bgLight: "bg-purple-950/40",
        bgCard: "bg-purple-950/25 border-purple-500/15",
        bgCardRaw: "bg-purple-950/25",
        border: "border-purple-450/15",
        borderHover: "hover:border-purple-400/35 focus:border-purple-450/40",
        borderHighlight: "border-purple-400/25",
        textPrimary: "text-purple-400",
        textAccent: "text-purple-300",
        textSecondary: "text-purple-200/80",
        textDescription: "text-purple-100/70",
        textHeading: "text-purple-50",
        badge: "bg-purple-950/60 text-purple-400 border-purple-450/20",
        gradientBtn: "from-purple-500 to-violet-450 hover:from-purple-600 hover:to-violet-550",
        shadow: "shadow-purple-950/20"
      };
    case "Calm":
      return {
        primary: "teal",
        bgLight: "bg-teal-950/40",
        bgCard: "bg-teal-950/25 border-teal-500/15",
        bgCardRaw: "bg-teal-950/25",
        border: "border-teal-450/15",
        borderHover: "hover:border-teal-400/35 focus:border-teal-450/40",
        borderHighlight: "border-teal-400/25",
        textPrimary: "text-teal-400",
        textAccent: "text-teal-305",
        textSecondary: "text-teal-200/80",
        textDescription: "text-teal-100/70",
        textHeading: "text-teal-50",
        badge: "bg-teal-950/60 text-teal-400 border-teal-450/20",
        gradientBtn: "from-teal-500 to-emerald-450 hover:from-teal-600 hover:to-emerald-555",
        shadow: "shadow-teal-950/25"
      };
    case "Happy":
    case "Excited":
    case "Unmotivated":
      return {
        primary: "amber",
        bgLight: "bg-amber-950/40",
        bgCard: "bg-amber-950/25 border-amber-500/15",
        bgCardRaw: "bg-amber-950/25",
        border: "border-amber-450/15",
        borderHover: "hover:border-amber-400/35 focus:border-amber-450/40",
        borderHighlight: "border-amber-400/25",
        textPrimary: "text-amber-400",
        textAccent: "text-amber-300",
        textSecondary: "text-amber-200/80",
        textDescription: "text-amber-100/70",
        textHeading: "text-amber-50",
        badge: "bg-amber-950/60 text-amber-400 border-amber-450/20",
        gradientBtn: "from-amber-400 to-orange-450 hover:from-amber-500 hover:to-orange-500",
        shadow: "shadow-amber-950/20"
      };
    case "Anxious":
    case "Overthinking":
      return {
        primary: "indigo",
        bgLight: "bg-indigo-950/40",
        bgCard: "bg-indigo-950/25 border-indigo-500/15",
        bgCardRaw: "bg-indigo-950/25",
        border: "border-indigo-405/15",
        borderHover: "hover:border-indigo-400/35 focus:border-indigo-450/40",
        borderHighlight: "border-indigo-400/25",
        textPrimary: "text-indigo-400",
        textAccent: "text-indigo-305",
        textSecondary: "text-indigo-200/80",
        textDescription: "text-indigo-100/70",
        textHeading: "text-indigo-50",
        badge: "bg-indigo-950/60 text-indigo-400 border-indigo-400/20",
        gradientBtn: "from-indigo-500 to-purple-450 hover:from-indigo-600 hover:to-purple-550",
        shadow: "shadow-indigo-950/20"
      };
    // Default or "Loved", "Lonely", "Peaceful", "Drained", "Stressed", etc. uses the standard cozy Rose theme!
    default:
      return {
        primary: "pink",
        bgLight: "bg-rose-955/20",
        bgCard: "bg-rose-950/30 border-rose-400/10",
        bgCardRaw: "bg-rose-950/30",
        border: "border-rose-400/15",
        borderHover: "hover:border-pink-400/30 focus:border-pink-500/50",
        borderHighlight: "border-rose-400/10",
        textPrimary: "text-pink-400",
        textAccent: "text-pink-300",
        textSecondary: "text-rose-200/90",
        textDescription: "text-rose-205/70",
        textHeading: "text-rose-50",
        badge: "bg-pink-950/60 text-pink-400 border-pink-405/20",
        gradientBtn: "from-pink-500 to-rose-450 hover:from-pink-600 hover:to-rose-500",
        shadow: "shadow-pink-950/20"
      };
  }
}
