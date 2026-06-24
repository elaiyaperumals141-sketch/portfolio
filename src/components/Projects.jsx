import { motion } from 'framer-motion';

const projects = [
  {
    title: 'React Portfolio Website',
    description: 'A polished portfolio website built with React, Framer Motion, and responsive design principles.',
    stack: ['React', 'CSS', 'Framer Motion'],
    accent: 'linear-gradient(135deg, #8b5cf6, #22d3ee)',
    github: 'https://github.com/elaiyaperumals141-sketch',
    demo: 'https://example.com'
  },
  {
    title: 'Task Manager App',
    description: 'A productivity app that helps users organize daily tasks with an intuitive and modern UI.',
    stack: ['React', 'JavaScript', 'Local Storage'],
    accent: 'linear-gradient(135deg, #0ea5e9, #312e81)',
    github: 'https://github.com/elaiyaperumals141-sketch',
    demo: 'https://example.com'
  },
  {
    title: 'Python DSA Problem Solver',
    description: 'An interactive Python-based project focused on algorithmic problem solving and neat code structure.',
    stack: ['Python', 'DSA', 'Algorithms'],
    accent: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    github: 'https://github.com/elaiyaperumals141-sketch',
    demo: 'https://example.com'
  }
];

function Projects() {
  return (
    <motion.section id="projects" className="content-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work that reflects my growth</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <motion.article key={project.title} className="glass-card project-card" whileHover={{ y: -8, scale: 1.01 }} transition={{ duration: 0.2 }}>
            <div className="project-visual" style={{ background: project.accent }}>
              <span>{project.title}</span>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                <a className="btn btn-small" href={project.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn btn-small btn-secondary" href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;
