import { useState } from 'react';

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['robotics', 'Robotics'], ['contact', 'Contact'],
];

export default function NavBar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Almusty, home"><span className="brand-mark">A<span>.</span></span><span>ALMUSTY</span></a>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {links.map(([id, label]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle color theme">{theme === 'dark' ? '☼' : '☾'}</button>
          <a className="nav-cta" href="#contact">Let’s talk <span>↗</span></a>
          <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}><span/><span/></button>
        </div>
      </nav>
    </header>
  );
}
