import React from "react";

const LINE = "#3b2616";

// Vintage biplane, facing right. Brown gradients only.
function Biplane({ width = 130 }) {
  return (
    <svg
      width={width}
      viewBox="0 0 124 76"
      fill="none"
      stroke={LINE}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="planeBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c995" />
          <stop offset="1" stopColor="#b57b42" />
        </linearGradient>
        <linearGradient id="planeWing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98b4e" />
          <stop offset="1" stopColor="#7a4a22" />
        </linearGradient>
        <linearGradient id="planeDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9a6430" />
          <stop offset="1" stopColor="#4a2d14" />
        </linearGradient>
      </defs>

      {/* tail stabilizer */}
      <rect x="3" y="38" width="22" height="5" rx="2.5" fill="url(#planeWing)" />

      {/* lower wing */}
      <rect x="38" y="54" width="52" height="7" rx="3.5" fill="url(#planeWing)" />

      {/* landing gear */}
      <path d="M80 52 L84 66 M98 52 L92 66 M84 66 H92" />
      <circle cx="88" cy="68" r="6" fill={LINE} />
      <circle cx="88" cy="68" r="2" fill="#f2c995" stroke="none" />

      {/* wing struts */}
      <path d="M46 18 V54 M84 18 V54" />

      {/* fuselage */}
      <path d="M9 36 L30 30 Q60 26 100 28 L100 52 Q60 50 30 44 L9 40 Z" fill="url(#planeBody)" />

      {/* tail fin */}
      <path d="M10 35 L6 17 L23 31 Z" fill="url(#planeDark)" />

      {/* engine cowl */}
      <rect x="98" y="27" width="15" height="26" rx="6" fill="url(#planeDark)" />

      {/* roundel */}
      <circle cx="58" cy="40" r="6.5" fill="#f8e3c4" strokeWidth="2.5" />
      <circle cx="58" cy="40" r="2.6" fill="#7a4a22" stroke="none" />

      {/* pilot: scarf, head, cap, goggles */}
      <path className="plane-scarf" d="M66 27 Q58 22 49 26 Q56 29 66 30 Z" fill="url(#planeWing)" strokeWidth="2.5" />
      <circle cx="72" cy="25" r="6.5" fill="url(#planeBody)" />
      <path d="M65.5 24 Q66 17.5 72.5 18 Q78.5 18.5 78.5 24 Z" fill="url(#planeDark)" strokeWidth="2.5" />
      <circle cx="75.5" cy="25.5" r="2.4" fill="#f8e3c4" strokeWidth="2" />

      {/* upper wing */}
      <rect x="36" y="9" width="56" height="9" rx="4.5" fill="url(#planeWing)" />

      {/* propeller */}
      <ellipse className="plane-prop" cx="117" cy="40" rx="3" ry="17" fill={LINE} />
      <circle cx="114" cy="40" r="2.4" fill="#f2c995" strokeWidth="2" />
    </svg>
  );
}

export default Biplane;
