import {
  SiPostman,
  SiUbuntu,
  SiKalilinux,
  SiWireshark,
  SiDigitalocean,
  SiGithubactions,
  SiVite,
} from "react-icons/si";
import { FaWindows, FaLinux } from "react-icons/fa";
import { DiVisualstudio } from "react-icons/di";
import { BiLogoVisualStudio } from "react-icons/bi";
import { motion } from "framer-motion";

const toolItems = [
  { icon: <SiUbuntu />, name: "Ubuntu" },
  { icon: <SiKalilinux />, name: "Kali Linux" },
  { icon: <FaLinux />, name: "Linux / Bash" },
  { icon: <FaWindows />, name: "Windows" },
  { icon: <SiWireshark />, name: "Wireshark" },
  { icon: <SiDigitalocean />, name: "DigitalOcean" },
  { icon: <SiGithubactions />, name: "CI/CD Pipelines" },
  { icon: <SiVite />, name: "Vite" },
  { icon: <BiLogoVisualStudio />, name: "VS Code" },
  { icon: <DiVisualstudio />, name: "Visual Studio" },
  { icon: <SiPostman />, name: "Postman" },
];

function Toolstack() {
  return (
    <div className="tech-grid">
      {toolItems.map((item, index) => (
        <motion.div
          key={item.name}
          className="tech-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.08, y: -5, color: "var(--accent-light)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          viewport={{ once: true }}
        >
          {item.icon}
          <span>{item.name}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default Toolstack;
