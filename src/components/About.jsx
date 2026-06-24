import { motion } from 'framer-motion';

function About() {
  return (
    <motion.section id="about" className="content-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
      <div className="section-heading">
        <p className="eyebrow">About Me</p>
        <h2>Building meaningful solutions with code</h2>
      </div>
      <div className="about-grid">
        <div className="glass-card about-card">
          <h3>Professional Summary</h3>
          <p>
            I&apos;m ElaiyaPerumal T, a passionate Computer Science student with hands-on experience in Python, React.js, Data Structures &amp; Algorithms, Git, and Web Development. I enjoy building practical applications, solving coding challenges, and continuously improving my problem-solving skills.
          </p>
        </div>
        <div className="glass-card about-card">
          <h3>Education &amp; Focus</h3>
          <div className="info-row">
            <strong>Computer Science Student</strong>
            <span>React &amp; Python</span>
          </div>
          <p>My focus is on modern software engineering, web development, and creating solutions that are both user-friendly and impactful.</p>
        </div>
        <div className="glass-card about-card">
          <h3>Career Goals</h3>
          <p>
            I aspire to contribute to innovative teams, gain real-world experience through internships and placements, and continue growing as a developer who blends creativity, logic, and impact.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

export default About;
