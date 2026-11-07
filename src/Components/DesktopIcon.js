import React from "react";

function DesktopIcon({ app, delay, active, onOpen }) {
  const { Icon } = app;
  const Tag = app.href ? "a" : "button";
  const props = app.href
    ? { href: app.href, target: "_blank", rel: "noreferrer noopener", "aria-label": `${app.title} (opens in a new tab)` }
    : { onClick: () => onOpen(app.id), "aria-label": `Open ${app.title}` };

  return (
    <Tag
      {...props}
      className={`hover-wobble group flex flex-col items-center gap-1 w-24 px-1 py-2 rounded-2xl focus:outline-none transition-colors duration-200 anim-icon-drop ${
        active ? "bg-ink/25" : "hover:bg-ink/15 focus-visible:bg-ink/25"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <Icon className="wobble-target w-14 h-14 md:w-16 md:h-16 transition-transform duration-200 group-hover:-translate-y-1 group-active:translate-y-0 drop-shadow-[0_3px_0_rgba(63,58,52,0.22)]" />
      <span
        className="font-label text-[13px] md:text-sm font-bold uppercase leading-tight tracking-wide text-[#3f3a34] text-center"
        style={{ textShadow: "0 1px 0 rgba(255,255,255,0.85)" }}
      >
        {app.label}
      </span>
    </Tag>
  );
}

export default DesktopIcon;
