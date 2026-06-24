import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const contactCards = [
  {
    title: 'Email',
    value: 'elaiya.perumal.s.141@kalvium.community',
    href: 'mailto:elaiya.perumal.s.141@kalvium.community',
    icon: <FaEnvelope />
  },
  {
    title: 'GitHub',
    value: 'elaiyaperumals141-sketch',
    href: 'https://github.com/elaiyaperumals141-sketch',
    icon: <FaGithub />
  },
  {
    title: 'LinkedIn',
    value: 'Elaiya Perumal T',
    href: 'https://www.linkedin.com/in/elaiya-perumal-t-817389385/',
    icon: <FaLinkedin />
  }
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.section id="contact" className="content-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let&apos;s build something impactful together</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-cards">
          {contactCards.map((card) => (
            <a key={card.title} href={card.href} target="_blank" rel="noreferrer" className="glass-card contact-card">
              <div className="contact-icon">{card.icon}</div>
              <div>
                <h3>{card.title}</h3>
                <p>{card.value}</p>
              </div>
            </a>
          ))}
        </div>
        <form className="glass-card contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" placeholder="Your email" required />
          </label>
          <label>
            Message
            <textarea rows="4" placeholder="Tell me about your idea" required />
          </label>
          <button className="btn btn-primary" type="submit">Send Message</button>
          {submitted && <p className="form-success">Thanks! Your message is ready to be sent.</p>}
        </form>
      </div>
    </motion.section>
  );
}

export default Contact;
