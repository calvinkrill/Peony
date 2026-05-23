export interface Compliment {
  id: string;
  text: string;
  subtext: string;
  category: "personality" | "smile" | "presence" | "heart";
}

export interface SpecialReason {
  id: string;
  title: string;
  description: string;
  emoji: string;
}

export interface LoveNote {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  fullContent: string;
  signature: string;
}

export interface TimelineItem {
  id: string;
  timeOfDay: string;
  title: string;
  description: string;
  quote: string;
  iconName: "sun" | "coffee" | "sparkles" | "moon" | "heart";
}

export interface MemoryItem {
  id: string;
  season: string;
  title: string;
  description: string;
  sparkleColor: string;
  gradient: string;
  emoji: string;
}

export interface DailyReminder {
  id: string;
  trigger: string;
  affirmation: string;
  reassurance: string;
  comfortTip: string;
}
