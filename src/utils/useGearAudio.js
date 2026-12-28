import { useCallback, useEffect, useRef, useState } from "react";

export function useGearAudio() {
  const ctxRef = useRef(null);
  const lastStepRef = useRef(-1);
  const lastTimeRef = useRef(0);
  const [muted, setMuted] = useState(false);

  const unlock = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current && ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
  }, []);

  // Automatically unlock audio on first user gesture anywhere on the page
  useEffect(() => {
    const onGesture = () => unlock();
    window.addEventListener("pointerdown", onGesture, { once: true });
    window.addEventListener("wheel", onGesture, { once: true, passive: true });
    window.addEventListener("keydown", onGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("wheel", onGesture);
      window.removeEventListener("keydown", onGesture);
    };
  }, [unlock]);

  const playTick = useCallback(
    (isDetent = false) => {
      if (muted || !ctxRef.current || ctxRef.current.state !== "running") return;
      const ctx = ctxRef.current;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(isDetent ? 190 : 340, now);
      osc.frequency.exponentialRampToValueAtTime(isDetent ? 58 : 95, now + 0.022);

      const peak = isDetent ? 0.075 : 0.032;
      gain.gain.setValueAtTime(peak, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.028);
    },
    [muted]
  );

  const tickOnStep = useCallback(
    (stepIndex, isDetent = false) => {
      const now = performance.now();
      if (!isDetent && (stepIndex === lastStepRef.current || now - lastTimeRef.current < 26)) {
        return;
      }
      lastStepRef.current = stepIndex;
      lastTimeRef.current = now;
      playTick(isDetent);
    },
    [playTick]
  );

  const toggleMute = useCallback(() => {
    unlock();
    setMuted((m) => !m);
  }, [unlock]);

  return { unlock, tickOnStep, muted, toggleMute };
}