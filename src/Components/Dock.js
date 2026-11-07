import React from "react";
import { socialMediaUrl } from "../Details";
import githubIcon from "../assets/social/github.svg";
import linkedinIcon from "../assets/social/linkedin.svg";
import instagramIcon from "../assets/social/instagram.svg";

const SOCIALS = [
  { key: "github", label: "GitHub", icon: githubIcon, href: socialMediaUrl.github },
  { key: "linkedin", label: "LinkedIn", icon: linkedinIcon, href: socialMediaUrl.linkedin },
  { key: "instagram", label: "Instagram", icon: instagramIcon, href: socialMediaUrl.instagram },
];

function Tooltip({ children }) {
  return (
    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-[2px] font-pixel text-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
      {children}
    </span>
  );
}

function Dock({ apps, windows, onToggle }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-3 z-[55] flex justify-center pointer-events-none anim-dock-up"
      aria-label="Dock"
    >
      <div className="pointer-events-auto flex items-end gap-2 md:gap-3 rounded-2xl border-2 border-ink bg-white/60 backdrop-blur-md px-3 py-2 shadow-pop">
        {apps.map((app) => {
          const w = windows[app.id];
          const isOpen = !!w;
          const Tag = app.href ? "a" : "button";
          const props = app.href
            ? { href: app.href, target: "_blank", rel: "noreferrer noopener", "aria-label": `${app.title} (opens in a new tab)` }
            : { onClick: () => onToggle(app.id), "aria-label": app.title };
          return (
            <Tag
              key={app.id}
              {...props}
              className="group relative flex flex-col items-center focus:outline-none"
            >
              <Tooltip>{app.label}</Tooltip>
              <div className="w-11 h-11 md:w-12 md:h-12 p-0.5 transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-110 group-active:scale-95 group-focus-visible:ring-4 ring-white rounded-xl">
                <app.Icon className="w-full h-full drop-shadow-[0_2px_0_rgba(63,58,52,0.22)]" />
              </div>
              <span
                className={`mt-1 h-1.5 w-1.5 rounded-full transition-all ${
                  isOpen ? (w.minimized ? "bg-ink/40" : "bg-ink") : "bg-transparent"
                }`}
              />
            </Tag>
          );
        })}

        <div className="hidden md:block self-stretch w-[2px] bg-ink/30 mx-1" />

        {SOCIALS.map((s) => (
          <a
            key={s.key}
            href={s.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={s.label}
            className="group relative hidden md:flex flex-col items-center"
          >
            <Tooltip>{s.label}</Tooltip>
            <div className="w-12 h-12 rounded-xl border-2 border-ink bg-ink flex items-center justify-center shadow-pop-sm transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-110 group-active:scale-95">
              <img src={s.icon} alt="" className="w-6 h-6" />
            </div>
            <span className="mt-1 h-1.5 w-1.5" />
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Dock;
