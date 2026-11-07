import React from "react";
import { socialMediaUrl, personalDetails } from "../Details";
import githubIcon from "../assets/social/github.svg";
import linkedinIcon from "../assets/social/linkedin.svg";
import instagramIcon from "../assets/social/instagram.svg";

const LINKS = [
  { label: "GitHub", sub: "See my code", icon: githubIcon, href: socialMediaUrl.github, color: "#ffd23f" },
  { label: "LinkedIn", sub: "Let's connect", icon: linkedinIcon, href: socialMediaUrl.linkedin, color: "#7cc4ff" },
  { label: "Instagram", sub: "Say hi", icon: instagramIcon, href: socialMediaUrl.instagram, color: "#ffb3a7" },
];

function Contact() {
  return (
    <div className="p-5 md:p-7">
      <div className="anim-fade-up">
        <h2 className="text-xl md:text-2xl font-bold">Let's work together</h2>
        <p className="mt-2 text-sm md:text-base text-ink/75 leading-relaxed">
          I'm open to internships and collaborations. Reach out through any of these, and I'll get back to you,{" "}
          {personalDetails.name.split(" ")[0]} here.
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        {LINKS.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-4 rounded-xl border-2 border-ink bg-white p-3 shadow-pop transition-all duration-200 hover:-translate-y-1 hover:shadow-pop-lg active:translate-y-0 active:shadow-pop-sm anim-fade-up"
            style={{ animationDelay: `${150 + i * 90}ms` }}
          >
            <div
              className="w-12 h-12 rounded-lg border-2 border-ink flex items-center justify-center bg-ink"
              style={{ boxShadow: `3px 3px 0 ${l.color}` }}
            >
              <img
                src={l.icon}
                alt=""
                className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              />
            </div>
            <div className="flex-1">
              <div className="font-semibold leading-tight">{l.label}</div>
              <div className="font-pixel text-xl text-ink/60 leading-none mt-1">{l.sub}</div>
            </div>
            <span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Contact;
