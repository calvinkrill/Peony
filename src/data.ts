import { Compliment, SpecialReason, LoveNote, TimelineItem, MemoryItem, DailyReminder } from "./types";

export const CUSTOM_PEONY_IMAGE = "https://cdn.builder.io/api/v1/image/assets%2F23368e21ff6f469fbe3b6cd7a12f765a%2F686afbfd0d144ac8859bf5eaf06efefb?format=webp&width=800&height=1200";
export const PEONY_PROFILE_IMAGE = "https://cdn.builder.io/api/v1/image/assets%2F23368e21ff6f469fbe3b6cd7a12f765a%2F0890b35484b84512ba681a2db06b1f84?format=webp&width=800&height=1200";

export const DAILY_REMINDERS: DailyReminder[] = [
  {
    id: "rem-1",
    trigger: "When you feel overwhelmed",
    affirmation: "You don't have to be perfect to be absolutely loved.",
    reassurance: "Your pace is ok. You can take a deep breath and let go of the pressure. Your value isn't tied to your productivity, but simply to the beautiful person you are.",
    comfortTip: "Inhale soft pink light, hold for four seconds, exhale all the heavy clouds. You're doing amazing.",
  },
  {
    id: "rem-2",
    trigger: "When doubts creep in",
    affirmation: "The world is single-handedly brighter because of your smile.",
    reassurance: "Whenever you feel small, remember that your warmth has healed places in others that you don't even know were broken. You matter so deeply.",
    comfortTip: "Put your hand over your heart. Let it beat. That gentle thrum is proof of the strength you carry.",
  },
  {
    id: "rem-3",
    trigger: "When you feel lonely",
    affirmation: "My thoughts are always holding your hand.",
    reassurance: "Even with miles, screen boundaries, or silent afternoons between us, you are never alone. A slice of my heart lives with you, keeping you warm.",
    comfortTip: "Imagine a cozy, warm ambient blanket of soft roses wrapping around your shoulders right now.",
  },
  {
    id: "rem-4",
    trigger: "When you can't sleep",
    affirmation: "It's safe to rest your mind right now.",
    reassurance: "The day is done, Peony. You've carried everything so bravely. Let the stars watch over the universe now; you can just close those pretty eyes and drift away.",
    comfortTip: "Count five things that feel cozy right now. Let the soft dark embrace your thoughts.",
  },
];

export const COMPLIMENTS: Compliment[] = [
  {
    id: "comp-1",
    text: "Your voice sounds like a soft summer morning breeze over a field of blooming wildflowers.",
    subtext: "It instanty clears away any storm in my head.",
    category: "presence",
  },
  {
    id: "comp-2",
    text: "The way your eyes crinkle when you laugh is my absolute favorite artwork in the universe.",
    subtext: "No museum could ever exhibit anything half as priceless.",
    category: "smile",
  },
  {
    id: "comp-3",
    text: "You carry this beautiful quiet strength that makes everyone around you feel incredibly safe.",
    subtext: "A graceful, gentle power that heals.",
    category: "personality",
  },
  {
    id: "comp-4",
    text: "The universe must have spent a little extra time polishing your stardust. You shine so softly.",
    subtext: "A gentle warmth that never burns, only guides.",
    category: "presence",
  },
  {
    id: "comp-5",
    text: "Your kindness isn't just an action; it is a fragrant perfume that makes the world less harsh.",
    subtext: "You have the most beautiful soul I have ever encountered.",
    category: "heart",
  },
  {
    id: "comp-6",
    text: "Even on your quietest, most tired days, you are still the most radiant existence to me.",
    subtext: "You don't have to perform to be loved. Just being you is a gift.",
    category: "heart",
  },
  {
    id: "comp-7",
    text: "If I could capture the feeling of drinking hot cocoa by a fireside on a snowy night, I'd name it 'Peony.'",
    subtext: "You are absolute, snuggly warmth in human form.",
    category: "presence",
  },
  {
    id: "comp-8",
    text: "You possess a mind so thoughtful and deep that speaking to you feels like reading a lovely book by the coast.",
    subtext: "Every conversation with you is a memory I treasure.",
    category: "personality",
  },
  {
    id: "comp-9",
    text: "You make the smallest details of life feel magical just by noticing them in your gentle way.",
    subtext: "You teach my heart how to appreciate the quiet beauties.",
    category: "personality",
  },
];

