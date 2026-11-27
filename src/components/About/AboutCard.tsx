import { ImPointRight } from "react-icons/im";
import { FaGraduationCap, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

function AboutCard() {
  return (
    <div className="about-card">
      <div className="about-card-meta">
        <span><FaMapMarkerAlt /> Tehran, Iran</span>
        <a href="mailto:Alibest3@yahoo.com"><FaEnvelope /> Alibest3@yahoo.com</a>
      </div>

      <p>
        Hi Everyone, I am <span className="highlight">Ali Shokoohi Targhi</span> — an{" "}
        <span className="highlight">M.Sc. student in Computer Networks</span> at the{" "}
        <span className="highlight">University of Tehran</span> and a{" "}
        <span className="highlight">B.Sc. Computer Engineering</span> graduate from{" "}
        <span className="highlight">Iran University of Science and Technology (IUST)</span>.
      </p>
      <p>
        Through academic research and production client projects, I have built end-to-end
        systems ranging from <span className="highlight">cellular network QoE monitoring platforms</span>{" "}
        and <span className="highlight">enterprise workflow portals</span> to cross-platform{" "}
        <span className="highlight">Flutter</span> applications published on{" "}
        <span className="highlight">Google Play</span> and the{" "}
        <span className="highlight">Apple App Store</span>.
      </p>
      <p>
        I am passionate about combining <span className="highlight">machine learning</span>,{" "}
        <span className="highlight">computer networks</span>, and{" "}
        <span className="highlight">full-stack software engineering</span> to solve complex
        real-world systems challenges.
      </p>

      <div className="about-education">
        <h4><FaGraduationCap /> Education</h4>
        <div className="edu-item">
          <div className="edu-header">
            <strong>University of Tehran</strong>
            <span className="edu-date">2026 – Present</span>
          </div>
          <p className="edu-degree">M.Sc. in Computer Engineering (Computer Networks)</p>
        </div>
        <div className="edu-item">
          <div className="edu-header">
            <strong>Iran University of Science and Technology (IUST)</strong>
            <span className="edu-date">2021 – 2025</span>
          </div>
          <p className="edu-degree">B.Sc. in Computer Engineering</p>
        </div>
      </div>

      <div className="about-activities">
        <h4>Beyond engineering, I enjoy:</h4>
        <ul>
          <li><ImPointRight /> Network Systems &amp; Security Research</li>
          <li><ImPointRight /> Playing Strategy &amp; Story Games</li>
          <li><ImPointRight /> Listening to Music &amp; Travelling</li>
        </ul>
      </div>
    </div>
  );
}

export default AboutCard;
