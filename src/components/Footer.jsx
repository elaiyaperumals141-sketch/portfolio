import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-socials">
        <a href="https://github.com/elaiyaperumals141-sketch" target="_blank" rel="noreferrer"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/elaiya-perumal-t-817389385/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="mailto:elaiya.perumal.s.141@kalvium.community"><FaEnvelope /></a>
      </div>
      <p>© 2026 ElaiyaPerumal T. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