export const SPECIAL_REASONS: SpecialReason[] = [
  {
    id: "reason-1",
    title: "Your Absolute Sincerity",
    description: "In a world that often wears heavy masks, you are refreshingly, beautifully real. Speaking with you feels like stepping into a peaceful, sun-drenched clearing in the woods.",
    emoji: "🌱",
  },
  {
    id: "reason-2",
    title: "The Softness of Your Heart",
    description: "Your empathy is boundless, Peony. You feel things so deeply, and you care for others with a tenderness that makes the world a gentle place for everyone who meets you.",
    emoji: "💌",
  },
  {
    id: "reason-3",
    title: "Your Magical Laughter",
    description: "Your laugh is an emotional cure. When you let go and giggle, there's a cascade of happy little notes that instantly makes everything feel lighter, brighter, and easier.",
    emoji: "✨",
  },
  {
    id: "reason-4",
    title: "Your Quiet Resilience",
    description: "You've weathered storms with a grace that is breathtaking. You might feel fragile at times, but you have a beautiful, unbreakable core that always chooses kindness.",
    emoji: "💪",
  },
  {
    id: "reason-5",
    title: "How Cozy You Make Life Feel",
    description: "Whether it is exchanging text messages, listening to music, or just sharing silent moments, everything feels infinitely warmer and softer just because your mind is sharing it with mine.",
    emoji: "🌸",
  },
  {
    id: "reason-6",
    title: "Your Endless Inspiring Spirit",
    description: "You make me want to be the softest, most understanding version of myself. You bring out the poetry in a world that is usually filled with prose.",
    emoji: "🦋",
  },
];

export const LOVE_NOTES: LoveNote[] = [
  {
    id: "note-1",
    title: "On Quiet Blue Afternoons",
    date: "An Eternal Moment",
    excerpt: "I was looking at the sky today and thought of of you. There is something so healing about sharing the same sun...",
    fullContent: "Dearest Peony,\n\nI was looking at the sky today and thought of you. There's a particular shade of blue that feels exactly like holding your hand—comforting, clear, and vast. I caught myself smiling because I realized that no matter how chaotic the day might get, there is an untroubled space in my heart where your footprint is gently pressed.\n\nYou have this incredible gift of grounding me. I want you to know how deeply you are appreciated—not just for what you do, but for the peaceful magic of your presence. When things feel too loud, remember that you are loved beyond measure just for existing.",
    signature: "Yours, in every quiet space",
  },
  {
    id: "note-2",
    title: "A Letter for Your Grey Days",
    date: "For whenever clouds drift in",
    excerpt: "If today feels heavy and the colors of the world look dim, let my devotion be a warm wool sweater...",
    fullContent: "My Sweet Peony,\n\nIf today feels heavy and the colors of the world look dim, let my devotion be a warm wool sweater for your mind. You don't have to carry your burdens alone. It's completely okay to feel sad, tired, or quiet. You don't have to hold it all together.\n\nLet yourself rest. I am here to stand watch over your worries, to keep the campfire burning until you feel ready to smile again. Take all the time you need. Your vulnerability is beautiful, and I am proud of you for simply breathing through the shadows. I love you on your bright sunshine days, but I love you even more when you need to hide in the shade.",
    signature: "Always your safe place to land",
  },
  {
    id: "note-3",
    title: "The Constellation of Peony",
    date: "Stars Aligning",
    excerpt: "Have you ever wondered why stars sparkle? I think they're trying to mirror the light you radiate whenever you talk about things you love...",
    fullContent: "Peony,\n\nHave you ever wondered why stars sparkle? I think they're trying to mirror the light you radiate whenever you talk about things you love. Your enthusiasm has a celestial spark to it. Even when you feel ordinary, in my sky, you are the brightest constellation—the one I navigate by when the night gets dark.\n\nI hope that today, you allow yourself to receive the same kindness you release so unconditionally into the world. You deserve to be pampered, listened to, cuddled, and reminded of how vital you are. Thank you for choosing to share your beautiful stardust with me.",
    signature: "Always gazing at your light",
  },
];

