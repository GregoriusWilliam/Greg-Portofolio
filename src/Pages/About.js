import React from "react";
import Work from "../Components/Work";
import { personalDetails, eduDetails } from "../Details";

function About() {
  return (
    <div className="p-5 md:p-7">
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-6 anim-fade-up">
        {personalDetails.img && (
          <img
            src={personalDetails.img}
            alt={personalDetails.name}
            className="w-36 h-36 md:w-44 md:h-44 shrink-0 rounded-2xl border-2 border-ink shadow-pop object-cover"
          />
        )}
        <div className="text-center sm:text-left">
          <h2 className="text-xl md:text-2xl font-bold leading-tight">{personalDetails.name}</h2>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-ink/80">{personalDetails.about}</p>
        </div>
      </section>

      <section className="mt-8 anim-fade-up" style={{ animationDelay: "150ms" }}>
        <h3 className="mb-5 inline-block px-3 py-1 rounded-md border-2 border-ink bg-sun font-title text-xs tracking-widest shadow-pop-sm">
          EDUCATION
        </h3>
        {eduDetails.map(({ Position, University, Location, Duration }) => (
          <Work
            key={`${University}-${Position}`}
            position={Position}
            company={University}
            location={Location}
            duration={Duration}
            type="Academic"
          />
        ))}
      </section>
    </div>
  );
}

export default About;
