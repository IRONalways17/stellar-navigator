"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HiVolumeOff, HiVolumeUp } from "react-icons/hi";

export function AmbientAudioController() {
  const [isEnabled, setIsEnabled] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<{ oscillator: OscillatorNode; gain: GainNode } | null>(null);

  useEffect(() => {
    return () => {
      stopAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createAmbientSound = useCallback(async () => {
    if (audioContextRef.current) {
      return;
    }

    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = "sine";
    oscillator.frequency.value = 48;

    gain.gain.value = 0.0001;

    filter.type = "lowpass";
    filter.frequency.value = 450;
    filter.Q.value = 0.7;

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);

    oscillator.start();

    audioContextRef.current = context;
    sourcesRef.current = { oscillator, gain };

    let frameId: number;
    const modulate = () => {
      if (!sourcesRef.current || !audioContextRef.current) {
        return;
      }
      const now = audioContextRef.current.currentTime;
      const next = gain.gain.value + (Math.random() * 0.00012 - 0.00006);
      gain.gain.setTargetAtTime(Math.max(0.00002, Math.min(0.00035, next)), now, 2.5);
      oscillator.frequency.setTargetAtTime(44 + Math.random() * 6, now, 3.5);
      frameId = requestAnimationFrame(modulate);
    };
    frameId = requestAnimationFrame(modulate);

    return () => cancelAnimationFrame(frameId);
  }, []);

  const stopAudio = useCallback(() => {
    if (!audioContextRef.current || !sourcesRef.current) {
      return;
    }
    sourcesRef.current.oscillator.stop();
    sourcesRef.current.oscillator.disconnect();
    sourcesRef.current.gain.disconnect();
    audioContextRef.current.close();
    audioContextRef.current = null;
    sourcesRef.current = null;
  }, []);

  const toggleAudio = useCallback(async () => {
    if (!isEnabled) {
      await createAmbientSound();
      setIsEnabled(true);
    } else {
      stopAudio();
      setIsEnabled(false);
    }
  }, [createAmbientSound, isEnabled, stopAudio]);

  return (
    <div className="fixed right-6 top-6 z-[60] flex items-center gap-2 rounded-full border border-accent-electric/40 bg-space-navy/60 px-3 py-2 backdrop-blur-lg shadow-neon">
      <motion.button
        type="button"
        onClick={toggleAudio}
        aria-pressed={isEnabled}
        aria-label={isEnabled ? "Disable ambient space audio" : "Enable ambient space audio"}
        whileTap={{ scale: 0.9 }}
        className="flex items-center gap-2 text-sm font-medium tracking-wide text-text-soft"
      >
        <motion.span
          animate={{ rotate: isEnabled ? 360 : 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="text-accent-electric"
        >
          {isEnabled ? <HiVolumeUp size={20} /> : <HiVolumeOff size={20} />}
        </motion.span>
        <span className="font-spaceGrotesk uppercase text-xs">
          {isEnabled ? "Space Ambient On" : "Space Ambient Off"}
        </span>
      </motion.button>
    </div>
  );
}
