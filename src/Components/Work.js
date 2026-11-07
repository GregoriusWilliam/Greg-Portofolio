import React from "react";

function Work({ position, company, location, type, duration, description, accent = "#ffd23f" }) {
  return (
    <article className="relative pl-7 pb-8 last:pb-0 border-l-2 border-ink/30 ml-2">
      <div
        className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-ink"
        style={{ background: accent }}
      />

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
        <div>
          <h3 className="text-base md:text-lg font-semibold leading-snug">{position}</h3>
          <p className="text-sm text-ink/70 mt-0.5">
            {company} · {location}
          </p>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end gap-2">
          {type && (
            <span className="px-2 py-[2px] rounded-md border-2 border-ink bg-white font-pixel text-lg leading-tight shadow-pop-sm">
              {type}
            </span>
          )}
          <span className="font-pixel text-xl text-ink/70 leading-none">{duration}</span>
        </div>
      </div>

      {description && <p className="mt-3 text-sm leading-relaxed text-ink/80">{description}</p>}
    </article>
  );
}

export default Work;
