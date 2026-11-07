import React from "react";
import Work from "../Components/Work";
import { workDetails } from "../Details";

function Experience() {
  return (
    <div className="p-5 md:p-7">
      <h3 className="mb-6 inline-block px-3 py-1 rounded-md border-2 border-ink bg-[#a5f3c4] font-title text-xs tracking-widest shadow-pop-sm anim-fade-up">
        MY JOURNEY
      </h3>
      <div className="anim-fade-up" style={{ animationDelay: "120ms" }}>
        {workDetails.map(({ Position, Company, Location, Type, Duration, Description }) => (
          <Work
            key={`${Company}-${Position}`}
            position={Position}
            company={Company}
            location={Location}
            type={Type}
            duration={Duration}
            description={Description}
            accent="#a5f3c4"
          />
        ))}
      </div>
    </div>
  );
}

export default Experience;
