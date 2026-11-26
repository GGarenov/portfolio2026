import React from "react";
import "./Projects.css";
import { projectData } from "../../data/projectData";
import ProjectCard from "../../components/ProjectCard/ProjectCard";

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <header className="projects-header">
          <p className="text-label">Projects</p>
          <h2 className="projects-title">Selected projects</h2>
          <p className="projects-subtitle">
            Side projects where I practise what my day job doesn&apos;t cover
            yet: testing, strict TypeScript, performance and monitoring.
          </p>
        </header>

        <div className="projects-list">
          {projectData.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              highlights={project.highlights}
              tech={project.tech}
              image={project.image}
              liveDemo={project.liveDemo}
              github={project.github}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
