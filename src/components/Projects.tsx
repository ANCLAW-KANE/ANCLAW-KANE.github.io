import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { TranslationsInterface } from "../data/translations";

export function ProjectsPanel({ isOpen, onClose, t, lang, onOpenProject }:{
  isOpen:boolean,
  onClose:any,
  t:TranslationsInterface,
  lang:string,
  onOpenProject:any
}) {
  return (
    <section
      className={`drawer-panel ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="panel-head">
        <span>{t.projectHead.replace('{num}',projects.length.toString())}</span>

        <button className="close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="panel-content">
        <div className="panel-kicker">01 // SELECTED WORK</div>

        <h2>{t.projectTitle}</h2>

        <div className="cards">
          {projects.map((project, index) => (
            <article className="card" key={project.id}>
              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="project-category">{project[lang].category}</span>

              <b>
                PRJ_{String(index + 1).padStart(3, "0")} /{" "}
                <span>{project[lang].title}</span>
              </b>

              <p>{project[lang].description || t.desc}</p>

              <div className="tags">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <button
                className="project-link"
                onClick={() => onOpenProject(project)}
              >
                VIEW CASE →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
