import React, { useEffect, useRef, useState } from "react";

export const MENU_H = 32;
export const DOCK_H = 96;

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return mobile;
}

function initialRect(app, index) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(app.size.w, vw - 24);
  const h = Math.min(app.size.h, vh - MENU_H - DOCK_H - 16);
  const x = Math.max(12, Math.round((vw - w) / 2 + (index - 2) * 36));
  const y = Math.max(MENU_H + 8, Math.round((vh - h) / 2 - 30 + (index - 2) * 22));
  return { x, y, w, h };
}

function Window({
  app,
  index,
  zIndex,
  focused,
  minimized,
  maximized,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}) {
  const isMobile = useIsMobile();
  const [rect, setRect] = useState(() => initialRect(app, index));
  const [closing, setClosing] = useState(false);
  const drag = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const fullscreen = isMobile || maximized;

  const handleClose = () => {
    if (closing) return;
    setClosing(true);
    closeTimer.current = setTimeout(onClose, 180);
  };

  const onPointerDown = (e) => {
    onFocus();
    if (fullscreen || e.target.closest("button")) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: rect.x, oy: rect.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!drag.current) return;
    const { sx, sy, ox, oy } = drag.current;
    const x = Math.min(window.innerWidth - 120, Math.max(120 - rect.w, ox + e.clientX - sx));
    const y = Math.min(window.innerHeight - 60, Math.max(MENU_H, oy + e.clientY - sy));
    setRect((r) => ({ ...r, x, y }));
  };

  const endDrag = (e) => {
    if (!drag.current) return;
    drag.current = null;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const style = fullscreen
    ? {
        left: 0,
        top: MENU_H,
        width: "100%",
        height: `calc(100dvh - ${MENU_H + DOCK_H - 8}px)`,
      }
    : { left: rect.x, top: rect.y, width: rect.w, height: rect.h };

  return (
    <div
      role="dialog"
      aria-label={app.title}
      onPointerDown={onFocus}
      className={`fixed flex flex-col bg-white border-2 border-ink overflow-hidden ${
        fullscreen ? "rounded-none" : "rounded-xl"
      } ${focused ? "shadow-pop-lg" : "shadow-pop"} ${
        closing ? "anim-pop-out" : "anim-pop-in"
      }`}
      style={{ ...style, zIndex, display: minimized ? "none" : "flex" }}
    >
      {/* Title bar */}
      <div
        className="group flex items-center gap-3 px-3 h-10 shrink-0 border-b-2 border-ink select-none cursor-grab active:cursor-grabbing"
        style={{ background: app.color, touchAction: "none" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => !isMobile && onToggleMaximize()}
      >
        <div className="flex items-center gap-2">
          <button
            aria-label="Close"
            onClick={handleClose}
            className="w-4 h-4 rounded-full bg-coral border-2 border-ink text-[9px] leading-none font-bold text-ink flex items-center justify-center hover:scale-125 transition-transform"
          >
            <span className="opacity-0 group-hover:opacity-100">×</span>
          </button>
          <button
            aria-label="Minimize"
            onClick={onMinimize}
            className="w-4 h-4 rounded-full bg-sun border-2 border-ink text-[9px] leading-none font-bold text-ink flex items-center justify-center hover:scale-125 transition-transform"
          >
            <span className="opacity-0 group-hover:opacity-100">–</span>
          </button>
          {!isMobile && (
            <button
              aria-label={maximized ? "Restore" : "Maximize"}
              onClick={onToggleMaximize}
              className="w-4 h-4 rounded-full bg-[#4ade80] border-2 border-ink text-[9px] leading-none font-bold text-ink flex items-center justify-center hover:scale-125 transition-transform"
            >
              <span className="opacity-0 group-hover:opacity-100">+</span>
            </button>
          )}
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 font-title text-[11px] md:text-xs tracking-widest text-ink truncate pr-10">
          <app.Icon className="w-5 h-5 shrink-0" />
          <span className="truncate">{app.title.toUpperCase()}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto os-scroll text-ink bg-white">{children}</div>
    </div>
  );
}

export default Window;
