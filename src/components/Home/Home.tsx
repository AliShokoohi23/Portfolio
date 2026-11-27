import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import homeLogo from "../../Assets/home-main.svg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AiFillGithub, AiFillInstagram, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { Parallax } from "react-scroll-parallax";

function Home() {
  return (
    <section className="home-wrapper">
      <div className="hero">
        <Particle />

        {/* Parallax Ambient Orbs */}
        <Parallax speed={-22} className="parallax-orb-layer orb-1-layer">
          <div className="parallax-orb orb-1" />
        </Parallax>
        <Parallax speed={18} className="parallax-orb-layer orb-2-layer">
          <div className="parallax-orb orb-2" />
        </Parallax>

        <div className="hero-content">
          <Parallax speed={-5}>
            <motion.div
              className="hero-text"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="hero-badge">
                <span className="hero-badge-dot"></span>
                M.Sc. Computer Networks @ University of Tehran
              </div>

              <h1>
                Hi, I'm{" "}
                <span className="gradient-text">Ali Shokoohi</span>
                <span className="wave" role="img" aria-label="wave"> 👋🏻</span>
              </h1>

              <div className="typewriter-wrapper" style={{ marginBottom: 22 }}>
                <Type />
              </div>

              <p className="hero-description">
                Full-Stack &amp; Mobile Engineer and Computer Networks researcher building
                end-to-end systems — from cellular QoE monitoring platforms and enterprise
                workflow portals to cross-platform Flutter apps on Google Play &amp; the App Store.
              </p>

              <div className="hero-stats">
                <div className="hero-stat-item">
                  <strong>9+</strong>
                  <span>Core Systems</span>
                </div>
                <div className="hero-stat-divider" />
                <div className="hero-stat-item">
                  <strong>Play &amp; iOS</strong>
                  <span>Published Apps</span>
                </div>
                <div className="hero-stat-divider" />
                <div className="hero-stat-item">
                  <strong>M.Sc.</strong>
                  <span>UT Networks</span>
                </div>
              </div>

              <div className="hero-cta">
                <Link to="/project" className="btn-primary">
                  Explore Projects →
                </Link>
                <Link to="/resume" className="btn-secondary">
                  View &amp; Download CV
                </Link>
              </div>

              <div className="hero-socials">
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

          <Parallax speed={10} scale={[0.96, 1.04]}>
            <motion.div
              className="hero-image"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img src={homeLogo} alt="Developer illustration" />
            </motion.div>
          </Parallax>
        </div>
      </div>

      <Home2 />
    </section>
  );
}

export default Home;
