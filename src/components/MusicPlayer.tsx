import { useState, useEffect, useRef } from "react";
import { Music, Volume2, VolumeX, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useGarden } from "./GardenContext";
import { MOODS_DATA } from "../lib/moodConfig";

// Beautiful Minecraft C418 (Sweden / Wet Hands) nostalgic progressions
const CHORDS = [
  [55, 59, 62, 66], // Gmaj7 (G3, B3, D4, F#4)
  [50, 54, 57, 61], // Dmaj7 (D3, F#3, A3, C#4)
  [57, 60, 64, 67], // Am7 (A3, C4, E4, G4)
  [48, 52, 55, 59], // Cmaj7 (C3, E3, G3, B3)
  [52, 55, 59, 62], // Em7 (E3, G3, B3, D4)
];

function midiToFreq(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12);
}

export default function MusicPlayer() {
  const { state } = useGarden();
  const currentMood = state.currentMood || "Peaceful";
  const moodRef = useRef(currentMood);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [activeBars, setActiveBars] = useState<number[]>([10, 10, 10, 10, 10]);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const playStateRef = useRef(false);
  const schedulerTimerRef = useRef<number | null>(null);
  const currentChordIdxRef = useRef(0);
  const noteIndexRef = useRef(0);

  // Sync ref to avoid closure capture issues
  useEffect(() => {
    moodRef.current = currentMood;
  }, [currentMood]);

  // Initialize Audio Context on demand (user-gesture required)
  const initAudio = () => {
    if (!audioCtxRef.current) {
      // Support standard or webkit Contexts
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
      
      const gain = audioCtxRef.current.createGain();
      gain.gain.setValueAtTime(volume * 0.15, audioCtxRef.current.currentTime); // keep synth soft
      gain.connect(audioCtxRef.current.destination);
      gainNodeRef.current = gain;
    }
  };

  // Keep volume gain updated
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume * 0.15, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      stopSequence();
    };
  }, []);

  const playChimeNote = (freq: number, startTime: number) => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;

    const ctx = audioCtxRef.current;
    
    // Create oscillator and gain nodes
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();

    // Soft cozy sine mixed with clean triangle for chime bell look
    osc.type = Math.random() > 0.45 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    // Dynamic cozy lowpass filter to replicate the warm upright piano room shape of C418
    const lowpassFilter = ctx.createBiquadFilter();
    lowpassFilter.type = "lowpass";
    lowpassFilter.frequency.setValueAtTime(950, startTime);
    lowpassFilter.Q.setValueAtTime(1.0, startTime);

    // Subtle vibrato (LFO) for soft physical tape drift
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    vibrato.frequency.value = 3.8; // slower nostalgic hover
    vibratoGain.gain.value = 1.1; // gentle pitch drift
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    // Beautiful envelope (organic piano: instant attack, long cozy pedaled decay)
    oscGain.gain.setValueAtTime(0, startTime);
    oscGain.gain.linearRampToValueAtTime(0.72, startTime + 0.08); // soft hammer attack
    oscGain.gain.exponentialRampToValueAtTime(0.001, startTime + 2.5); // long decaying ring

    // Route signals: osc -> oscGain -> lowpassFilter -> main gain node
    osc.connect(oscGain);
    oscGain.connect(lowpassFilter);
    lowpassFilter.connect(gainNodeRef.current);

    vibrato.start(startTime);
    osc.start(startTime);

    // Stop and compile cleanup
    vibrato.stop(startTime + 2.8);
    osc.stop(startTime + 2.8);

    // Micro visual trigger for frequency equalizer bars
    setTimeout(() => {
      if (playStateRef.current) {
        animateEqualizer();
      }
    }, (startTime - ctx.currentTime) * 1000);
  };

  const animateEqualizer = () => {
    setActiveBars(Array.from({ length: 6 }, () => Math.floor(Math.random() * 24) + 8));
    setTimeout(() => {
      setActiveBars([8, 12, 6, 14, 10, 8]);
    }, 400);
  };

  const startSequence = () => {
    if (!audioCtxRef.current) return;
    
    const context = audioCtxRef.current;
    if (context.state === "suspended") {
      context.resume();
    }

    playStateRef.current = true;
    currentChordIdxRef.current = 0;
    noteIndexRef.current = 0;

    const scheduleNextNotes = () => {
      if (!playStateRef.current || !audioCtxRef.current) return;

      const activeMoodId = moodRef.current;
      const activeDetail = MOODS_DATA[activeMoodId] || MOODS_DATA.Peaceful;
      const currentChordSet = activeDetail.chords || CHORDS;

      // Safe bounds checking
      const currentChordIdx = currentChordIdxRef.current % currentChordSet.length;
      const chord = currentChordSet[currentChordIdx];
      
      // Pick a beautiful arpeggiated note from the current chord
      const midiNote = chord[noteIndexRef.current % chord.length];
      
      // Octave transposition for beautiful ambient sparkles!
      // Sometimes play normal octave, sometimes a beautiful high sparkling octave chime
      const octOffset = noteIndexRef.current % 4 === 0 ? 0 : Math.random() > 0.75 ? 12 : 0;
      const finalNote = midiNote + octOffset;
      const freq = midiToFreq(finalNote);

      playChimeNote(freq, audioCtxRef.current.currentTime);

      noteIndexRef.current += 1;

      // Cycle chords slowly
      if (noteIndexRef.current % 4 === 0) {
        currentChordIdxRef.current = (currentChordIdxRef.current + 1) % currentChordSet.length;
      }

      // Schedule at random cozy intervals (0.8s to 1.3s) for organic humanized tempo
      const nextDelay = 700 + Math.random() * 500;
      schedulerTimerRef.current = window.setTimeout(scheduleNextNotes, nextDelay);
    };

    scheduleNextNotes();
  };

  const stopSequence = () => {
    playStateRef.current = false;
    if (schedulerTimerRef.current) {
      clearTimeout(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
    setActiveBars([10, 10, 10, 10, 10]);
  };

  const togglePlayback = () => {
    initAudio();
    if (isPlaying) {
      stopSequence();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startSequence();
    }
  };

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-full glass-card border border-rose-100 z-40">
      <div className="flex items-center gap-1 xl:gap-2">
        <button
          onClick={togglePlayback}
          className={`p-2 rounded-full cursor-pointer transition-all ${
            isPlaying 
              ? "bg-rose-100 text-rose-600 animate-pulse-slow font-medium shadow-sm" 
              : "bg-white/45 text-rose-400 hover:bg-rose-50"
          }`}
          title={isPlaying ? "Mute Ambient Theme" : "Listen to Minecraft - Sweden (C418)"}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        {/* Minimal Audio visualizer bars */}
        <div className="flex items-end gap-0.5 h-6 w-11 px-1 justify-center">
          {activeBars.map((height, i) => (
            <motion.div
              key={i}
              className="w-[3px] bg-rose-400 rounded-full"
              animate={{ height }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ minHeight: "3px" }}
            />
          ))}
        </div>
      </div>

      <div className="hidden sm:flex flex-col text-[10px] leading-tight select-none">
        <span className="font-medium text-rose-700/80">C418 - Sweden 🍃</span>
        <span className="text-pink-400 font-mono">Minecraft Theme 🌸</span>
      </div>

      <div className="flex items-center gap-1.5 pl-1">
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-12 h-1 rounded-lg bg-pink-100 appearance-none cursor-pointer accent-rose-400 text-rose-500"
          title="Adjust softness"
        />
      </div>
    </div>
  );
}
