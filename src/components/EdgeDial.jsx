import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useGearAudio } from "../utils/useGearAudio";

gsap.registerPlugin(ScrollTrigger);

const TICKS = Array.from({ length: 37 }, (_, i) => i);

export default function EdgeDial({ sections = [] }) {
  const scopeRef = useRef(null);
  const wheelRef = useRef(null);
  const needleRef = useRef(null);
  const readoutRef = useRef(null);
  const activeIdxRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const { unlock, tickOnStep } = useGearAudio();

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const pct = Math.round(self.progress * 100);
          setScrollPct(pct);

          if (readoutRef.current) {
            readoutRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
          }
          if (needleRef.current) {
            gsap.set(needleRef.current, { top: `${self.progress * 100}%` });
          }

          const step = Math.round(self.progress * 36);
          tickOnStep(step, false);

          let currentIdx = 0;
          sections.forEach((sec, idx) => {
            const el = document.getElementById(sec.id);
            if (el) {
              const top = el.getBoundingClientRect().top;
              if (top <= window.innerHeight * 0.45) currentIdx = idx;
            }
          });

          if (currentIdx !== activeIdxRef.current) {
            activeIdxRef.current = currentIdx;
            setActiveIndex(currentIdx);
            tickOnStep(step, true);
          }
        },
      });
    },
    { scope: scopeRef, dependencies: [sections] }
  );

  const scrubFromClientY = (clientY) => {
    if (!wheelRef.current) return;
    const rect = wheelRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
  };

  const handlePointerDown = (e) => {
    unlock();
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubFromClientY(e.clientY);
  };

  const handlePointerMove = (e) => {
    if (e.buttons === 1) scrubFromClientY(e.clientY);
  };

  const handleWheelKeyDown = (e) => {
    unlock();
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      window.scrollBy({ top: maxScroll * 0.08, behavior: "smooth" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      window.scrollBy({ top: -maxScroll * 0.08, behavior: "smooth" });
    }
  };

  const jumpToSection = (id) => {
    unlock();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="edge-dial" ref={scopeRef} aria-label="Section scroll dial">
      <div className="dial-header">
        <span ref={readoutRef} className="dial-readout">
          00%
        </span>
      </div>

      <div className="dial-body">
        <nav className="dial-sections" aria-label="Quick section jump">
          {sections.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              className={`dial-sec-btn ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => jumpToSection(sec.id)}
              title={sec.label}
              aria-label={sec.label}
            >
              <span className="dial-code">
                {sec.code || String(idx).padStart(2, "0")}
              </span>
            </button>
          ))}
        </nav>

        <div
          ref={wheelRef}
          className="dial-wheel"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onKeyDown={handleWheelKeyDown}
          tabIndex={0}
          role="slider"
          aria-label="Scroll scrub wheel"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={scrollPct}
        >
          <div ref={needleRef} className="dial-needle" />
          {TICKS.map((t) => (
            <span
              key={t}
              className={`dial-tick ${t % 6 === 0 ? "is-major" : ""}`}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
