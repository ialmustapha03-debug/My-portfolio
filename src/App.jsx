import { useEffect, useState } from 'react';
import NavBar from './NavBar';
import './App.css';
import profileImage from './Image/Image.jpeg';

const skills = [
  { title: 'Frontend development', icon: '⌘', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive design', 'Component-based development'] },
  { title: 'Tools & technologies', icon: '⌁', items: ['Git', 'GitHub', 'VS Code', 'Firebase fundamentals'] },
  { title: 'Robotics & electronics', icon: '⌬', items: ['Arduino', 'ESP32', 'Sensors', 'Basic electronics'] },
];
const projects = [
  { number: '01', title: 'ArewaMind AI', type: 'AI · LANGUAGE', description: 'An AI assistant concept designed to support more natural communication in Hausa and English.', tags: ['Artificial intelligence', 'Hausa & English'], visual: 'arewa', symbol: 'あ', badge: 'HAUSA · ENGLISH' },
  { number: '02', title: 'Zakson Gadgets', type: 'COMMERCE · WEB', description: 'An online gadget shopping experience bringing useful technology products into one place.', tags: ['Online shopping', 'Responsive web'], visual: 'zakson', symbol: '◈', badge: 'TECH, SELECTED' },
  { number: '03', title: 'Smart Community Finder', type: 'COMMUNITY · CONCEPT', description: 'A platform concept to help people discover local artisans and trusted services in their community.', tags: ['Service discovery', 'Community'], visual: 'community', symbol: '⌖', badge: 'MADE FOR COMMUNITY' },
  { number: '04', title: 'Rain Detector', type: 'ARDUINO · HARDWARE', description: 'An electronics project exploring rain sensing and automatic clothes protection using Arduino.', tags: ['Arduino', 'Rain sensing'], visual: 'rain', symbol: '⌁', badge: 'FIELD NOTES · 001' },
];

function Reveal({ children, className = '', id, ...props }) {
  return <section id={id} className={`reveal ${className}`} {...props}>{children}</section>;
}

function SocialLinks() {
  return <div className="social-links"><a href="https://github.com/almustey" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="mailto:hello@almustapha.dev">Email <span>↗</span></a></div>;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('almusty-theme') || 'dark');
  const [activeSection, setActiveSection] = useState('home');
  const [role, setRole] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [showTop, setShowTop] = useState(false);
  const [year] = useState(() => new Date().getFullYear());

  useEffect(() => {
    localStorage.setItem('almusty-theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const timer = window.setInterval(() => setRole((current) => (current + 1) % 4), 2600);
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveSection(entry.target.id);
    }), { rootMargin: '-30% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
    return () => { window.clearInterval(timer); window.removeEventListener('scroll', onScroll); observer.disconnect(); sectionObserver.disconnect(); };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const subject = String(data.get('subject')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !subject || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Add your name, a valid email, a subject, and a message of at least 10 characters.');
      setSubmitted(false);
      return;
    }
    setFormError('');
    setSubmitted(true);
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
  };

  const roles = ['Frontend Developer', 'Software Developer', 'Robotics Enthusiast', 'Future Robotics Engineer'];
  return (
    <div className="portfolio" data-theme={theme}>
      <NavBar activeSection={activeSection} theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <section id="home" className="hero shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/></div>
            <p className="hero-greeting">Hello, I’m <span>Almustapha Ibrahim</span></p>
            <h1>Building digital<br/>experiences &amp; exploring<br/><span className="serif-accent">intelligent machines.</span></h1>
            <p className="hero-description">I’m a passionate software developer interested in frontend engineering, artificial intelligence, and robotics. I enjoy turning ideas into practical technology solutions.</p>
            <div className="role-line"><span className="role-label">CURRENTLY</span><span className="role-text" key={role}>{roles[role]}</span><span className="cursor"/></div>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span>↗</span></a><a className="button button-quiet" href="#contact">Let’s connect <span>↗</span></a></div>
            <SocialLinks />
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-dot dot-one"/><div className="orbit-dot dot-two"/>
            <div className="portrait-frame"><img src={profileImage} alt="Portrait of Almustapha Ibrahim"/><div className="portrait-overlay"/></div>
            <div className="visual-label visual-label-top"><span className="label-cross">✳</span> CODE WITH PURPOSE</div>
            <div className="visual-card"><span className="card-icon">⌘</span><div><strong>Curious by design.</strong><small>Building, learning, iterating.</small></div><span className="card-arrow">↗</span></div>
            <div className="visual-index">09° 04′ N<br/>07° 29′ E</div>
            <span className="hero-vertical">SOFTWARE&nbsp; × &nbsp;HARDWARE</span>
          </div>
          <a href="#about" className="scroll-cue"><span className="scroll-line"/> SCROLL TO EXPLORE <span>↓</span></a>
          <div className="hero-index">01 / 06</div>
        </section>

        <Reveal id="about" className="about-section">
          <div className="shell section-inner"><div className="section-heading"><div><span className="section-kicker">01 — A LITTLE ABOUT ME</span><h2>Curiosity is my<br/><span className="serif-accent">starting point.</span></h2></div><p className="heading-aside">A developer’s mindset.<br/>An engineer’s curiosity.</p></div>
            <div className="about-grid"><div className="about-lead"><span className="quote-mark">“</span><p>I’m drawn to the moment an idea becomes something <em>real</em>—a thoughtful interface, a helpful tool, a machine that responds to the world around it.</p><span className="about-signature">ALMUSTAPHA IBRAHIM <span>· DEVELOPER IN PROGRESS</span></span></div>
              <div className="about-details"><p>My journey is taking shape at the intersection of software and physical technology. I build with modern frontend tools, learn by making, and stay curious about the systems behind what we use every day.</p><p>From designing responsive interfaces to experimenting with microcontrollers and sensors, I’m building the foundation to grow into a professional software developer and robotics engineer.</p><div className="about-facts"><div><strong>01</strong><span>Build with<br/>intention</span></div><div><strong>02</strong><span>Learn through<br/>experiments</span></div><div><strong>∞</strong><span>Stay<br/>curious</span></div></div></div>
            </div>
          </div>
        </Reveal>

        <Reveal id="skills" className="skills-section"><div className="shell section-inner"><div className="section-heading"><div><span className="section-kicker">02 — THE TOOLKIT</span><h2>Skills I’m building<br/><span className="serif-accent">with intention.</span></h2></div><p className="heading-aside">A growing toolkit,<br/>grounded in practice.</p></div>
          <div className="skills-grid">{skills.map((group, index) => <article className="skill-card" key={group.title} style={{ '--card-index': index }}><div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="skill-card-index">0{index + 1}</span></div><h3>{group.title}</h3><p className="skill-caption">{index === 0 ? 'Crafting for the modern web' : index === 1 ? 'Tools that support the process' : 'Curiosity beyond the screen'}</p><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div><div className="skill-card-bottom"><span>IN PROGRESS</span><span className="skill-arrow">↗</span></div></article>)}</div>
        </div></Reveal>

        <Reveal id="projects" className="projects-section"><div className="shell section-inner"><div className="section-heading"><div><span className="section-kicker">03 — SELECTED EXPLORATIONS</span><h2>Ideas, in<br/><span className="serif-accent">the making.</span></h2></div><p className="heading-aside">Concepts and experiments<br/>from software to circuits.</p></div>
          <div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-art ${project.visual}`}><div className="art-grid"/><span className="art-symbol">{project.symbol}</span><span className="art-badge">{project.badge}</span><span className="art-number">{project.number} / 04</span><span className="art-orbit"/></div><div className="project-info"><div className="project-meta"><span>{project.type}</span><span className="project-open" aria-hidden="true">↗</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="project-note">PROJECT EXPLORATION</span></div></article>)}</div>
          <p className="projects-footnote"><span>✳</span> These are project explorations. Repository and demo links will be added as they become available.</p>
        </div></Reveal>

        <Reveal id="robotics" className="robotics-section"><div className="robotics-noise"/><div className="shell robotics-inner"><div className="robotics-copy"><span className="section-kicker">04 — BEYOND THE SCREEN</span><h2>Software has a<br/>physical side.<br/><span className="serif-accent">That’s where I’m headed.</span></h2><p>I’m exploring how code can sense, respond, and move in the real world. Robotics and embedded systems are a growing part of my journey—grounded in small experiments and a lot of curiosity.</p><a className="button button-light" href="#contact">Talk about an idea <span>↗</span></a></div>
            <div className="robotics-visual"><div className="tech-label label-a"><span/> INPUT // SENSORS</div><div className="tech-label label-b">SIGNAL → ACTION</div><div className="circuit-board"><div className="board-grid"/><div className="chip"><div className="chip-inner"><span>ESP32</span><small>DEV MODULE</small></div></div><div className="pin pin-1"/><div className="pin pin-2"/><div className="pin pin-3"/><div className="pin pin-4"/><div className="trace trace-1"/><div className="trace trace-2"/><div className="trace trace-3"/><div className="sensor sensor-one"><span>◉</span><small>RAIN</small></div><div className="sensor sensor-two"><span>⌁</span><small>INPUT</small></div><div className="led led-a"/><div className="led led-b"/></div><div className="robotics-caption"><span>01 — LEARN BY MAKING</span><span>ARDUINO · ESP32 · SENSORS</span></div><span className="robotics-index">HARDWARE<br/>JOURNAL 001</span></div>
          </div></Reveal>

        <Reveal id="contact" className="contact-section"><div className="shell section-inner"><div className="contact-top"><div><span className="section-kicker">05 — START A CONVERSATION</span><h2>Have something<br/>in <span className="serif-accent">mind?</span></h2></div><div className="contact-invite"><span className="invite-icon">↘</span><p>Ideas, opportunities, or just a good conversation about technology. My inbox is open.</p><a href="https://github.com/almustey" target="_blank" rel="noreferrer">GITHUB.COM/ALMUSTEY <span>↗</span></a></div></div>
          <div className="contact-grid"><form className="contact-form" onSubmit={handleSubmit} noValidate><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="How should I call you?" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label></div><label>Subject<input name="subject" placeholder="What’s this about?" required/></label><label>Your message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required minLength="10"/></label><div className="form-submit-row"><button className="button button-primary" type="submit">Send a message <span>↗</span></button><span className="form-response" aria-live="polite">{formError || (submitted ? 'Your email app should open with your message.' : 'Opens your email app to send.')}</span></div></form><aside className="contact-aside"><div className="contact-availability"><span className="status-dot"/> OPEN TO CONNECTIONS</div><p>Based in Nigeria.<br/>Building for wherever curiosity leads.</p><SocialLinks /><div className="contact-location"><span>LOCAL TIME</span><strong>WEST AFRICA <span>UTC +1</span></strong></div></aside></div>
        </div></Reveal>
      </main>
      <footer className="site-footer"><div className="shell footer-inner"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>ALMUSTY</span></a><span className="footer-note">DESIGNED WITH CURIOSITY · © {year} ALMUSTAPHA IBRAHIM</span><a className="back-home" href="#home">BACK TO TOP <span>↑</span></a></div></footer>
      {showTop && <a className="back-top" href="#home" aria-label="Back to top">↑</a>}
    </div>
  );
}

export default App;
