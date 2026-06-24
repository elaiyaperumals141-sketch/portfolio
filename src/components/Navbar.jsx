import { FaMoon, FaSun } from 'react-icons/fa';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'];

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="navbar">
      <a className="brand" href="#home">
        ElaiyaPerumal T
      </a>
      <nav className="nav-links">
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}>
            {item}
          </a>
        ))}
      </nav>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? <FaSun /> : <FaMoon />}
      </button>
    </header>
  );
}

export default Navbar;