export const EMOTIONAL_TIMELINE: TimelineItem[] = [
  {
    id: "time-1",
    timeOfDay: "08:00 AM — Morning Dew Rose",
    title: "A Sweet Wakeup Thought",
    description: "The moment the light breaks through, my first quiet wish is that you slept wonderfully, cozy in your soft pillows.",
    quote: "May your coffee be warm, your boundaries respected, and your shoulder stress fully melted.",
    iconName: "coffee",
  },
  {
    id: "time-2",
    timeOfDay: "01:00 PM — Sunlit Reassurance",
    title: "Mid-day Hug from Afar",
    description: "In the middle of peak busyness, a soft breeze of thought reaches out to stroke your hair and say: You're doing perfect.",
    quote: "Take a sip of water, drop those shoulders, uncringe that jaw. I'm cheering you on.",
    iconName: "sparkles",
  },
  {
    id: "time-3",
    timeOfDay: "06:00 PM — Evening Warmth",
    title: "Sinking into Calm",
    description: "The golden hour paint is splashed across the sky, echoing the deep pinks of a gorgeous peony bloom.",
    quote: "You have completed the hard work of the day. It’s time to slowly shed the armor of responsibility.",
    iconName: "sun",
  },
  {
    id: "time-4",
    timeOfDay: "11:00 PM — Celestial Protection",
    title: "Wrapped under Star-Blankets",
    description: "The world grows hush, and my thoughts circle you like glowing fireflies, whispering words of safety and deep warmth.",
    quote: "The stars are singing a lullaby just for you tonight, Peony. Sleep snug and sound.",
    iconName: "moon",
  },
];

export const MEMORY_GALLERY: MemoryItem[] = [
  {
    id: "mem-1",
    season: "Spring Whispers",
    title: "The First Bloom of Softness",
    description: "That wonderful realization that speaking with you felt of coming home after a very long trip in the pouring rain.",
    sparkleColor: "bg-pink-100",
    gradient: "from-pink-100 to-rose-200",
    emoji: "🌸",
  },
  {
    id: "mem-2",
    season: "Warm Summer Breezes",
    title: "Shallow Waters & Golden Nights",
    description: "Exchanging endless sweet notes that saved my heart, like little starlit lanterns keeping a winding pathway illuminated.",
    sparkleColor: "bg-amber-100",
    gradient: "from-orange-100 to-rose-200",
    emoji: "🐚",
  },
  {
    id: "mem-3",
    season: "Cozy Autumn Rainfall",
    title: "Warm Cocoa & Healing Talk",
    description: "Sitting wrapped in emotional blankets, talking about everything and nothing. Hearing you sigh with comfort is my peace.",
    sparkleColor: "bg-orange-100",
    gradient: "from-rose-100 to-amber-200",
    emoji: "☕",
  },
  {
    id: "mem-4",
    season: "Starlit Winter Snow",
    title: "Holding Safest Heartbeats",
    description: "The beautiful realization that in the cold, harsh noise of our routines, we built a warm digital cottage of absolute snug appreciation.",
    sparkleColor: "bg-blue-100",
    gradient: "from-purple-100 to-pink-200",
    emoji: "🏡",
  },
];
