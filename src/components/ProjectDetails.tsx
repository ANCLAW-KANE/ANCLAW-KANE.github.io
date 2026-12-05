import React, { useState } from "react";

import { useEffect } from "react";
import ImageLightbox from "./ImgViewer";

export default function ProjectModal({ project, lang, onClose }) {
  const [activeImage, setActiveImage] = useState(null);

  const imageUrls = (project?.images || []).map(
    (image) => `${import.meta.env.BASE_URL}${image.replace(/^\/+/, "")}`
  );

  const translation = project?.[lang] || project?.en || project?.ru;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project || !translation) return null;

  const {
    title,
    category,
    description,
    roles = [],
    features = [],
    status,
  } = translation;

  return (
    <div
      className="project-modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="project-modal-content">
        <header className="project-modal-nav">
          <span>PROJECT FILE / {project.id}</span>

          <button
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project"
          >
            ×
          </button>
        </header>

        <main className="project-modal-body">
          <div className="project-meta">
            <span className="project-category">{category}</span>
            <span className="project-id">ID: {project.id}</span>
          </div>

          <h1>{title}</h1>

          <p className="project-description">{description}</p>

          {status && (
            <div className="project-status">
              <span className="status-indicator" />
              {status}
            </div>
          )}

          {/* Overview */}

          <section className="project-section">
            <div className="project-section-heading">
              <h2>OVERVIEW</h2>
            </div>

            <div className="project-section-content">
              <p>{description}</p>

              {roles.length > 0 && (
                <div className="project-info-row">
                  <span className="info-label">ROLES</span>

                  <div className="project-roles">
                    {roles.map((role, index) => (
                      <span key={index}>{role}</span>
                    ))}
                  </div>
                </div>
              )}

              {status && (
                <div className="project-info-row">
                  <span className="info-label">STATUS</span>
                  <span>{status}</span>
                </div>
              )}
            </div>
          </section>

          {/* Tech Stack */}

          {project.stack?.length > 0 && (
            <section className="project-section">
              <div className="project-section-heading">
                <h2>TECH STACK</h2>
              </div>

              <div className="project-section-content">
                <div className="project-tags">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Features */}

          {features.length > 0 && (
            <section className="project-section">
              <div className="project-section-heading">
                <h2>FEATURES</h2>
              </div>

              <div className="project-section-content">
                <ul className="project-features">
                  {features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Gallery */}

          {/* Gallery */}
          {imageUrls.length > 0 && (
            <section className="project-section">
              <div className="project-section-heading">
                <h2>GALLERY</h2>
                <span>{imageUrls.length} FILES</span>
              </div>

              <div className="project-gallery">
                {imageUrls.map((image, index) => (
                  <button
                    type="button"
                    key={image}
                    className="project-gallery-item"
                    onClick={() => setActiveImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${title} screenshot ${index + 1}`}
                      loading="lazy"
                    />

                    <span>
                      IMAGE / {String(index + 1).padStart(2, "0")}
                      <span className="gallery-zoom-icon">↗</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* External Links */}

          {project.urls?.length > 0 && (
            <section className="project-section">
              <div className="project-section-heading">
                <h2>EXTERNAL LINKS</h2>
              </div>

              <div className="project-links">
                {project.urls.map((url, index) => (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={url}
                  >
                    <span>LINK / {String(index + 1).padStart(2, "0")}</span>

                    <span>
                      {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>

                    <span>↗</span>
                  </a>
                ))}
              </div>
            </section>
          )}

          <footer className="project-details-footer">
            <span>END OF PROJECT FILE</span>

            <button onClick={onClose}>CLOSE PROJECT ×</button>
          </footer>
        </main>
      </div>
      {activeImage !== null && (
        <ImageLightbox
          images={imageUrls}
          initialIndex={activeImage}
          title={title}
          onClose={() => setActiveImage(null)}
        />
      )}
    </div>
  );
}
