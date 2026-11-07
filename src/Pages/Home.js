import React from "react";
import { ReactTyped } from "react-typed";
import { personalDetails } from "../Details";

// Hero text that sits on the desktop behind the windows
function Home({ hidden = false }) {
  const { name } = personalDetails;

  return (
    <div
      className={`pointer-events-none flex flex-col items-center text-center px-4 transition-opacity duration-500 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-pixel text-2xl md:text-3xl text-ink/70 anim-fade-up" style={{ animationDelay: "300ms" }}>
        Hi, I'm
      </p>

      <h1
        className="mt-1 font-title text-2xl sm:text-3xl md:text-5xl text-ink tracking-wide leading-tight anim-fade-up"
        style={{ animationDelay: "450ms", textShadow: "3px 3px 0 rgba(255,255,255,0.9)" }}
      >
        <ReactTyped strings={[name]} typeSpeed={70} startDelay={900} showCursor cursorChar="_" />
      </h1>

      <p
        className="mt-8 px-4 py-1 rounded-full border-2 border-ink bg-white/80 font-pixel text-xl anim-float"
        style={{ animationDelay: "1s" }}
      >
        ↓ Click an icon to open a window ↓
      </p>
    </div>
  );
}

export default Home;
