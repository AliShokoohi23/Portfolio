import myImg from "../../Assets/avatar.svg";
import { AiFillGithub, AiFillInstagram, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn, FaNetworkWired, FaShieldAlt, FaMobileAlt, FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Parallax } from "react-scroll-parallax";
import { Link } from "react-router-dom";
import { projectsData } from "../../data/projectsData";

const domains = [
  {
    icon: <FaMobileAlt />,
    title: "Full-Stack & Mobile",
    desc: "Flutter (Android & iOS), React.js, TypeScript, Django REST, ASP.NET Core, PostgreSQL & Docker.",
    speed: -3,
  },
  {
    icon: <FaNetworkWired />,
    title: "Networks & Cellular QoE",
    desc: "GSM/LTE telemetry (RSRP/SINR), TCP/IP, Wireshark, QoE/QoS measurement & geospatial analytics.",
    speed: 3,
  },
  {
    icon: <FaShieldAlt />,
    title: "Cybersecurity & Crypto",
    desc: "AES/DES, RSA/DH, OpenSSL, SSL/TLS, SSH, IPSec, and hardened Linux (Ubuntu/Kali) deployments.",
    speed: -3,
  },
  {
    icon: <FaBrain />,
    title: "ML & Embedded IoT",
    desc: "Scikit-learn, Pandas, Time Series Forecasting, PCA, plus ESP32, Arduino, MQTT & LVGL.",
    speed: 3,
  },
];

function Home2() {
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <div className="introduce-section">
        <div className="introduce-inner">
          <Parallax speed={-4}>
            <motion.div
              className="introduce-text"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2>
                Let Me <span>Introduce</span> Myself
              </h2>
              <p>
                I'm an <span className="highlight">M.Sc. student in Computer Networks</span> at the{" "}
                <span className="highlight">University of Tehran</span> and a B.Sc. Computer Engineering
                graduate from <span className="highlight">IUST</span>.
              </p>
              <p>
                I build production software across{" "}
                <span className="highlight">Python (Django), C# (.NET Core), Dart (Flutter), Kotlin, and TypeScript (React)</span>.
                From cellular network QoE monitoring to enterprise governance portals and EV field operations,
                I love turning complex requirements into fast, reliable systems.
              </p>
              <p>
                My current focus bridges <span className="highlight">machine learning, computer networks, and scalable software engineering</span>.
              </p>

              <div className="socials-row">
                <a href="https://github.com/AliShokoohi23" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <AiFillGithub />
                </a>
                <a href="https://www.linkedin.com/in/ali-shokoohi-54a5182b7/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="mailto:Alibest3@yahoo.com" aria-label="Email">
                  <AiOutlineMail />
                </a>
                <a href="https://www.instagram.com/ali_.shokoohi" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <AiFillInstagram />
                </a>
              </div>
            </motion.div>
          </Parallax>

          <Parallax speed={8}>
            <motion.div
              className="introduce-avatar"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Tilt tiltMaxAngleX={14} tiltMaxAngleY={14} glareEnable glareMaxOpacity={0.12}>
                <img src={myImg} alt="avatar" />
              </Tilt>
            </motion.div>
          </Parallax>
        </div>

        {/* Core Domains Parallax Grid */}
        <div className="domains-container">
          <div className="domains-grid">
            {domains.map((d, idx) => (
              <Parallax key={d.title} speed={d.speed}>
                <motion.div
                  className="domain-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="domain-icon">{d.icon}</div>
                  <h3>{d.title}</h3>
                  <p>{d.desc}</p>
                </motion.div>
              </Parallax>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Production & Research Showcase */}
      <div className="featured-home-section">
        <Parallax speed={-4}>
          <div className="section-header" style={{ textAlign: "center" }}>
            <p className="section-label" style={{ justifyContent: "center" }}>
              Selected Work
            </p>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle" style={{ margin: "10px auto 0" }}>
              Production platforms, mobile apps, and network monitoring systems from my resume.
            </p>
          </div>
        </Parallax>

        <div className="featured-home-grid">
          {featuredProjects.map((proj, i) => {
            const hasVideo = proj.media.some((m) => m.type === "video");
            return (
              <Parallax key={proj.id} speed={i % 2 === 0 ? -3 : 4}>
                <motion.div
                  className="featured-home-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="featured-home-img">
                    <img src={proj.mainImage} alt={proj.title} loading="lazy" decoding="async" />
                    {hasVideo && <span className="video-badge">▶ Video Demo</span>}
                    <span className="category-badge">{proj.category}</span>
                  </div>
                  <div className="featured-home-body">
                    <h3>{proj.title}</h3>
                    {proj.subtitle && <p className="featured-home-sub">{proj.subtitle}</p>}
                    <p className="featured-home-desc">{proj.shortDescription}</p>
                    <div className="project-card-tags" style={{ marginBottom: 16 }}>
                      {proj.tags.slice(0, 5).map((t) => (
                        <span key={t} className="project-tag">{t}</span>
                      ))}
                      {proj.tags.length > 5 && (
                        <span className="project-tag">+{proj.tags.length - 5}</span>
                      )}
                    </div>
                    <Link to={`/project/${proj.id}`} className="project-link project-link-details">
                      View Case Study &amp; Media →
                    </Link>
                  </div>
                </motion.div>
              </Parallax>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link to="/project" className="btn-primary">
            View All {projectsData.length} Projects →
          </Link>
        </div>
      </div>
    </>
  );
}

export default Home2;
