import React from "react";

// Flat, thick-outline icons drawn for this portfolio.
const LINE = "#3f3a34";
const base = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: LINE,
  strokeWidth: 3.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export function FolderIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M8 20 Q8 13 15 13 H25 L30 19 H49 Q56 19 56 26 V47 Q56 54 49 54 H15 Q8 54 8 47 Z" fill="#d8c76a" />
      <path d="M6 31 Q6 26 11.5 26 H53 Q58.5 26 57.5 31.5 L54.5 50 Q53.7 54 49 54 H13 Q8.5 54 7.7 50 Z" fill="#f7ef9a" />
    </svg>
  );
}

export function InfoIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <circle cx="32" cy="32" r="25" fill="#9aa8e8" />
      <circle cx="32" cy="19.5" r="3.6" fill="#4a56a8" />
      <path d="M25.5 28 H35 V41 H38.5 V46 H25.5 V41 H29 V32.5 H25.5 Z" fill="#4a56a8" />
    </svg>
  );
}

export function PhoneIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <circle cx="32" cy="32" r="25" fill="#a6e3a1" />
      <path
        d="M22 19.5 L27.5 18.5 L30.5 26 L27 29 C29 33.5 31.5 36 36 38 L39 34.5 L46.5 37.5 L45.5 43 C45 46 42 48 39 47.5 C28.5 45.5 20 37 18 26.5 C17.5 23.5 19 20.5 22 19.5 Z"
        fill="#3f9150"
      />
    </svg>
  );
}

export function FilmIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <rect x="6" y="14" width="52" height="36" rx="4" fill="#d98e3f" />
      <path d="M10 21 H54 M10 43 H54" strokeWidth="3" strokeDasharray="4 3.5" />
      <path d="M28 27 L40 32 L28 37 Z" fill="#f3d9a8" strokeWidth="3" />
    </svg>
  );
}

export function ToolboxIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M23 24 V18 Q23 13 28 13 H36 Q41 13 41 18 V24" />
      <rect x="7" y="24" width="50" height="29" rx="5" fill="#c4b5fd" />
      <path d="M7 37 H57" />
      <rect x="27" y="32" width="10" height="11" rx="2.5" fill="#ffd23f" />
    </svg>
  );
}

export function DocumentIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M14 8 H38 L52 22 V54 Q52 58 48 58 H16 Q12 58 12 54 V12 Q12 8 16 8 Z" fill="#f4efe3" />
      <path d="M38 8 V19 Q38 22 41 22 H52" fill="#e3d9c0" />
      <path d="M20 30 Q24 27 28 30 T36 30 T44 30" strokeWidth="3" />
      <path d="M20 38 Q24 35 28 38 T36 38 T44 38" strokeWidth="3" />
      <path d="M20 46 Q24 43 28 46 T36 46" strokeWidth="3" />
    </svg>
  );
}
