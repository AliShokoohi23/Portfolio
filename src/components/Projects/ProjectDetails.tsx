import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BsArrowLeft, BsGithub, BsCheckCircleFill, BsXLg, BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { FaPlayCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import { projectsData } from "../../data/projectsData";
import Particle from "../Particle";

function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const project = projectsData.find((p) => p.id === id);
  const images = project ? project.media.filter((m) => m.type === "image") : [];
  const videos = project ? project.media.filter((m) => m.type === "video") : [];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((prev) => (prev !== null ? (prev + 1) % images.length : null));
      if (e.key === "ArrowLeft") setLightboxIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, images.length]);

  if (!project) {
    return (
      <div className="page-section" style={{ position: "relative", textAlign: "center" }}>
        <Particle />
        <div style={{ paddingTop: "150px" }}>
          <h1 className="section-title">Project Not Found</h1>
          <button
            onClick={() => navigate("/project")}
            className="project-link project-link-details"
            style={{ marginTop: "20px" }}
          >
            <BsArrowLeft /> Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-section" style={{ position: "relative" }}>
      <Particle />
      <motion.div
        className="project-details-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button
          onClick={() => navigate("/project")}
          className="project-link project-link-details"
          style={{ marginBottom: "28px", padding: "8px 16px", display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <BsArrowLeft /> Back to Projects
        </button>

        <Parallax speed={-4}>
          <div className="project-details-header">
            <span className="category-badge" style={{ position: "static", display: "inline-block", marginBottom: 12 }}>
              {project.category}
            </span>
            <h1 className="section-title" style={{ textAlign: "left", marginBottom: "6px" }}>
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="project-details-subtitle">{project.subtitle}</p>
            )}
          </div>
        </Parallax>

        <div className="project-card-tags" style={{ marginBottom: "30px", justifyContent: "flex-start" }}>
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        {/* Action Links */}
        {(project.ghLink || project.demoLink) && (
          <div className="project-card-links" style={{ marginBottom: "36px", justifyContent: "flex-start" }}>
            {project.demoLink && (
              <a href={project.demoLink} target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: "10px 22px", fontSize: "0.95rem" }}>
                <CgWebsite /> Live Demonstration
              </a>
            )}
            {project.ghLink && (
              <a href={project.ghLink} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: "10px 22px", fontSize: "0.95rem" }}>
                <BsGithub /> View Source Code
              </a>
            )}
          </div>
        )}

        {/* Video Demos Section */}
        {videos.length > 0 && (
          <div className="details-section-block">
            <h2 className="details-section-title">
              <FaPlayCircle style={{ color: "var(--accent-light)" }} /> Video Walkthroughs
            </h2>
            <div className="video-showcase-grid">
              {videos.map((vid, idx) => (
                <div key={idx} className="video-card">
                  <video controls playsInline preload="none" src={vid.url} />
                  {vid.caption && <p className="media-caption">{vid.caption}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Screenshots / Visuals Gallery */}
        <div className="details-section-block">
          <h2 className="details-section-title">Screenshots &amp; Visuals</h2>
          {images.length > 0 ? (
            <div className="media-gallery-grid">
              {images.map((item, index) => (
                <motion.div
                  key={index}
                  className="media-item-card"
                  whileHover={{ y: -4 }}
                  onClick={() => setLightboxIndex(index)}
                >
                  <img src={item.url} alt={item.caption || project.title} loading="lazy" decoding="async" />
                  {item.caption && <p className="media-caption">{item.caption}</p>}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="media-item-card" style={{ maxWidth: "700px" }}>
              <img src={project.mainImage} alt={project.title} />
            </div>
          )}
        </div>

        {/* Highlights & Extended Description */}
        <div className="project-details-content">
          {project.highlights && project.highlights.length > 0 && (
            <div className="details-highlights">
              <h3>Key Engineering Highlights</h3>
              <ul>
                {project.highlights.map((h, i) => (
                  <li key={i}>
                    <BsCheckCircleFill className="highlight-check" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h2 style={{ color: "var(--text-primary)", marginBottom: "16px", fontSize: "1.6rem" }}>
            Architecture &amp; Overview
          </h2>
          {project.extendedDescription.map((paragraph, index) => (
            <p key={index} className="details-paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && images[lightboxIndex] && (
        <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
          <button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close">
            <BsXLg />
          </button>
          {images.length > 1 && (
            <button
              className="lightbox-nav lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
              }}
              aria-label="Previous"
            >
              <BsChevronLeft />
            </button>
          )}
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={images[lightboxIndex].url} alt={images[lightboxIndex].caption || project.title} />
            {images[lightboxIndex].caption && <p>{images[lightboxIndex].caption}</p>}
          </div>
          {images.length > 1 && (
            <button
              className="lightbox-nav lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % images.length);
              }}
              aria-label="Next"
            >
              <BsChevronRight />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ProjectDetails;
