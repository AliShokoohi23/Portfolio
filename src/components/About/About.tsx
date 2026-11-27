import Particle from "../Particle";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import Github from "./Github";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import { FaBriefcase, FaAward, FaExternalLinkAlt } from "react-icons/fa";

const experiences = [
  {
    role: "Freelance Full-Stack & Mobile Software Developer",
    company: "Independent / Client Production",
    period: "Nov 2025 – May 2026",
    bullets: [
      "Architected, developed, and delivered 3 end-to-end mobile and web applications (including SRLK FieldsOps and Dadfar) using Flutter, React.js, Django, and PostgreSQL/SQLite.",
      "Managed full production deployment pipelines on DigitalOcean and cross-platform mobile releases to Google Play and the Apple App Store.",
    ],
  },
  {
    role: "Teaching Assistant — Data Communication",
    company: "Iran University of Science and Technology (IUST)",
    period: "Sep 2024 – Feb 2025",
    bullets: [
      "Assisted in the Data Communication course under Dr. Marzieh Sheikhi, supporting students with networking coursework, protocols, and assignments.",
    ],
  },
  {
    role: "Software Developer",
    company: "Megamouj-e Iranian",
    period: "Sep 2024 – Nov 2024",
    bullets: [
      "Designed and developed commercial software applications using C# and .NET.",
      "Enhanced code efficiency, maintainability, and functionality to meet project requirements.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Megamouj-e Iranian",
    period: "Jul 2024 – Sep 2024",
    bullets: [
      "Developed desktop application modules using C# and Windows Forms (.NET) within a professional engineering workflow.",
    ],
  },
];

const certifications = [
  { title: "C# for .NET Developers", issuer: "Coursera", url: "https://coursera.org/share/b3290e9422996573793c98fecf5e67c1" },
  { title: "SQL", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/a7d088d3f8" },
  { title: "Advanced SQL", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/943708c842/" },
  { title: "Advanced SQL for Data Engineering", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/e1576a6297/" },
  { title: "Git and GitHub", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/6ccec928bc" },
  { title: "Intro to LLMs", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/eb10129168" },
  { title: "The Machine Learning Algorithms A-Z", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/2e9991fc1f" },
  { title: "Machine Learning in Python", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/88983cea11" },
  { title: "Machine Learning with Decision Trees & Random Forests", issuer: "365 Data Science", url: "https://learn.365datascience.com/c/fcdaf53bf8/" },
];

function About() {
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
            <p className="section-label">About Me</p>
            <h1 className="section-title">Know Who I Am</h1>
            <p className="section-subtitle">
              M.Sc. Computer Networks researcher &amp; full-stack/mobile engineer building production systems.
            </p>
          </div>
        </Parallax>

        <div className="about-intro-grid">
          <Aboutcard />
          <Parallax speed={6}>
            <div className="about-img-wrapper">
              <img src={laptopImg} alt="about" />
            </div>
          </Parallax>
        </div>

        {/* Experience Timeline */}
        <div className="section-header" style={{ marginTop: "60px" }}>
          <p className="section-label">Career</p>
          <h2 className="section-title">Work &amp; Teaching Experience</h2>
        </div>
        <div className="experience-timeline">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="timeline-item"
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="timeline-dot">
                <FaBriefcase />
              </div>
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <p className="timeline-company">{exp.company}</p>
                  </div>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <ul className="timeline-bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="section-header" style={{ marginTop: "60px" }}>
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications</h2>
        </div>
        <div className="cert-grid">
          {certifications.map((cert, idx) => (
            <motion.a
              key={idx}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="cert-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              viewport={{ once: true }}
            >
              <div className="cert-icon"><FaAward /></div>
              <div className="cert-info">
                <h4>{cert.title}</h4>
                <span>{cert.issuer}</span>
              </div>
              <FaExternalLinkAlt className="cert-ext" />
            </motion.a>
          ))}
        </div>

        <div className="section-header" style={{ marginTop: "70px" }}>
          <p className="section-label">Technologies</p>
          <h2 className="section-title">Professional Skillset</h2>
        </div>
        <Techstack />

        <div className="section-header" style={{ marginTop: "60px" }}>
          <p className="section-label">Infrastructure &amp; Tools</p>
          <h2 className="section-title">Tools I Use</h2>
        </div>
        <Toolstack />

        <Github />
      </motion.div>
    </div>
  );
}

export default About;
