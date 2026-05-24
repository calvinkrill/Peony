import React, { createContext, useContext, useState, useEffect } from "react";
import { GardenState, Plant, Decoration, getInitialState, saveState, DEFAULT_GALLERY } from "../lib/gardenStore";
import { SIDE_QUEST_POOL, Quest } from "../lib/extraData";
import { GalleryItem } from "../types";

interface GardenContextType {
  state: GardenState;
  plantEmotion: (emotion: string, flowerType: "Peony" | "Rose" | "Daisy" | "Lotus" | "Tulip" | "Lavender") => void;
  completeQuest: (proofImage?: string) => void;
  skipQuest: () => void;
  waterPlant: (plantId: string) => void;
  buyDecoration: (decId: string) => void;
  addCoins: (amount: number) => void;
  forceRefreshQuest: () => void;
  changeMood: (mood: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, "id">) => void;
  deleteGalleryItem: (id: string) => void;
}

const GardenContext = createContext<GardenContextType | undefined>(undefined);

export function GardenProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GardenState>(getInitialState);

  // Sync state across layouts on custom local storage events
  useEffect(() => {
    const handleSync = () => {
      setState(getInitialState());
    };
    window.addEventListener("for_peony_garden_state_changed", handleSync);
    return () => window.removeEventListener("for_peony_garden_state_changed", handleSync);
  }, []);

  const updateState = (updater: (prev: GardenState) => GardenState) => {
    setState((prev) => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  };

  const plantEmotion = (emotion: string, flowerType: "Peony" | "Rose" | "Daisy" | "Lotus" | "Tulip" | "Lavender") => {
    updateState((prev) => {
      // Determine romantic/calm gradient depending on emotion text keywords
      const lower = emotion.toLowerCase();
      let colorTheme = "from-pink-400 via-rose-450 to-pink-500"; // default
      
      if (lower.includes("sad") || lower.includes("tear") || lower.includes("cry") || lower.includes("lonely") || lower.includes("hurt")) {
        colorTheme = "from-blue-400 via-purple-500 to-indigo-405";
      } else if (lower.includes("overthink") || lower.includes("anxious") || lower.includes("worry") || lower.includes("stress") || lower.includes("tired") || lower.includes("exhaust")) {
        colorTheme = "from-indigo-400 via-pink-450 to-purple-500";
      } else if (lower.includes("peace") || lower.includes("calm") || lower.includes("relax") || lower.includes("cozy") || lower.includes("green")) {
        colorTheme = "from-emerald-300 via-teal-400 to-cyan-500";
      } else if (lower.includes("happy") || lower.includes("excit") || lower.includes("joy") || lower.includes("love") || lower.includes("sweet") || lower.includes("hope")) {
        colorTheme = "from-amber-300 via-rose-400 to-pink-500";
      }

      const newPlant: Plant = {
        id: `plant-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        emotion,
        flowerType,
        stage: "Seed",
        growth: 10,
        plantedAt: Date.now(),
        colorTheme,
        isGlowing: false,
      };

      const nextCoins = prev.coins + 5; // tiny bonus for planting thoughts
      const nextAffection = Math.min(prev.affectionLevel + 2, 100);

      return {
        ...prev,
        coins: nextCoins,
        affectionLevel: nextAffection,
        plants: [newPlant, ...prev.plants],
      };
    });
  };

  const completeQuest = (proofImage?: string) => {
    updateState((prev) => {
      if (prev.currentQuest.isCompleted) return prev;

      const isRare = prev.currentQuest.isRare;
      const coinReward = isRare ? 45 : 25;
      
      // Upgrade all plants growth by 25% (or 40% if rare) as a bonus!
      const growthBoost = isRare ? 40 : 25;
      const updatedPlants = prev.plants.map((plant) => {
        const nextGrowth = Math.min(plant.growth + growthBoost, 100);
        let nextStage = plant.stage;
        
        if (nextGrowth >= 100) {
          nextStage = "Rare Glowing Flower";
        } else if (nextGrowth >= 70) {
          nextStage = "Bloom";
        } else if (nextGrowth >= 40) {
          nextStage = "Sprout";
        }

        return {
          ...plant,
          growth: nextGrowth,
          stage: nextStage,
          isGlowing: nextStage === "Rare Glowing Flower"
        };
      });

      const nextStreak = prev.questStreak + 1;
      const nextCoins = prev.coins + coinReward;
      const nextAffection = Math.min(prev.affectionLevel + (isRare ? 12 : 6), 100);

      const completedLogItem = {
        id: `cq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        title: prev.currentQuest.title,
        description: prev.currentQuest.description,
        completedAt: Date.now(),
        proofImage,
        isRare,
      };

      const existingCompleted = prev.completedQuests || [];

      return {
        ...prev,
        coins: nextCoins,
        questStreak: nextStreak,
        lastQuestCompletedAt: Date.now(),
        affectionLevel: nextAffection,
        plants: updatedPlants,
        currentQuest: {
          ...prev.currentQuest,
          isCompleted: true,
          proofImage,
          completedAt: Date.now(),
        },
        completedQuests: [completedLogItem, ...existingCompleted],
      };
    });
  };

  const skipQuest = () => {
    updateState((prev) => {
      // Pick a raw new quest
      const nextIndex = Math.floor(Math.random() * SIDE_QUEST_POOL.length);
      const chosen = SIDE_QUEST_POOL[nextIndex];
      return {
        ...prev,
        lastQuestSkippedAt: Date.now(),
        currentQuest: {
          ...chosen,
          rolledAt: Date.now(),
          isCompleted: false,
        },
      };
    });
  };

  const waterPlant = (plantId: string) => {
    updateState((prev) => {
      if (prev.coins < 5) return prev; // cost 5 coins to water

      // Fast helper: passive decoration Fairy Lights boost
      const hasLights = prev.decorations.find(d => d.id === "lights")?.purchased;
      const boostAmount = hasLights ? 20 : 15;

      const updatedPlants = prev.plants.map((plant) => {
        if (plant.id !== plantId) return plant;
        const nextGrowth = Math.min(plant.growth + boostAmount, 100);
        
        let nextStage = plant.stage;
        if (nextGrowth >= 100) {
          nextStage = "Rare Glowing Flower";
        } else if (nextGrowth >= 70) {
          nextStage = "Bloom";
        } else if (nextGrowth >= 40) {
          nextStage = "Sprout";
        }

        return {
          ...plant,
          growth: nextGrowth,
          stage: nextStage,
          isGlowing: nextStage === "Rare Glowing Flower",
        };
      });

      return {
        ...prev,
        coins: prev.coins - 5,
        plants: updatedPlants,
        affectionLevel: Math.min(prev.affectionLevel + 1, 100),
      };
    });
  };

  const buyDecoration = (decId: string) => {
    updateState((prev) => {
      const deco = prev.decorations.find((d) => d.id === decId);
      if (!deco || deco.purchased || prev.coins < deco.cost) return prev;

      const updatedDecs = prev.decorations.map((d) =>
        d.id === decId ? { ...d, purchased: true } : d
      );

      return {
        ...prev,
        coins: prev.coins - deco.cost,
        decorations: updatedDecs,
        affectionLevel: Math.min(prev.affectionLevel + 10, 100),
      };
    });
  };

  const addCoins = (amount: number) => {
    updateState((prev) => ({
      ...prev,
      coins: prev.coins + amount,
    }));
  };

  const forceRefreshQuest = () => {
    updateState((prev) => {
      const idx = Math.floor(Math.random() * SIDE_QUEST_POOL.length);
      const chosen = SIDE_QUEST_POOL[idx];
      return {
        ...prev,
        currentQuest: {
          ...chosen,
          rolledAt: Date.now(),
          isCompleted: false,
          proofImage: undefined,
          completedAt: undefined,
        },
      };
    });
  };

  const changeMood = (mood: string) => {
    updateState((prev) => ({
      ...prev,
      currentMood: mood,
    }));
  };

  const addGalleryItem = (newItem: Omit<GalleryItem, "id">) => {
    updateState((prev) => {
      const generatedItem: GalleryItem = {
        ...newItem,
        id: `gal-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      };
      const existingGallery = prev.gallery || DEFAULT_GALLERY;
      return {
        ...prev,
        gallery: [generatedItem, ...existingGallery],
      };
    });
  };

  const deleteGalleryItem = (id: string) => {
    updateState((prev) => {
      const existingGallery = prev.gallery || DEFAULT_GALLERY;
      return {
        ...prev,
        gallery: existingGallery.filter((item) => item.id !== id),
      };
    });
  };

  return (
    <GardenContext.Provider
      value={{
        state,
        plantEmotion,
        completeQuest,
        skipQuest,
        waterPlant,
        buyDecoration,
        addCoins,
        forceRefreshQuest,
        changeMood,
        addGalleryItem,
        deleteGalleryItem,
      }}
    >
      {children}
    </GardenContext.Provider>
  );
}

export function useGarden() {
  const context = useContext(GardenContext);
  if (!context) {
    throw new Error("useGarden must be used within a GardenProvider");
  }
  return context;
}
