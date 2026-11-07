import React, { useState, useCallback, useRef } from "react";

import { APPS } from "./apps";
import BootScreen from "./Components/BootScreen";
import SkyBackground from "./Components/SkyBackground";
import MenuBar from "./Components/MenuBar";
import DesktopIcon from "./Components/DesktopIcon";
import Dock from "./Components/Dock";
import Window from "./Components/Window";
import Home from "./Pages/Home";

const BASE_Z = 20;

function App() {
  const [booted, setBooted] = useState(false);
  // windows[id] = { minimized, maximized, z, order }; absent = closed
  const [windows, setWindows] = useState({});
  const [focusedId, setFocusedId] = useState(null);
  const zCounter = useRef(BASE_Z);

  const nextZ = useCallback(() => {
    zCounter.current += 1;
    return zCounter.current;
  }, []);

  const focus = useCallback(
    (id) => {
      setFocusedId(id);
      setWindows((w) => (w[id] ? { ...w, [id]: { ...w[id], z: nextZ() } } : w));
    },
    [nextZ]
  );

  const open = useCallback(
    (id) => {
      setWindows((w) => {
        const z = nextZ();
        if (w[id]) return { ...w, [id]: { ...w[id], minimized: false, z } };
        return { ...w, [id]: { minimized: false, maximized: false, z, order: Object.keys(w).length } };
      });
      setFocusedId(id);
    },
    [nextZ]
  );

  const close = useCallback((id) => {
    setWindows((w) => {
      const { [id]: _removed, ...rest } = w;
      return rest;
    });
    setFocusedId((f) => (f === id ? null : f));
  }, []);

  const minimize = useCallback((id) => {
    setWindows((w) => (w[id] ? { ...w, [id]: { ...w[id], minimized: true } } : w));
    setFocusedId((f) => (f === id ? null : f));
  }, []);

  const toggleMaximize = useCallback((id) => {
    setWindows((w) => (w[id] ? { ...w, [id]: { ...w[id], maximized: !w[id].maximized } } : w));
  }, []);

  // Dock behaviour: closed -> open, minimized -> restore, focused -> minimize, background -> focus
  const toggleFromDock = useCallback(
    (id) => {
      const w = windows[id];
      if (!w) return open(id);
      if (w.minimized) return open(id);
      if (focusedId === id) return minimize(id);
      return focus(id);
    },
    [windows, focusedId, open, minimize, focus]
  );

  const activeTitle = focusedId ? APPS.find((a) => a.id === focusedId)?.title : null;
  const hasVisibleWindow = Object.values(windows).some((w) => !w.minimized);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <SkyBackground />

      {booted && (
        <>
          <MenuBar activeTitle={activeTitle} />

          {/* Desktop icons */}
          <div className="absolute inset-x-0 top-8 bottom-0 overflow-hidden" onPointerDown={() => setFocusedId(null)}>
            <div className="grid grid-cols-3 justify-items-center gap-3 px-4 pt-6 md:absolute md:left-6 md:top-5 md:bottom-5 md:flex md:flex-col md:flex-wrap md:content-start md:justify-between md:gap-x-2 md:gap-y-1 md:p-0">
              {APPS.map((app, i) => (
                <DesktopIcon key={app.id} app={app} delay={200 + i * 120} active={focusedId === app.id} onOpen={open} />
              ))}
            </div>

            <div className="pointer-events-none mt-8 md:mt-0 md:absolute md:inset-0 md:flex md:items-center md:justify-center">
              <Home hidden={hasVisibleWindow} />
            </div>
          </div>

          {/* Windows */}
          {APPS.filter((a) => windows[a.id]).map((app) => {
            const w = windows[app.id];
            return (
              <Window
                key={app.id}
                app={app}
                index={w.order % 5}
                zIndex={w.z}
                focused={focusedId === app.id}
                minimized={w.minimized}
                maximized={w.maximized}
                onFocus={() => focusedId !== app.id && focus(app.id)}
                onClose={() => close(app.id)}
                onMinimize={() => minimize(app.id)}
                onToggleMaximize={() => toggleMaximize(app.id)}
              >
                <app.Component />
              </Window>
            );
          })}

          <Dock apps={APPS} windows={windows} onToggle={toggleFromDock} />
        </>
      )}

      {!booted && <BootScreen onDone={() => setBooted(true)} />}
    </div>
  );
}

export default App;
