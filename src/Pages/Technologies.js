import React, { useState } from "react";
import { techStackDetails } from "../Details";

const {
  html,
  css,
  js,
  react,
  clanguage,
  tailwind,
  java,
  csharp,
  vscode,
  git,
  github,
  figma,
  nodejs,
  express,
  postgresql,
  php,
  quasar,
  kotlin,
  vuejs,
  docker,
  postman,
} = techStackDetails;

const SKILLS = [
  { icon: clanguage, title: "C" },
  { icon: java, title: "Java" },
  { icon: csharp, title: "C#" },
  { icon: html, title: "HTML5" },
  { icon: css, title: "CSS3" },
  { icon: js, title: "JavaScript" },
  { icon: react, title: "React" },
  { icon: nodejs, title: "Node.js" },
  { icon: express, title: "Express.js" },
  { icon: postgresql, title: "PostgreSQL" },
  { icon: php, title: "PHP" },
  { icon: quasar, title: "Quasar" },
  { icon: tailwind, title: "Tailwind CSS" },
  { icon: kotlin, title: "Kotlin" },
  { icon: vuejs, title: "Vue.js" },
];

const TOOLS = [
  { icon: vscode, title: "VS Code" },
  { icon: git, title: "Git" },
  { icon: github, title: "GitHub" },
  { icon: figma, title: "Figma" },
  { icon: docker, title: "Docker" },
  { icon: postman, title: "Postman" },
];

function Technologies() {
  const [tab, setTab] = useState("skills");
  const items = tab === "skills" ? SKILLS : TOOLS;

  return (
    <div className="p-5 md:p-7">
      <div className="flex gap-2 mb-6">
        {["skills", "tools"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md border-2 border-ink font-title text-xs tracking-widest transition-all ${
              tab === t
                ? "bg-[#c4b5fd] shadow-pop-sm -translate-y-0.5"
                : "bg-white hover:bg-[#c4b5fd]/40"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* key remounts the grid so the stagger animation replays on every tab switch */}
      <div key={tab} className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="group flex flex-col items-center gap-2 rounded-xl border-2 border-ink bg-white p-3 shadow-pop-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop anim-fade-up"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <img
              src={item.icon}
              alt=""
              className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6"
            />
            <span className="font-pixel text-lg leading-none text-center">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Technologies;
