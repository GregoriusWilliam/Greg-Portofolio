import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

function Project({ title, image, description, techstack, index = 0 }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => e.key === "Escape" && setZoomed(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  const tags = techstack.split(",").map((t) => t.trim()).filter(Boolean);

  return (
    <article
      className="group flex flex-col rounded-xl border-2 border-ink bg-white overflow-hidden shadow-pop transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop-lg anim-fade-up"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <button
        type="button"
        onClick={() => setZoomed(true)}
        className="relative h-40 bg-sky/20 border-b-2 border-ink overflow-hidden cursor-zoom-in"
        aria-label={`Zoom ${title} screenshot`}
      >
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </button>

      <div className="flex flex-col flex-grow p-4">
        <h3 className="font-semibold leading-snug">{title}</h3>
        <p className="mt-2 text-sm text-ink/75 leading-relaxed">{description}</p>

        <div className="flex flex-wrap gap-1.5 pt-4 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-[1px] rounded-md border-2 border-ink bg-sun/70 font-pixel text-lg leading-tight"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {zoomed &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-ink/90 flex items-center justify-center p-4 md:p-10 cursor-zoom-out anim-fade-up"
            onClick={() => setZoomed(false)}
            role="dialog"
            aria-label={`${title} screenshot`}
          >
            <img
              src={image}
              alt={title}
              className="max-w-full max-h-full object-contain rounded-lg border-2 border-white"
            />
          </div>,
          document.body
        )}
    </article>
  );
}

export default Project;
