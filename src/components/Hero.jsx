import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImage from '../assets/image.jpg.jpeg';
import resumeImage from '../assets/perumal-reume.png';

const roles = ['React Developer', 'Python Programmer', 'Computer Science Student'];

function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = roles[roleIndex];
    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
        if (displayText.length + 1 === currentWord.length) {
          window.setTimeout(() => setIsDeleting(true), 900);
        }
      } else {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 60 : 100);

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <motion.section id="home" className="hero hero-section" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
      <div className="hero-content">
        <div className="hero-text">
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1>ElaiyaPerumal T</h1>
          <h2>
            <span className="typed-text">{displayText}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="intro">
            I&apos;m a passionate Computer Science student with hands-on experience in Python, React.js, Data Structures &amp; Algorithms, Git, and Web Development. I enjoy building practical applications, solving coding challenges, and continuously improving my problem-solving skills.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#resume">
              View Resume <FaArrowRight />
            </a>
            <a className="btn btn-secondary" href={resumeImage} download="perumal-resume.png">
              Download Resume <FaDownload />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/elaiyaperumals141-sketch" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/elaiya-perumal-t-817389385/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>
        <motion.div className="hero-visual" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} whileHover={{ scale: 1.02, y: -8 }}>
          <div className="hero-image-container">
            <img src={profileImage} alt="ElaiyaPerumal T" className="hero-image" />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Hero;
