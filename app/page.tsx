"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Cloud, Code2, Github, Linkedin, Mail,
  MapPin, Menu, Terminal, X, ExternalLink, Check, Download
} from "lucide-react";
import { projects, skills } from "@/lib/data";

const roles = ["Software Engineer", "Full Stack Developer", "Android Developer", "Flutter Developer", "Cloud & DevOps Practitioner"];
const navItems = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Cloud & DevOps", "cloud"],
  ["Projects", "projects"], ["Education", "education"], ["Contact", "contact"],
];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [role, setRole] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => setRole((value) => (value + 1) % roles.length), 2300);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
    }, { rootMargin: "-35% 0px -55%" });
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => { clearInterval(timer); window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <nav className={scrolled ? "nav nav-scrolled" : "nav"}>
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Go to home">
          <span>MA</span><b>.</b>
        </button>
        <div className="nav-links">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)} className={active === id ? "active" : ""}>{label}</button>
          ))}
        </div>
        <a className="nav-github" href="https://github.com/Aliabbasi-01" target="_blank" rel="noreferrer">
          <Github size={18} /> <span>GitHub</span>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {menuOpen && (
        <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
        </motion.div>
      )}

      <section id="home" className="hero">
        <div className="hero-grid" />
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="hero-inner">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="status-pill"><span /> Available for opportunities</div>
            <p className="eyebrow">Hi, I&apos;m Muhammad Ali</p>
            <h1>Software Engineer<br /><span>Building Digital Experiences.</span></h1>
            <div className="role-line"><Terminal size={18} /><span>{roles[role]}</span></div>
            <p className="hero-lead">I build full-stack web applications, production Android and Flutter apps, RESTful APIs, and cloud-based solutions using modern tools across AWS and Microsoft Azure.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo("projects")}>View my work <ArrowDown size={17} /></button>
              <a className="button button-secondary" href="/Muhammad-Ali-CV.pdf" download><Download size={17} /> Download CV</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/Aliabbasi-01" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/muhammad-ali-488060380/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <span>Pakistan</span>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }}>
            <div className="portrait-rings ring-one" /><div className="portrait-rings ring-two" />
            <div className="portrait-frame">
              <Image src="/images/profile.png" alt="Muhammad Ali" fill priority sizes="(max-width: 768px) 280px, 430px" />
              <div className="portrait-shade" />
            </div>
            <div className="floating-chip chip-kotlin"><b>K</b><span>Kotlin</span></div>
            <div className="floating-chip chip-flutter"><b>F</b><span>Flutter</span></div>
            <div className="floating-chip chip-cloud"><Cloud size={18} /><span>Cloud</span></div>
            <div className="code-card"><span>&lt;/&gt;</span><div><b>Engineer</b><small>Always building</small></div></div>
          </motion.div>
        </div>
        <button className="scroll-indicator" onClick={() => scrollTo("about")} aria-label="Scroll to about"><span>Scroll</span><ArrowDown size={16} /></button>
      </section>

      <section id="about" className="section about-section">
        <div className="container about-grid">
          <Reveal className="section-label"><span>01</span> About</Reveal>
          <Reveal className="about-copy">
            <h2>Beyond the <em>Code.</em></h2>
            <p className="lead">I&apos;m Muhammad Ali, a results-driven Software Engineer with hands-on experience building and maintaining full-stack applications across web, mobile, and cloud platforms.</p>
            <p>I have developed Next.js applications, ASP.NET Core APIs, Kotlin and Flutter apps, and worked with PostgreSQL, Firebase, Azure SQL, AWS RDS, Docker, and Kubernetes.</p>
            <p>I collaborate effectively in Agile teams, translating UI/UX designs into maintainable products while continuously improving engineering quality and deployment workflows.</p>
          </Reveal>
          <Reveal className="focus-panel" delay={0.12}>
            <p>Core focus</p>
            {["Full-Stack Web Development", "Android & Flutter Development", "ASP.NET Core APIs", "Cloud Infrastructure", "Docker & Kubernetes", "Agile Collaboration"].map((item, i) => (
              <div className="focus-row" key={item}><span>0{i + 1}</span><b>{item}</b><ArrowUpRight size={16} /></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="container">
          <Reveal className="section-heading">
            <div><span className="kicker">02 / Technical stack</span><h2>Tools &amp; technologies.</h2></div>
            <p>A practical toolkit shaped by application development, software architecture, and continuous exploration.</p>
          </Reveal>
          <div className="skills-grid">
            {skills.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.06} className="skill-card">
                <div className="skill-card-head"><span>0{i + 1}</span><Code2 size={18} /></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="cloud" className="section cloud-section">
        <div className="container">
          <Reveal className="cloud-heading">
            <span className="kicker">03 / Cloud &amp; DevOps</span>
            <h2>Beyond development.<br /><em>Into the cloud.</em></h2>
            <p>Experienced with cloud infrastructure and container deployment across AWS and Microsoft Azure, including virtual machines, databases, networking, Docker, and Kubernetes.</p>
          </Reveal>
          <div className="cloud-layout">
            <Reveal className="cloud-stack">
              {[
                ["Azure", "Virtual Machines • Linux • Resource Groups"],
                ["AWS", "Cloud Fundamentals • Console • Regions"],
                ["Linux", "Ubuntu • Apache • Server Configuration"],
                ["DevOps", "Git • CI/CD Concepts • Deployment"],
              ].map(([title, detail]) => (
                title === "Azure" ? (
                  <a className="cloud-card" href="https://github.com/Aliabbasi-01/Azure-VM-Deployment" target="_blank" rel="noreferrer" key={title}>
                    <Cloud /><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight />
                  </a>
                ) : (
                  <div className="cloud-card" key={title}><Cloud /><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight /></div>
                )
              ))}
            </Reveal>
            <Reveal className="pipeline" delay={0.12}>
              <div className="pipeline-header"><span>Deployment workflow</span><b><i /> Hands-on exploration</b></div>
              {[
                ["Developer", "&lt;/&gt;"], ["GitHub", "GH"], ["Cloud", "☁"], ["VM", "VM"], ["Web Server", "WWW"], ["Live Site", "↗"]
              ].map(([name, icon], i) => (
                <div className="pipeline-node" key={name}>
                  <div className="node-icon">{icon}</div><div><small>0{i + 1}</small><b>{name}</b></div>
                  {i < 5 && <span className="node-line" />}
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="container">
          <Reveal className="section-heading">
            <div><span className="kicker">04 / Selected work</span><h2>Featured projects.</h2></div>
            <p>Practical applications shaped through focused learning and continuous iteration.</p>
          </Reveal>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 0.08} className="project-card">
                <div className={`project-preview accent-${project.accent}`}>
                  <div className="project-glow" />
                  <div className="phone phone-back"><div /></div>
                  <div className="phone phone-front"><div className="phone-bar" /><b>{project.title.slice(0, 1)}</b><span /></div>
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">
                    {project.github ? <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Repository</a> : <span className="placeholder-link"><Github size={16} /> Repository available on GitHub</span>}
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="additional-projects">
            <span>Also building</span>
            {[
              ["Service Your Car", "https://github.com/Aliabbasi-01/Servcie-Your-Car"],
              ["TaskFlow", "https://github.com/Aliabbasi-01/TaskFlow"],
              ["OneBiz Suite", "https://github.com/Aliabbasi-01/onebiz-business-suite"],
              ["Personal Portfolio", "https://github.com/Aliabbasi-01/My_portfolio"],
            ].map(([name, link]) => link ? (
              <a key={name} href={link} target="_blank" rel="noreferrer"><b>{name}<ArrowUpRight size={14} /></b></a>
            ) : (
              <b key={name}>{name}<ArrowUpRight size={14} /></b>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="education" className="section education-section">
        <div className="container education-grid">
          <Reveal className="section-label"><span>05</span> Education</Reveal>
          <Reveal className="education-copy">
            <span className="kicker">Academic background</span>
            <h2>Bachelor of Science<br /><em>in Software Engineering</em></h2>
          </Reveal>
          <Reveal className="education-card" delay={0.1}>
            <div className="education-icon"><span>BIIT</span></div>
            <div><p>Barani Institute of Information Technology (BIIT)</p><b>PMAS Arid Agriculture University</b><small>Rawalpindi, Pakistan • 2022 – 2026</small></div>
            <div className="cgpa"><b>PSEB</b><span>Cloud Computing</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section experience-section">
        <div className="container">
          <Reveal className="section-heading">
            <div><span className="kicker">06 / Professional experience</span><h2>Building in production.</h2></div>
          </Reveal>
          <div className="experience-grid">
            <Reveal className="experience-card">
              <div className="experience-meta"><span>Oct 2026 – Present</span><b>SIXSOL Technologies</b></div>
              <h3>Application Developer</h3>
              <p>Flutter/Dart cross-platform development, Provider and setState, Hive, Firebase, REST APIs, Azure and AWS virtual machines, Docker, Kubernetes, Azure SQL, and AWS RDS.</p>
            </Reveal>
            <Reveal className="experience-card" delay={0.08}>
              <div className="experience-meta"><span>2024 – Jan 2026</span><b>ZeeSign Technologies</b></div>
              <h3>Application Developer</h3>
              <p>ASP.NET Core and Web API services, production Android applications, Retrofit, Kotlin Coroutines, Firebase services, and Figma-to-Material Design implementation.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section journey-section">
        <div className="container">
          <Reveal className="section-heading">
            <div><span className="kicker">07 / Development journey</span><h2>Always learning.<br />Always building.</h2></div>
          </Reveal>
          <div className="timeline">
            {[
              "Programming Fundamentals", "Android Development", "Flutter Development", "State Management",
              "Software Architecture", "API Integration", "Data Persistence", "Cloud Computing", "DevOps Exploration"
            ].map((item, i) => (
              <Reveal key={item} delay={i * 0.04} className="timeline-item">
                <span>{String(i + 1).padStart(2, "0")}</span><b>{item}</b><i />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container approach-grid">
          <Reveal><span className="kicker">Engineering approach</span><h2>How I turn ideas<br />into <em>software.</em></h2></Reveal>
          <div className="approach-list">
            {["Problem-solving mindset", "Clean and maintainable code", "Performance optimization", "Reusable architecture", "API integration", "Responsive interfaces", "Debugging and troubleshooting", "Continuous technical learning"].map((item, i) => (
              <Reveal key={item} delay={i * 0.035}><span>0{i + 1}</span><b>{item}</b><Check size={16} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container">
          <Reveal className="contact-heading">
            <span className="kicker">07 / Get in touch</span>
            <h2>Let&apos;s build something<br /><em>meaningful.</em></h2>
            <p>I&apos;m always interested in connecting with developers, exploring new opportunities, and working on meaningful software projects.</p>
          </Reveal>
          <div className="contact-grid">
            <Reveal className="contact-details">
              <div><Mail /><span><small>Email</small><b>Placeholder — add your email</b></span></div>
              <a href="https://www.linkedin.com/in/muhammad-ali-488060380/" target="_blank" rel="noreferrer"><Linkedin /><span><small>LinkedIn</small><b>Connect professionally</b></span><ArrowUpRight /></a>
              <a href="https://github.com/Aliabbasi-01" target="_blank" rel="noreferrer"><Github /><span><small>GitHub</small><b>Explore my repositories</b></span><ArrowUpRight /></a>
              <div><MapPin /><span><small>Location</small><b>Pakistan</b></span></div>
            </Reveal>
            <Reveal className="contact-form" delay={0.1}>
              <form onSubmit={(event) => {
                event.preventDefault();
                setFormStatus("Message validated. Email delivery can be connected when a backend is configured.");
                event.currentTarget.reset();
              }}>
                <label>Name<input name="name" required placeholder="Your name" /></label>
                <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
                <label>Message<textarea name="message" required placeholder="Tell me about your project..." /></label>
                <button type="submit" className="button button-primary">Send message <ArrowUpRight size={17} /></button>
                {formStatus && <p className="form-status" role="status">{formStatus}</p>}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <div><b>MUHAMMAD ALI</b><span>Building. Learning. Engineering.</span></div>
          <div className="footer-links">
            {navItems.slice(0, 5).map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          </div>
          <div className="footer-social">
            <a href="https://github.com/Aliabbasi-01" target="_blank" rel="noreferrer"><Github /></a>
            <a href="https://www.linkedin.com/in/muhammad-ali-488060380/" target="_blank" rel="noreferrer"><Linkedin /></a>
          </div>
          <p>© {new Date().getFullYear()} Muhammad Ali</p>
        </div>
      </footer>
    </main>
  );
}
