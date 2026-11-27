import { useState } from "react";
import Particle from "../Particle";
import ProjectCard from "./ProjectCards";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import { projectsData, ProjectCategory } from "../../data/projectsData";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Production & Web",
  "Mobile Apps",
  "Networks & Security",
  "AI & Embedded",
];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="page-section" style={{ position: "relative" }}>
      <Particle />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Parallax speed={-5}>
          <div className="section-header">
            <p className="section-label">Portfolio</p>
            <h1 className="section-title">Featured Projects</h1>
            <p className="section-subtitle">
              Production platforms, cross-platform mobile apps, cellular network monitoring,
              cryptography suites, and embedded systems.
            </p>
          </div>
        </Parallax>

        <div className="filter-bar">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
              >
                {cat} <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              index={index}
              imgPath={project.mainImage}
              title={project.title}
              subtitle={project.subtitle}
              category={project.category}
              description={project.shortDescription}
              tags={project.tags}
              ghLink={project.ghLink}
              demoLink={project.demoLink}
              hasVideo={project.media.some((m) => m.type === "video")}
              mediaCount={project.media.length}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Projects;
