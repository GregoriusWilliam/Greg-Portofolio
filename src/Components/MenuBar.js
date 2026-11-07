import React, { useEffect, useState } from "react";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function useBattery() {
  const [battery, setBattery] = useState({ level: 1, charging: false, supported: false });

  useEffect(() => {
    if (!navigator.getBattery) return undefined;
    let b;
    let cancelled = false;
    const update = () =>
      setBattery({ level: b.level, charging: b.charging, supported: true });

    navigator.getBattery().then((res) => {
      if (cancelled) return;
      b = res;
      update();
      b.addEventListener("levelchange", update);
      b.addEventListener("chargingchange", update);
    });

    return () => {
      cancelled = true;
      if (b) {
        b.removeEventListener("levelchange", update);
        b.removeEventListener("chargingchange", update);
      }
    };
  }, []);

  return battery;
}

function WifiIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round">
      <path d="M2 9a15 15 0 0 1 20 0" />
      <path d="M5.5 12.8a10 10 0 0 1 13 0" />
      <path d="M9 16.4a5 5 0 0 1 6 0" />
      <circle cx="12" cy="20" r="1" fill="#0f172a" />
    </svg>
  );
}

function BatteryIcon({ level, charging }) {
  const pct = Math.round(level * 100);
  const color = level < 0.2 && !charging ? "#ff6b6b" : "#4ade80";
  return (
    <div className="flex items-center gap-1" title={`Battery ${pct}%${charging ? " (charging)" : ""}`}>
      <div className="relative w-6 h-3 border-2 border-ink rounded-[3px]">
        <div className="h-full" style={{ width: `${pct}%`, background: color }} />
        <div className="absolute -right-[5px] top-[1px] w-[3px] h-1 bg-ink rounded-r-sm" />
      </div>
      <span className="hidden sm:inline font-pixel text-lg leading-none">{charging ? "⚡" : ""}{pct}%</span>
    </div>
  );
}

function MenuBar({ activeTitle }) {
  const now = useClock();
  const battery = useBattery();

  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });

  return (
    <header className="fixed top-0 left-0 right-0 h-8 z-[60] flex items-center justify-between px-3 bg-white/70 backdrop-blur-md border-b-2 border-ink text-ink select-none">
      <div className="flex items-center gap-3 min-w-0">
        <span className="font-title text-xs tracking-widest whitespace-nowrap">GREG'S PORTO</span>
        <span className="hidden sm:inline text-ink/30">|</span>
        <span className="hidden sm:inline font-pixel text-xl leading-none truncate">
          {activeTitle || "Desktop"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <WifiIcon />
        <BatteryIcon level={battery.level} charging={battery.charging} />
        <span className="font-pixel text-xl leading-none whitespace-nowrap">
          <span className="hidden sm:inline">{date}&nbsp;&nbsp;</span>
          {time}
        </span>
      </div>
    </header>
  );
}

export default MenuBar;
