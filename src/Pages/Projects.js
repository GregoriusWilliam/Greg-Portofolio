import React from "react";
import Project from "../Components/Project";
import { projectDetails } from "../Details";

function Projects() {
  return (
    <div className="p-5 md:p-7">
      <h3 className="mb-6 inline-block px-3 py-1 rounded-md border-2 border-ink bg-[#ffb3a7] font-title text-xs tracking-widest shadow-pop-sm anim-fade-up">
        {projectDetails.length} PROJECTS
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {projectDetails.map((project, i) => (
          <Project
            key={project.title}
            index={i}
            title={project.title}
            image={project.image}
            images={project.images}
            description={project.description}
            techstack={project.techstack}
            demo={project.demo}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
