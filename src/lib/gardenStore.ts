// Persistent state store for the Emotion Garden and Side Quests

import { Quest, SIDE_QUEST_POOL, AFFECTIONATE_REMINDERS } from "./extraData";
import { GalleryItem } from "../types";

export interface Plant {
  id: string;
  emotion: string;
  flowerType: "Peony" | "Rose" | "Daisy" | "Lotus" | "Tulip" | "Lavender";
  stage: "Seed" | "Sprout" | "Bloom" | "Rare Glowing Flower";
  growth: number; // 0 to 100
  plantedAt: number;
  colorTheme: string; // Tailwind class groups
  isGlowing: boolean;
}

export interface Decoration {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  description: string;
  purchased: boolean;
}

export interface CompletedQuestLog {
  id: string;
  title: string;
  description: string;
  completedAt: number;
  proofImage?: string; // base64 or URL string
  isRare: boolean;
}

export interface GardenState {
  coins: number;
  plants: Plant[];
  currentQuest: Quest & {
    rolledAt: number;
    isCompleted: boolean;
    proofImage?: string; // base64 string
    completedAt?: number;
  };
  questStreak: number;
  lastQuestCompletedAt?: number;
  lastQuestSkippedAt?: number;
  decorations: Decoration[];
  affectionLevel: number; // 0 to 100
  unlockedTrophiesCount: number;
  currentMood?: string; // Happy, Sad, Angry, etc.
  gallery?: GalleryItem[];
  completedQuests?: CompletedQuestLog[];
}

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "init-gal-1",
    url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop",
    type: "image",
    caption: "A soft bunch of fresh peony blooms. Reminds me of your shining presence! 🌸",
    date: "May 10, 2026",
    category: "Warmth"
  },
  {
    id: "init-gal-2",
    url: "https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-rain-falling-on-leaves-40509-large.mp4",
    type: "video",
    caption: "Listen closely to the gentle shower. Perfect soundscape for our quiet conversations. 🌧️✨",
    date: "May 15, 2026",
    category: "Wanderlust"
  },
  {
    id: "init-gal-3",
    url: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?q=80&w=800&auto=format&fit=crop",
    type: "image",
    caption: "Holding hands under a warm golden sunset. One of those days I wish lasted forever. 🌅",
    date: "May 20, 2026",
    category: "Dates"
  }
];

const DEFAULT_DECORATIONS: Decoration[] = [
  { id: "lights", name: "Fairy Lights", emoji: "✨", cost: 50, description: "Hangs starry lights above your flowers, boosting base growth!", purchased: false },
  { id: "puppy", name: "Cozy Teddy Bear", emoji: "🧸", cost: 100, description: "A fluffy companion that guards the garden.", purchased: false },
  { id: "sky", name: "Cosmic Stars backdrop", emoji: "🌌", cost: 150, description: "Illuminates your sanctuary in dark sky glow.", purchased: false },
  { id: "frog", name: "Gentle Rain Frog", emoji: "🐸", cost: 80, description: "Sits on a leaf and sings sweet notes to encourage sprout evolution.", purchased: false },
  { id: "swing", name: "Blossom Swing", emoji: "🎡", cost: 200, description: "A magical miniature pink swing for your thoughts.", purchased: false }
];

const FLOWER_TYPES = ["Peony", "Rose", "Daisy", "Lotus", "Tulip", "Lavender"] as const;

function getRandomQuest(rareChance = 0.15): Quest {
  const isRare = Math.random() < rareChance;
  const pool = SIDE_QUEST_POOL.filter(q => !!q.isRare === isRare);
  const selected = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : SIDE_QUEST_POOL[Math.floor(Math.random() * SIDE_QUEST_POOL.length)];
  return selected;
}

export const DEFAULT_COMPLETED_QUESTS: CompletedQuestLog[] = [
  {
    id: "init-cq-1",
    title: "Sip a glass of fresh cold water",
    description: "Nourish your quiet body and take a mini pause.",
    completedAt: Date.now() - 3600000 * 48,
    proofImage: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=400&auto=format&fit=crop",
    isRare: false
  },
  {
    id: "init-cq-2",
    title: "Look at the cozy sky for two minutes",
    description: "Spot details on a cloud, or find a glistening star twinkling.",
    completedAt: Date.now() - 3600000 * 24,
    proofImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&auto=format&fit=crop",
    isRare: true
  }
];

export function getInitialState(): GardenState {
  if (typeof window === "undefined") {
    return {
      coins: 30,
      plants: [],
      currentQuest: { ...getRandomQuest(0), rolledAt: Date.now(), isCompleted: false },
      questStreak: 0,
      decorations: DEFAULT_DECORATIONS,
      affectionLevel: 5,
      unlockedTrophiesCount: 0,
      currentMood: "Peaceful",
      gallery: DEFAULT_GALLERY,
      completedQuests: DEFAULT_COMPLETED_QUESTS,
    };
  }

  const saved = localStorage.getItem("for_peony_garden_state_v1");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Ensure everything is correct
      if (!parsed.decorations || parsed.decorations.length === 0) {
        parsed.decorations = DEFAULT_DECORATIONS;
      }
      if (!parsed.gallery || parsed.gallery.length === 0) {
        parsed.gallery = DEFAULT_GALLERY;
      }
      if (!parsed.currentMood) {
        parsed.currentMood = "Peaceful";
      }
      if (!parsed.completedQuests) {
        parsed.completedQuests = DEFAULT_COMPLETED_QUESTS;
      }
      return parsed;
    } catch (e) {
      console.error("Failed to parse saved garden state, resetting", e);
    }
  }

  // Brand new state
  const initial: GardenState = {
    coins: 30,
    plants: [
      {
        id: "plant-init",
        emotion: "Hopeful & Excited for this room",
        flowerType: "Peony",
        stage: "Bloom",
        growth: 85,
        plantedAt: Date.now() - 3600000 * 2,
        colorTheme: "from-pink-300 via-rose-450 to-pink-500",
        isGlowing: false
      }
    ],
    currentQuest: { ...getRandomQuest(), rolledAt: Date.now(), isCompleted: false },
    questStreak: 0,
    decorations: DEFAULT_DECORATIONS,
    affectionLevel: 10,
    unlockedTrophiesCount: 0,
    currentMood: "Peaceful",
    gallery: DEFAULT_GALLERY,
    completedQuests: DEFAULT_COMPLETED_QUESTS,
  };
  
  localStorage.setItem("for_peony_garden_state_v1", JSON.stringify(initial));
  return initial;
}

export function saveState(state: GardenState) {
  if (typeof window !== "undefined") {
    localStorage.setItem("for_peony_garden_state_v1", JSON.stringify(state));
    // Trigger custom window event to sync between desktop and mobile if needed
    window.dispatchEvent(new Event("for_peony_garden_state_changed"));
  }
}
