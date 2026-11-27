import { AiFillGithub, AiFillInstagram, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-text">
          © {year} Ali Shokoohi Targhi · M.Sc. Computer Networks @ University of Tehran.
        </p>
        <div className="footer-socials">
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
      </div>
    </footer>
  );
}

export default Footer;
