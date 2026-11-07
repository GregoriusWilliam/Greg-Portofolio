import React from "react";
import Biplane from "./Biplane";

// durations/delays are negative so clouds are already spread across the screen on load
const BACK_CLOUDS = [
  { top: "14%", w: 150, h: 36, dur: 90, delay: -20, op: 0.55 },
  { top: "30%", w: 200, h: 46, dur: 110, delay: -70, op: 0.5 },
  { top: "55%", w: 170, h: 40, dur: 100, delay: -45, op: 0.45 },
  { top: "72%", w: 220, h: 50, dur: 120, delay: -10, op: 0.4 },
];

const FRONT_CLOUDS = [
  { top: "20%", w: 120, h: 30, dur: 55, delay: -30, op: 0.95 },
  { top: "42%", w: 160, h: 38, dur: 65, delay: -5, op: 0.95 },
  { top: "64%", w: 130, h: 32, dur: 50, delay: -38, op: 0.9 },
  { top: "82%", w: 180, h: 42, dur: 70, delay: -55, op: 0.9 },
];

function Cloud({ c }) {
  return (
    <div
      className="cloud"
      style={{
        top: c.top,
        width: c.w,
        height: c.h,
        opacity: c.op,
        "--dur": `${c.dur}s`,
        "--delay": `${c.delay}s`,
      }}
    />
  );
}

function SkyBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden sky-bg" aria-hidden="true">
      <div className="absolute inset-0 sky-grid" />

      <div className="sun absolute top-16 right-[12%] w-24 h-24 md:w-32 md:h-32 rounded-full" />

      {BACK_CLOUDS.map((c, i) => (
        <Cloud key={`b${i}`} c={c} />
      ))}

      <div className="plane" style={{ top: "9%" }}>
        <Biplane />
      </div>

      {FRONT_CLOUDS.map((c, i) => (
        <Cloud key={`f${i}`} c={c} />
      ))}
    </div>
  );
}

export default SkyBackground;
