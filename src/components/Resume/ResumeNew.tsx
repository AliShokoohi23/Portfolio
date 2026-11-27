import { useState, useEffect } from "react";
import Particle from "../Particle";
import pdf from "../../Assets/AliShokoohi-Resume.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const [numPages, setNumPages] = useState<number>(4);

  useEffect(() => {
    setWidth(window.innerWidth);
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pageScale = width > 1024 ? 1.35 : width > 768 ? 1.05 : 0.55;

  return (
    <div className="page-section" style={{ position: "relative" }}>
      <Particle />
      <motion.div
        className="resume-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Parallax speed={-5}>
          <div className="section-header" style={{ textAlign: "center" }}>
            <p className="section-label" style={{ justifyContent: "center" }}>
              Curriculum Vitae
            </p>
            <h1 className="section-title">My Resume</h1>
            <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
              M.Sc. Computer Networks @ University of Tehran · Full-Stack, Mobile &amp; Network Systems Engineer
            </p>
          </div>
        </Parallax>

        <a
          className="resume-download-btn"
          href={pdf}
          download="AliShokoohi-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <AiOutlineDownload /> Download Resume (PDF)
        </a>

        <div className="resume-viewer-multi">
          <Document
            file={pdf}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          >
            {Array.from(new Array(numPages), (_, index) => (
              <div key={`page_${index + 1}`} className="resume-page-wrapper">
                <span className="resume-page-badge">
                  Page {index + 1} of {numPages}
                </span>
                <Page
                  pageNumber={index + 1}
                  scale={pageScale}
                  renderTextLayer={false}
                  renderAnnotationLayer={true}
                />
              </div>
            ))}
          </Document>
        </div>

        <a
          className="resume-download-btn"
          href={pdf}
          download="AliShokoohi-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <AiOutlineDownload /> Download Resume (PDF)
        </a>
      </motion.div>
    </div>
  );
}

export default ResumeNew;
