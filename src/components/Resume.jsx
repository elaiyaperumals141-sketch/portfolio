import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaExternalLinkAlt, FaSearchPlus } from 'react-icons/fa';
import resumeImage from '../assets/perumal-reume.png';

function Resume() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <motion.section id="resume" className="content-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
      <div className="section-heading">
        <p className="eyebrow">Resume</p>
        <h2>My experience in one place</h2>
      </div>
      <div className="resume-actions">
        <a className="btn btn-primary" href={resumeImage} target="_blank" rel="noreferrer">
          Open Resume <FaExternalLinkAlt />
        </a>
        <a className="btn btn-secondary" href={resumeImage} download="perumal-resume.png">
          Download Resume <FaDownload />
        </a>
        <button className="btn btn-ghost" type="button" onClick={() => setIsZoomed((prev) => !prev)}>
          {isZoomed ? 'Zoom Out' : 'Zoom In'} <FaSearchPlus />
        </button>
      </div>
      <div className="resume-viewer glass-card">
        <img
          src={resumeImage}
          alt="ElaiyaPerumal T resume"
          className={`resume-image ${isZoomed ? 'zoomed' : ''}`}
        />
      </div>
    </motion.section>
  );
}

export default Resume;
