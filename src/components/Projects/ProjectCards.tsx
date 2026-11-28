import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { FaPlayCircle, FaImages } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Tilt from "react-parallax-tilt";

interface ProjectCardProps {
  id: string;
  index?: number;
  imgPath: string;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  tags: string[];
  ghLink?: string;
  demoLink?: string;
  hasVideo?: boolean;
  mediaCount?: number;
}

function ProjectCards(props: ProjectCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min((props.index || 0) * 0.05, 0.3) }}
      viewport={{ once: true }}
    >
      <Tilt
        tiltMaxAngleX={4}
        tiltMaxAngleY={4}
        glareEnable
        glareMaxOpacity={0.06}
        className="project-card"
      >
        <div
          className="project-card-img-wrapper"
          onClick={() => navigate(`/project/${props.id}`)}
          style={{ cursor: "pointer" }}
        >
          <img className="project-card-img" src={props.imgPath} alt={props.title} loading="lazy" decoding="async" />
          <div className="project-card-badges">
            {props.category && <span className="category-badge">{props.category}</span>}
            {props.hasVideo && (
              <span className="video-badge">
                <FaPlayCircle /> Video
              </span>
            )}
            {props.mediaCount && props.mediaCount > 1 && (
              <span className="media-count-badge">
                <FaImages /> {props.mediaCount}
              </span>
            )}
          </div>
        </div>

        <div className="project-card-body">
          <h3 className="project-card-title">{props.title}</h3>
          {props.subtitle && <p className="project-card-subtitle">{props.subtitle}</p>}
          <p className="project-card-desc">{props.description}</p>

          <div className="project-card-tags">
            {props.tags.slice(0, 6).map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
            {props.tags.length > 6 && (
              <span className="project-tag">+{props.tags.length - 6}</span>
            )}
          </div>

          <div className="project-card-links">
            <button
              onClick={() => navigate(`/project/${props.id}`)}
              className="project-link project-link-details"
            >
              <HiOutlineInformationCircle /> Details
            </button>

            {props.ghLink && (
              <a
                href={props.ghLink}
                target="_blank"
                rel="noreferrer"
                className="project-link project-link-github"
              >
                <BsGithub /> GitHub
              </a>
            )}
            {props.demoLink && (
              <a
                href={props.demoLink}
                target="_blank"
                rel="noreferrer"
                className="project-link project-link-demo"
              >
                <CgWebsite /> Live Demo
              </a>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

export default ProjectCards;
