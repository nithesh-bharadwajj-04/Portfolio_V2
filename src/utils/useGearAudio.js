import { useCallback, useEffect, useRef, useState } from "react";

export function useGearAudio() {
  const ctxRef = useRef(null);
  const lastStepRef = useRef(-1);
  const [muted, setMuted] = useState(false);

  const ensureContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const unlock = useCallback(() => {
    ensureContext();
  }, [ensureContext]);

  // Unlock AudioContext automatically on the user's first click or keypress anywhere
  useEffect(() => {
    const handleFirstGesture = () => {
      ensureContext();
    };
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };
  }, [ensureContext]);

  const playClick = useCallback(
    (isDetent = false) => {
      if (muted) return;
      const ctx = ensureContext();
      if (!ctx || ctx.state !== "running") return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Mechanical ratchet click (higher crisp tick vs. deeper section detent)
      osc.type = "triangle";
      const startFreq = isDetent ? 520 : 1150;
      const endFreq = isDetent ? 140 : 280;
      const duration = isDetent ? 0.045 : 0.022;
      const peakGain = isDetent ? 0.14 : 0.07;

      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.005);
    },
    [muted, ensureContext]
  );

  const tickOnStep = useCallback(
    (step, isDetent = false) => {
      if (!isDetent && step === lastStepRef.current) return;
      lastStepRef.current = step;
      playClick(isDetent);
    },
    [playClick]
  );

  const toggleMute = useCallback(() => {
    ensureContext();
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        // Play a confirmation click when unmuting
        setTimeout(() => playClick(true), 20);
      }
      return next;
    });
  }, [ensureContext, playClick]);

  return { unlock, tickOnStep, muted, toggleMute };
}

export default useGearAudio;
