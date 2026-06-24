import { motion } from 'framer-motion';

const categories = [
  {
    title: 'Programming Languages',
    items: ['Python', 'JavaScript'],
    levels: [95, 90]
  },
  {
    title: 'Frontend Development',
    items: ['React.js', 'HTML', 'CSS'],
    levels: [92, 95, 90]
  },
  {
    title: 'Computer Science',
    items: ['Data Structures & Algorithms', 'Dynamic Programming'],
    levels: [92, 88]
  },
  {
    title: 'Version Control & Tools',
    items: ['Git', 'GitHub', 'VS Code'],
    levels: [90, 90, 88]
  },
  {
    title: 'Soft Skills',
    items: ['Problem Solving', 'Analytical Thinking', 'Team Collaboration', 'Continuous Learning'],
    levels: [95, 92, 90, 94]
  }
];

function Skills() {
  return (
    <motion.section id="skills" className="content-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>What I bring to the table</h2>
      </div>
      <div className="skills-grid">
        {categories.map((category) => (
          <motion.div key={category.title} className="glass-card skill-card" whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.2 }}>
            <h3>{category.title}</h3>
            <ul>
              {category.items.map((item, itemIndex) => (
                <li key={item}>
                  <span>{item}</span>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${category.levels[itemIndex]}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;
