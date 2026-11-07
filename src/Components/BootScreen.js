import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const BOOT_LINES = [
  "Initializing sky engine...",
  "Loading clouds...",
  "Warming up the sun...",
  "Mounting projects...",
  "Welcome!",
];

function BootScreen({ onDone }) {
  const overlay = useRef(null);
  const bar = useRef(null);
  const logo = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.from(logo.current, {
        scale: 0.6,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(2)",
      });

      const tl = gsap.timeline({ onComplete: onDone });
      tl.to(state, {
        value: 100,
        duration: reduced ? 0.4 : 2.2,
        ease: "power1.inOut",
        onUpdate: () => {
          setProgress(Math.round(state.value));
          if (bar.current) bar.current.style.width = `${state.value}%`;
        },
      }).to(overlay.current, {
        opacity: 0,
        duration: reduced ? 0.1 : 0.7,
        ease: "power2.inOut",
      });
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const line = BOOT_LINES[Math.min(BOOT_LINES.length - 1, Math.floor((progress / 100) * BOOT_LINES.length))];

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center text-white select-none"
    >
      <div ref={logo} className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-3xl bg-sun border-4 border-white flex items-center justify-center font-title text-5xl text-ink shadow-[6px_6px_0_#7cc4ff] anim-float">
          G
        </div>
        <h1 className="mt-6 font-title text-2xl md:text-3xl tracking-widest">GREG'S PORTO</h1>
      </div>

      <div className="mt-10 w-64 md:w-80">
        <div className="h-5 border-2 border-white rounded-md p-[3px]">
          <div ref={bar} className="h-full bg-sky rounded-sm" style={{ width: "0%" }} />
        </div>
        <div className="mt-3 flex justify-between font-pixel text-xl text-white/80">
          <span>
            {line}
            <span className="anim-blink">_</span>
          </span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}

export default BootScreen;
