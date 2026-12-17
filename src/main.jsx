import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import './style.css';

const skills = [
  { icon: '◫', title: 'IT & CRM Operations', desc: 'Supporting business systems, users and technology operations.', tags: ['CRM Management', 'IT Operations', 'Google Workspace', 'Zoho', 'Team Coordination'] },
  { icon: '⌁', title: 'Backend & Database', desc: 'Creating application logic, APIs and reliable data workflows.', tags: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'] },
  { icon: '⌘', title: 'Frontend Development', desc: 'Building responsive, accessible interfaces and clean user experiences.', tags: ['React.js', 'JavaScript', 'HTML & CSS', 'Bootstrap', 'Angular'] },
];
const experience = [
  { date: 'CURRENT', role: 'IT Department Head', company: 'Amster Immigration', desc: 'Overseeing IT operations and business technology workflows, coordinating CRM development and support, managing systems and vendors, and helping teams use technology effectively.', tags: ['Lead Management ', 'IT Operations', 'CRM Handling', 'Technical Coordination'] },
  { date: 'NOV 2024 — DEC 2025', role: 'Freelance Web Developer', company: 'Independent', desc: 'Designed and developed client-focused web applications, integrated backend APIs, implemented authentication and managed database workflows.' },
  { date: 'JUL 2023 — SEP 2024', role: 'MERN Stack Developer cum Trainer', company: 'Iroid Technologies / Irohub Infotech · Kochi', desc: 'Developed full-stack applications, built REST APIs and responsive interfaces, integrated third-party services, and conducted practical MERN stack training sessions.' },
  { date: 'DEC 2022 — JUN 2023', role: 'MERN Stack Intern', company: 'Luminar Technolab · Kochi', desc: 'Worked on full-stack web applications, REST APIs, responsive UI components and MongoDB CRUD operations using modern development tools.' },
];

const projects = [
  {
    n: '01',
    visual: 'visual-teal',
    art: <div className="project-art amster-art">
      <span className="art-small">AMSTER IMMIGRATION OVERSEAS</span>
    </div>,
    strap: 'IMMIGRATION / EDUCATION / GUIDANCE',
    title: 'Amster Overseas Website',
    desc: 'Developed a responsive corporate website for Amster Overseas with modern UI, service information and an inquiry form.',
    tags: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB']
  },
  {
    n: '02',
    visual: 'visual-teal',
    art: <div className="project-art ecommerce-art"> <span className="art-small">ONLINE STORE / E-COMMERCE</span>
    </div>,
    strap: 'DISCOVER / SELECT / CHECKOUT',
    title: 'E-commerce Platform',
    desc: 'An online shopping platform featuring product catalogues, payments and order management.',
    tags: ['React.js', 'Node.js', 'Express.js']
  },
  {
    n: '03',
    visual: 'visual-teal',
    art: <div className="project-art accident-art">
      <span className="art-small">ACCIDENT REPORT SYSTEM</span>
    </div>,
    strap: 'REPORT / TRACK / IMPROVE',
    title: 'Accident Report System',
    desc: 'A system to record accident details, identify root causes and track corrective actions.',
    tags: ['React.js', 'Node.js', 'Express.js']
  },
  {
    n: '04',
    visual: 'visual-teal',
    art: <div className="project-art bank-art">
      <span className="art-small">SMART BANKING APP</span>
    </div>,
    strap: 'ACCOUNT / TRANSACTIONS',
    title: 'Bank App',
    desc: 'A banking application for balances, deposits, withdrawals and transaction history.',
    tags: ['Angular', 'Node.js', 'Express.js']
  },
  {
    n: '05',
    visual: 'visual-teal',
    art: <div className="project-art employee-art">
      <span className="art-small">EMPLOYEE MANAGEMENT SYSTEM</span>
    </div>,
    strap: 'PEOPLE / RECORDS / GROWTH',
    title: 'Employee Management System',
    desc: 'A web application for managing employee records and workforce administration.',
    tags: ['React.js', 'Node.js', 'MongoDB']
  },
];
;
const TagList = ({ items }) => <div className="skill-list">{items.map(item => <span key={item}>{item}</span>)}</div>;

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.pathname === '/' ? 'home' : location.pathname.slice(1);
    const timer = window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);
  useEffect(() => {
    document.title = 'Shahamath Shahana | Developer & IT Leader';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const revealItems = document.querySelectorAll('.section-heading, .about-grid, .skill-card, .timeline-item, .contact-box');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealItems.forEach(item => {
      item.classList.add('motion-pending');
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <>

<header className="site-header">
  <div className="wrap nav-wrap">
    <Link className="brand" to="/" onClick={closeMenu}>
      S<span>.</span>
    </Link>

    <button
      className="menu-toggle"
      aria-label="Toggle navigation"
      aria-expanded={menuOpen}
      onClick={() => setMenuOpen(v => !v)}
    >
      {menuOpen ? '✕' : '☰'}
    </button>

    <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
      <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
      <NavLink to="/about" onClick={closeMenu}>About</NavLink>
      <NavLink to="/skills" onClick={closeMenu}>Skills</NavLink>
      <NavLink to="/experience" onClick={closeMenu}>Experience</NavLink>
      <NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>

      <NavLink className="nav-contact" to="/contact" onClick={closeMenu}>
        Let's talk <span>↗</span>
      </NavLink>
    </nav>
  </div>
</header>

    <main>
      <section className="hero section" id="home"><div className="wrap hero-grid"><div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> OPEN TO EXCITING OPPORTUNITIES </div><p className="intro">Hello, I'm</p><h1 className="hero-name"><span className="name-first">Shahamath</span><br/><span className="name-last">Shahana.</span></h1><h2>Full-Stack Developer <i>·</i> IT Department Head</h2>
        <p className="hero-description">I build useful digital experiences and help teams make technology work better — from web applications and CRM systems to everyday IT operations.</p>
     <div className="hero-actions">
  <Link className="button button-primary" to="/projects">
    Explore my work <span>↗</span>
  </Link>

  <Link className="text-link" to="/contact">
    Get in touch <span>→</span>
  </Link>
</div>
        <div className="hero-social"><a href="https://github.com/ShahamathShahana" target="_blank" rel="noreferrer">GitHub ↗</a><span/><a href="mailto:shahamathshahamath07@gmail.com?subject=Hello%20Shahamath" aria-label="Email Shahamath" title="Compose an email to Shahamath">Email ↗</a></div>
      </div><div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="code-card"><div className="code-top"><span/><span/><span/><small>developer.js</small></div><div className="code-lines"><p><b>const</b> <em>shahamath</em> = {'{'}</p><p className="indent"><i>role</i>: <strong>'Developer'</strong>,</p><p className="indent"><i>focus</i>: <strong>'Building solutions'</strong>,</p><p className="indent"><i>mindset</i>: <strong>'Always learning'</strong></p><p>{'};'}</p><p className="code-comment">// turning ideas into impact ✦</p></div><div className="floating-chip chip-react">◈ React</div><div className="floating-chip chip-node">⬡ Node.js</div><div className="floating-chip chip-mongo">◉ MongoDB</div></div><div className="hero-caption">CURIOUS MIND. PRACTICAL BUILDER.</div></div></div><a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span>↓</span></a></section>
      <section className="section about-section" id="about"><div className="wrap"><div className="section-heading"><p className="eyebrow">01 / ABOUT ME</p><h2>Technology with<br/><span>purpose.</span></h2></div><div className="about-grid"><p className="about-lead">I'm a technology professional who enjoys solving real-world problems through thoughtful development, practical systems and clear collaboration.</p><div className="about-body"><p>My experience spans full-stack web development, training, CRM workflows and IT operations. I enjoy understanding how a business works, identifying what can be improved, and building or coordinating solutions that make everyday work smoother.</p><p>Whether I'm developing an application, improving a process or supporting a team, I bring a hands-on approach and a continuous-learning mindset.</p><div className="about-tags"><span>Problem solving</span><span>Ownership</span><span>Team collaboration</span><span>Continuous learning</span></div></div></div></div></section>
      <section className="section skills-section" id="skills"><div className="wrap"><div className="section-heading"><p className="eyebrow">02 / WHAT I DO</p><h2>Skills & <span>expertise.</span></h2><p className="section-sub">A mix of development skills and practical technology operations.</p></div><div className="skill-grid">{skills.map(s => <article className="skill-card" key={s.title}><div className="skill-icon">{s.icon}</div><h3>{s.title}</h3><p>{s.desc}</p><TagList items={s.tags}/></article>)}</div></div></section>
      <section className="section experience-section" id="experience"><div className="wrap"><div className="section-heading"><p className="eyebrow">03 / MY JOURNEY</p><h2>Experience & <span>growth.</span></h2></div><div className="timeline">{experience.map(e => <article className="timeline-item" key={e.role}><div className="timeline-date">{e.date}</div><div className="timeline-content"><h3>{e.role}</h3><p className="company">{e.company}</p><p>{e.desc}</p>{e.tags && <TagList items={e.tags}/>}</div></article>)}</div></div></section>
      <section className="section projects-section" id="projects"><div className="wrap"><div className="section-heading"><p className="eyebrow">04 / SELECTED WORK</p><h2>Things I've <span>built.</span></h2><p className="section-sub">A selection of projects from my development journey.</p></div><div className="project-grid">{projects.map((p, index) => <article className="project-card" style={{ '--project-delay': `${index * 90}ms` }} key={p.n}><div className="project-number">{p.n}</div><div className={`project-visual ${p.visual}`}><span>{p.art}</span><b>{p.strap}</b></div><h3>{p.title}</h3><p>{p.desc}</p><TagList items={p.tags}/></article>)}</div></div></section>
      <section className="section contact-section" id="contact"><div className="wrap contact-box"><div><p className="eyebrow">05 / LET'S CONNECT</p><h2>Have an idea?<br/><span>Let's build it.</span></h2><p>I'm always open to connecting with people who enjoy technology, solving problems and creating meaningful work.</p></div><div className="contact-links"><a href="mailto:shahamathshahamath07@gmail.com"><small>EMAIL ME</small><strong>shahamathshahamath07@gmail.com ↗</strong></a><a href="https://github.com/ShahamathShahana" target="_blank" rel="noreferrer"><small>GITHUB</small><strong>github.com/ShahamathShahana ↗</strong></a><a href="tel:+919567099436"><small>CALL</small><strong>+91 95670 99436 ↗</strong></a><p className="contact-note">Kannur, Kerala, India</p></div></div></section>
    </main>
    <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">↑</a>
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home">S<span>.</span></a><p>Designed & built by Shahamath Shahana.</p><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Shahamath Shahana</small></div></footer>
  </>;
}

function App() {
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/home" element={<Portfolio />} />
      <Route path="/about" element={<Portfolio />} />
      <Route path="/skills" element={<Portfolio />} />
      <Route path="/experience" element={<Portfolio />} />
      <Route path="/projects" element={<Portfolio />} />
      <Route path="/contact" element={<Portfolio />} />
      <Route path="*" element={<Portfolio />} />
    </Routes>
  </BrowserRouter>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
