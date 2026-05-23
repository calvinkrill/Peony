import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Particle {
  id: string;
  x: number;
  y: number;
  emoji: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

const HEART_VARIETIES = ["🌸", "💕", "💖", "💗", "✨", "🌸", "🧸", "🌷", "🎀", "💝"];

export default function FloatingHearts() {
  const [particles, setParticles] = useState<Particle[]>([]);

  // Function to spawn a random particle
  const spawnParticle = (customX?: number, customY?: number, emojiList: string[] = HEART_VARIETIES) => {
    const id = `${Date.now()}-${Math.random()}`;
    const x = customX !== undefined ? customX : Math.random() * 100; // if customized, it's absolute px, else relative %
    const y = customY !== undefined ? customY : 105; // spawn below screen by default
    const emoji = emojiList[Math.floor(Math.random() * emojiList.length)];
    const size = Math.floor(Math.random() * 24) + 14; // size range 14px to 38px
    const duration = Math.random() * 6 + 5; // 5 to 11 seconds
    const delay = Math.random() * 0.5;
    const drift = (Math.random() - 0.5) * 80; // horizontal wave range

    const newParticle: Particle = {
      id,
      x,
      y,
      emoji,
      size,
      duration,
      delay,
      drift,
    };

    setParticles((prev) => [...prev, newParticle].slice(-80)); // Limit count to 80 particles for responsiveness
  };

  // Auto spawn background particles slowly
  useEffect(() => {
    const interval = setInterval(() => {
      // Don't auto-spawn too many to keep it lightweight
      if (particles.length < 35) {
        spawnParticle();
      }
    }, 1300);

    return () => clearInterval(interval);
  }, [particles.length]);

  // Handle custom burst triggers
  useEffect(() => {
    const handleSpawnEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ x: number; y: number; count?: number; emojis?: string[] }>;
      const { x, y, count = 12, emojis = HEART_VARIETIES } = customEvent.detail || {};

      // Spawn a cluster centered around the target event
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          const id = `${Date.now()}-${Math.random()}`;
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.random() * 100;
          const targetX = x + Math.cos(angle) * distance;
          const targetY = y + Math.sin(angle) * distance;

          const newParticle: Particle = {
            id,
            x: targetX,
            y: targetY,
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            size: Math.floor(Math.random() * 20) + 16,
            duration: Math.random() * 3 + 2.5, // faster speeds for burst clicks
            delay: Math.random() * 0.15,
            drift: (Math.random() - 0.5) * 120,
          };

          setParticles((prev) => [...prev, newParticle]);
        }, i * 30);
      }
    };

    window.addEventListener("spawn-hearts", handleSpawnEvent);
    return () => window.removeEventListener("spawn-hearts", handleSpawnEvent);
  }, []);

  // Remove particle after life ends
  const removeParticle = (id: string) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => {
          const isAbsolute = p.y < 100; // Spawned at a specific pixel overlay
          const leftStyle = isAbsolute ? `${p.x}px` : `${p.x}%`;
          const topStyle = isAbsolute ? `${p.y}px` : "auto";
          const bottomStyle = isAbsolute ? "auto" : "-40px";

          return (
            <motion.div
              key={p.id}
              className="absolute select-none select-none filter drop-shadow-sm pointer-events-none"
              style={{
                left: leftStyle,
                top: topStyle,
                bottom: bottomStyle,
                fontSize: `${p.size}px`,
              }}
              initial={{
                opacity: 0,
                y: 0,
                x: 0,
                scale: 0.3,
              }}
              animate={{
                opacity: [0, 0.9, 0.9, 0],
                y: isAbsolute ? -300 : -1100, // rise up
                x: [0, p.drift / 2, -p.drift / 3, p.drift], // elegant sway
                scale: [0.3, 1.1, 1, 0.7],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeOut",
              }}
              onAnimationComplete={() => removeParticle(p.id)}
            >
              {p.emoji}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// Help utility for spawning particles from any interactive React element
export const triggerHeartBurst = (e: React.MouseEvent | React.TouchEvent, count = 10, customEmojis?: string[]) => {
  let clientX = 0;
  let clientY = 0;

  if ("touches" in e) {
    if (e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }

  // If fallback coords are zero, pick center
  if (clientX === 0 && clientY === 0) {
    clientX = window.innerWidth / 2;
    clientY = window.innerHeight / 2;
  }

  const event = new CustomEvent("spawn-hearts", {
    detail: { x: clientX, y: clientY, count, emojis: customEmojis },
  });
  window.dispatchEvent(event);
};
