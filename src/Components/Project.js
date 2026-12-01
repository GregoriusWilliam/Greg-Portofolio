import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

function Project({ title, image, images, description, techstack, demo, index = 0 }) {
  const [zoomed, setZoomed] = useState(false);
  const [current, setCurrent] = useState(0);

  // Accept either a single `image` or an array of `images`.
  const gallery = (images && images.length ? images : [image]).filter(Boolean);
  const hasMultiple = gallery.length > 1;
  const activeImage = gallery[Math.min(current, gallery.length - 1)];

  const goTo = (i) => setCurrent((i + gallery.length) % gallery.length);
  const prev = (e) => { e.stopPropagation(); goTo(current - 1); };
  const next = (e) => { e.stopPropagation(); goTo(current + 1); };

  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setZoomed(false);
      if (hasMultiple && e.key === "ArrowLeft") goTo(current - 1);
      if (hasMultiple && e.key === "ArrowRight") goTo(current + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed, current]); // eslint-disable-line react-hooks/exhaustive-deps

  const tags = techstack.split(",").map((t) => t.trim()).filter(Boolean);

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 z-10 grid place-items-center w-8 h-8 rounded-full border-2 border-ink bg-white/90 hover:bg-white shadow-pop-sm transition opacity-0 group-hover:opacity-100 focus-visible:opacity-100";

  return (
    <article
      className="group flex flex-col rounded-xl border-2 border-ink bg-white overflow-hidden shadow-pop transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop-lg anim-fade-up"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="relative h-40 bg-sky/20 border-b-2 border-ink overflow-hidden">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="block w-full h-full cursor-zoom-in"
          aria-label={`Zoom ${title} screenshot`}
        >
          <img
            src={activeImage}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </button>

        {hasMultiple && (
          <>
            <button type="button" onClick={prev} className={`${arrowClass} left-2`} aria-label="Previous screenshot">
              &#8249;
            </button>
            <button type="button" onClick={next} className={`${arrowClass} right-2`} aria-label="Next screenshot">
              &#8250;
            </button>
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => { e.stopPropagation(); goTo(i); }}
                  aria-label={`Go to screenshot ${i + 1}`}
                  className={`w-2 h-2 rounded-full border border-ink transition ${i === current ? "bg-ink" : "bg-white/80"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col flex-grow p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug">{title}</h3>
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer noopener"
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md border-2 border-ink bg-[#a5f3c4] font-pixel text-base leading-none shadow-pop-sm transition hover:-translate-y-0.5 hover:shadow-pop active:translate-y-0"
            >
              Live Demo
              <span aria-hidden="true">&#8599;</span>
            </a>
          )}
        </div>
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
            {hasMultiple && (
              <button
                type="button"
                onClick={prev}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full border-2 border-white bg-white/10 hover:bg-white/20 text-white text-2xl"
                aria-label="Previous screenshot"
              >
                &#8249;
              </button>
            )}

            <img
              src={activeImage}
              alt={title}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-full object-contain rounded-lg border-2 border-white"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={next}
                  className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full border-2 border-white bg-white/10 hover:bg-white/20 text-white text-2xl"
                  aria-label="Next screenshot"
                >
                  &#8250;
                </button>
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                  {gallery.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={(e) => { e.stopPropagation(); goTo(i); }}
                      aria-label={`Go to screenshot ${i + 1}`}
                      className={`w-2.5 h-2.5 rounded-full border border-white transition ${i === current ? "bg-white" : "bg-white/30"}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>,
          document.body
        )}
    </article>
  );
}

export default Project;
