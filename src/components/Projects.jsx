import React from "react";
import parser from "html-react-parser";
import data from "../data/HomePagdData.json";

export default function Projects() {
  const project = data.projects.allProjects[0];

  return (
    <section id="projects" className="project-visionpro-section">
      <div className="project-visionpro-container">

        {/* Imagen grande izquierda */}
        <div className="project-visionpro-image-wrapper">
          <img
            src={project.thumbUrl}
            alt={project.title}
            className="project-visionpro-image"
          />
        </div>

        {/* Contenido derecha */}
        <div className="project-visionpro-content">

          <h6 className="pv-mini-title">{data.projects.sectionHeading.miniTitle}</h6>

          <h1 className="pv-title">
            {parser(data.projects.sectionHeading.title)}
          </h1>

          <p
            className="pv-description"
            dangerouslySetInnerHTML={{ __html: project.details.description }}
          ></p>

          {/* Tecnologías */}
          <div className="pv-tech-box">
            {project.details.langages.split(",").map((tech, i) => (
              <span key={i} className="pv-tech-pill">{tech.trim()}</span>
            ))}
          </div>

          <a
            href={project.details.url}
            target="_blank"
            className="pv-button"
          >
            Ver Proyecto →
          </a>
        </div>
      </div>
    </section>
  );
}