import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiPython,
  DiGit,
} from "react-icons/di";
import {
  SiDotnet,
  SiSqlite,
  SiTypescript,
  SiArduino,
  SiHtml5,
  SiCss,
  SiDocker,
  SiFlutter,
  SiDjango,
  SiKotlin,
  SiDart,
  SiTailwindcss,
  SiMysql,
  SiFirebase,
  SiEspressif,
} from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { TbBrandCSharp } from "react-icons/tb";
import { motion } from "framer-motion";

const techItems = [
  { icon: <DiPython />, name: "Python" },
  { icon: <SiDjango />, name: "Django / DRF" },
  { icon: <TbBrandCSharp />, name: "C#" },
  { icon: <SiDotnet />, name: "ASP.NET Core" },
  { icon: <SiFlutter />, name: "Flutter" },
  { icon: <SiDart />, name: "Dart" },
  { icon: <SiKotlin />, name: "Kotlin (Android)" },
  { icon: <DiReact />, name: "React.js" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <DiJavascript1 />, name: "JavaScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <BiLogoPostgresql />, name: "PostgreSQL" },
  { icon: <SiMysql />, name: "MySQL" },
  { icon: <SiSqlite />, name: "SQLite" },
  { icon: <SiDocker />, name: "Docker" },
  { icon: <SiFirebase />, name: "Firebase (FCM)" },
  { icon: <CgCPlusPlus />, name: "C / C++" },
  { icon: <SiEspressif />, name: "ESP32" },
  { icon: <SiArduino />, name: "Arduino" },
  { icon: <DiGit />, name: "Git" },
  { icon: <SiHtml5 />, name: "HTML5" },
  { icon: <SiCss />, name: "CSS3" },
];

function Techstack() {
  return (
    <div className="tech-grid">
      {techItems.map((item, index) => (
        <motion.div
          key={item.name}
          className="tech-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.08, y: -5, color: "var(--accent-light)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.35, delay: index * 0.03 }}
          viewport={{ once: true }}
        >
          {item.icon}
          <span>{item.name}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default Techstack;
