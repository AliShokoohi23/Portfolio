import { useState, useEffect } from "react";
import Preloader from "./components/Pre";
import NavBar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import ProjectDetails from "./components/Projects/ProjectDetails";
import Footer from "./components/Footer";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate
} from "react-router-dom";
import { ParallaxProvider } from "react-scroll-parallax";
import { motion, useScroll, useSpring } from "framer-motion";
import ScrollToTop from "./components/ScrollToTop";
import "./index.css";
import "./App.css";
import ResumeNew from "./components/Resume/ResumeNew";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-progress-bar" style={{ scaleX }} />;
}

function App() {
  const [load, updateLoad] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateLoad(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ParallaxProvider>
      <Router>
        <Preloader load={load} />
        <ScrollProgress />
        <div className="App" id={load ? "no-scroll" : "scroll"}>
          <NavBar />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<ResumeNew />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ParallaxProvider>
  );
}

export default App;
