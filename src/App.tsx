import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Sparkles,
  Code2,
  Terminal,
  Layers3,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import "./App.css";
import VinodChatbot from "./components/VinodChatbot";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const technologies = ["React.js", "Node.js", "TypeScript", "Python", "FastAPI"];

const skillGroups = [
  {
    number: "01",
    title: "Frontend Engineering",
    description:
      "Building responsive, maintainable and interactive user interfaces.",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "React Hooks",
      "Redux",
      "Context API",
      "React Router",
      "Material UI",
      "Axios",
    ],
  },
  {
    number: "02",
    title: "Backend Engineering",
    description:
      "Developing APIs, application logic and secure backend services.",
    skills: [
      "Node.js",
      "Python",
      "FastAPI",
      "REST APIs",
      "JWT Authentication",
      "Microservices",
    ],
  },
  {
    number: "03",
    title: "Database & Data",
    description: "Working with relational databases and data persistence.",
    skills: ["PostgreSQL", "SQLAlchemy", "Alembic"],
  },
  {
    number: "04",
    title: "Tools & Engineering",
    description: "Building, testing and maintaining reliable software.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "Azure DevOps",
      "Pytest",
      "Jenkins",
      "CodeQL",
      "Dependabot",
    ],
  },
];

const experiences = [
  {
    number: "01",
    company: "Infinite Computer Solutions",
    role: "Senior Software Engineer",
    period: "Sep 2025 — Present",
    location: "Bengaluru, India",
    description:
      "Developing and enhancing enterprise applications for RGA, working across multiple repositories and application environments.",
    responsibilities: [
      "Develop and enhance existing applications using React.js, Node.js and Python.",
      "Work across 20+ repositories supporting applications including eWARP, OFAC, IQ, B2B CCS and NIIMS.",
      "Perform code changes, dependency upgrades, security remediation and impact analysis using CodeQL and Dependabot.",
      "Validate changes through testing and support deployments across DEV, TEST, STAGE/UAT and PROD.",
      "Handle production incidents, troubleshooting, root cause analysis and application maintenance.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Python",
      "REST APIs",
      "Azure DevOps",
      "Jenkins",
      "CodeQL",
      "Dependabot",
    ],
  },
  {
    number: "02",
    company: "Techno Consulting Services",
    role: "Software Engineer",
    period: "Dec 2023 — Jul 2025",
    location: "India",
    description:
      "Contributed to the modernization of an enterprise logistics management system, working on frontend and backend application development.",
    responsibilities: [
      "Developed user interfaces using React.js for logistics and shipment management workflows.",
      "Built and integrated Node.js backend APIs to support application functionality.",
      "Worked on shipment tracking, booking management and customer operations.",
      "Integrated frontend components with backend services and databases.",
      "Worked on feature enhancements, defect resolution, testing and application maintenance.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "API Integration",
    ],
  },
  {
    number: "03",
    company: "Tata Consultancy Services",
    role: "Associate Software Engineer",
    period: "May 2022 — Nov 2023",
    location: "India",
    description:
      "Worked on the TCS iON Online Examination and Application Management Platform.",
    responsibilities: [
      "Developed and enhanced online application forms and user interface components.",
      "Implemented form field validations and dynamic form behaviour.",
      "Contributed to candidate registration and application processing workflows.",
      "Resolved application defects and supported testing and production activities.",
    ],
    technologies: ["JavaScript", "HTML", "CSS", "React.js", "UI Development"],
  },
  {
    number: "04",
    company: "KatVTech",
    role: "Junior Software Developer",
    period: "Jul 2020 — Dec 2021",
    location: "India",
    description:
      "Worked on website development and maintenance across multiple web projects.",
    responsibilities: [
      "Built and updated website pages using HTML, CSS and JavaScript.",
      "Implemented page structures and functionality based on assigned user stories and tasks.",
      "Maintained existing layouts and styling while making requested updates.",
      "Worked on website improvements and fixes based on project requirements.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Azure"],
  },
];

const projects = [
  {
    number: "01",
    category: "PERSONAL PROJECT",
    title: "NEXUS AI",
    subtitle: "Enterprise Workflow Management Platform",
    description:
      "A full-stack platform designed to manage organizations, workflows and controlled execution with role-based access, human approvals and auditability.",
    highlights: [
      "Organization tenancy and advanced role-based access control.",
      "Human-in-the-loop execution and action approval workflows.",
      "Pause and resume execution with workflow configuration snapshots.",
      "Audit logging with sanitization, correlation IDs and hash-chain support.",
      "Organization-scoped dashboard with execution analytics.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "Pytest",
    ],
    github: "https://github.com/vinod0197/NEXUS-AI",
    featured: true,
  },
  {
    number: "02",
    category: "ENTERPRISE PROJECT",
    title: "RGA Enterprise Applications",
    subtitle: "Application Development & Production Engineering",
    description:
      "Contributed to the development, enhancement and maintenance of enterprise applications supporting business operations across multiple application repositories.",
    highlights: [
      "Worked across 20+ repositories supporting eWARP, OFAC, IQ, B2B CCS and NIIMS.",
      "Implemented code changes and feature enhancements across existing applications.",
      "Performed dependency upgrades and security remediation.",
      "Supported testing, release validation and production deployments.",
      "Handled incident troubleshooting, root cause analysis and application maintenance.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Python",
      "REST APIs",
      "Azure DevOps",
      "Jenkins",
      "CodeQL",
      "Dependabot",
    ],
    github: "",
    featured: false,
  },
  {
    number: "03",
    category: "ENTERPRISE PROJECT",
    title: "Logistics Management System",
    subtitle: "Enterprise Application Modernization",
    description:
      "Worked on modernizing an enterprise logistics management application, contributing to frontend development and backend API integration.",
    highlights: [
      "Developed React interfaces for logistics workflows.",
      "Built and integrated Node.js backend APIs.",
      "Worked on shipment tracking and booking management features.",
      "Supported customer operations and application enhancements.",
      "Contributed to defect fixing, testing and maintenance.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "API Integration",
    ],
    github: "",
    featured: false,
  },

  {
    number: "04",
    category: "ENTERPRISE PROJECT",
    title: "TCS iON Platform",
    subtitle: "Online Examination & Application Management",
    description:
      "Contributed to the TCS iON platform, working on online application management workflows, candidate registration and user interface enhancements.",
    highlights: [
      "Developed and enhanced online application forms and UI components.",
      "Implemented form field validations and dynamic form behaviour.",
      "Worked on candidate registration and application processing workflows.",
      "Resolved application defects and supported functional testing.",
      "Contributed to application enhancements and production support.",
    ],
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "UI Development",
      "Form Validation",
    ],
    github: "",
    featured: false,
  },

  {
    number: "05",
    category: "EXPERIMENTAL PERSONAL PROJECT",
    title: "Docopot",
    subtitle: "Document Management & PDF Utility App",
    description:
      "An experimental Flutter application built for personal exploration and fun, focused on simplifying document management and common PDF operations.",
    highlights: [
      "Built document import, browsing, opening, sharing and deletion workflows.",
      "Developed PDF merge and split functionality.",
      "Explored PDF compression and document conversion utilities.",
      "Implemented image-to-PDF and PDF page-to-image workflows.",
      "Explored document organization and filtering capabilities.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Material UI",
      "Syncfusion Flutter PDF",
      "File Picker",
      "Path Provider",
    ],
    github: "",
    featured: false,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand" aria-label="Vinod Kumar home">
          <span className="brand-mark">V.</span>
          <span>
            VINOD<span className="brand-muted">.DEV</span>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={item.label === "Home" ? "nav-active" : ""}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="mailto:vinodzeroone@gmail.com">
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="glow glow-one" />
        <div className="glow glow-two" />

        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" />
            <span>BUILDING • LEARNING • ENGINEERING</span>
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7 }}
          >
            Hello, I'm Vinod Kumar <span className="wave">✌️</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Engineering
            <br />
            <span className="gradient-text">Ideas Into</span>
            <br />
            Reality<span className="accent-dot">.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Senior Full Stack Engineer crafting reliable web applications,
            scalable systems, and thoughtful digital experiences with React,
            Node.js and Python.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.7 }}
          >
            <a href="#projects" className="button-primary">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a
              href="mailto:vinodzeroone@gmail.com"
              className="button-secondary"
            >
              <Mail size={17} /> Get in touch
            </a>
          </motion.div>

          <div className="social-links">
            <span>FIND ME ON</span>

            <a
              href="https://github.com/vinod0197"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="social-brand"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/vinod-kumar-bba69b183/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="social-brand"
            >
              in
            </a>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.35, duration: 1 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="code-window">
            <div className="window-top">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span>vinod.ts</span>
              <Code2 size={15} />
            </div>

            <div className="code-body">
              <div className="code-line">
                <span className="line-number">01</span>
                <span>
                  <span className="code-purple">const</span> developer = {"{"}
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">02</span>
                <span>
                  &nbsp; name: <span className="code-green">"Vinod Kumar"</span>
                  ,
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">03</span>
                <span>
                  &nbsp; role:{" "}
                  <span className="code-green">"Full Stack Engineer"</span>,
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">04</span>
                <span>&nbsp; focus: [</span>
              </div>
              <div className="code-line">
                <span className="line-number">05</span>
                <span>
                  &nbsp;&nbsp;{" "}
                  <span className="code-orange">"Scalable Systems"</span>,
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">06</span>
                <span>
                  &nbsp;&nbsp;{" "}
                  <span className="code-orange">"Clean Architecture"</span>,
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">07</span>
                <span>
                  &nbsp;&nbsp;{" "}
                  <span className="code-orange">"AI Engineering"</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">08</span>
                <span>&nbsp; ],</span>
              </div>
              <div className="code-line">
                <span className="line-number">09</span>
                <span>
                  &nbsp; learning: <span className="code-purple">true</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">10</span>
                <span>{"}"};</span>
              </div>
            </div>

            <div className="window-footer">
              <span>
                <span className="status-dot" /> Available for great ideas
              </span>
              <Terminal size={15} />
            </div>
          </div>

          <motion.div
            className="float-card float-card-top"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={17} />
            <span>Always evolving</span>
          </motion.div>

          <motion.div
            className="float-card float-card-bottom"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Layers3 size={18} />
            <span>Full Stack Development</span>
          </motion.div>
        </motion.div>

        <div className="hero-bottom">
          <span>© 2026 VINOD KUMAR</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>DESIGNED & BUILT WITH PURPOSE</span>
        </div>
      </section>

      <section className="tech-strip" aria-label="Technologies">
        <span>MY TECH TOOLKIT</span>
        <div>
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-kicker">01 / ABOUT ME</span>
          <h2>
            The engineer <span className="gradient-text">behind the code.</span>
          </h2>
          <p>
            A little about my journey, what I build and how I approach
            engineering.
          </p>
        </div>

        <div className="about-layout">
          <motion.div
            className="about-main-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-card-icon">
              <Code2 size={24} />
            </div>
            <span className="card-eyebrow">MY STORY</span>
            <h3>Turning complex problems into practical software.</h3>
            <p>
              I'm a Senior Full Stack Engineer with 5+ years of experience
              building and enhancing web applications. My work spans frontend
              experiences, backend services, API development, application
              maintenance and production engineering.
            </p>
            <p>
              I enjoy understanding how systems work end to end, improving
              existing applications and creating software that is reliable,
              maintainable and useful.
            </p>
            <p>
              Currently, I'm expanding my engineering journey through personal
              projects like NEXUS AI, exploring scalable architecture and
              preparing for the next chapter in AI application engineering.
            </p>
          </motion.div>

          <div className="about-side">
            <motion.div
              className="about-stat-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="stat-number">
                5<span>+</span>
              </span>
              <span className="stat-label">Years of experience</span>
            </motion.div>

            <motion.div
              className="about-info-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12, duration: 0.6 }}
            >
              <span className="card-eyebrow">CURRENT ROLE</span>
              <h3>Senior Full Stack Engineer</h3>
              <p>React.js · Node.js · Python</p>
            </motion.div>

            <motion.div
              className="about-info-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24, duration: 0.6 }}
            >
              <span className="card-eyebrow">BASED IN</span>
              <h3>Bengaluru, India</h3>
              <p>Open to remote opportunities</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-heading">
          <span className="section-kicker">02 / MY TOOLKIT</span>
          <h2>
            Skills that bring{" "}
            <span className="gradient-text">ideas to life.</span>
          </h2>
          <p>
            Technologies and tools I use to build, test and deliver software.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              className="skill-card"
              key={group.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div className="skill-card-top">
                <span className="skill-number">{group.number}</span>
                <Layers3 size={20} />
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="skills-note">
          <Sparkles size={18} />
          <p>
            Always learning, always improving — currently deepening my knowledge
            of AI application engineering and software architecture.
          </p>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <span className="section-kicker">03 / CAREER JOURNEY</span>
          <h2>
            The path that <span className="gradient-text">shaped me.</span>
          </h2>
          <p>
            From building websites to developing and enhancing enterprise
            applications — every chapter has added something to my engineering
            journey.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <motion.article
              className="experience-item"
              key={experience.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? 25 : -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55 }}
            >
              <div className="timeline-marker">
                <span>{experience.number}</span>
              </div>

              <div className="experience-card">
                <div className="experience-card-header">
                  <div>
                    <span className="experience-period">
                      {experience.period}
                    </span>
                    <h3>{experience.company}</h3>
                    <p className="experience-role">{experience.role}</p>
                  </div>
                  <span className="experience-location">
                    {experience.location}
                  </span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <ul className="experience-list">
                  {experience.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <span className="section-kicker">04 / THINGS I'VE BUILT</span>
          <h2>
            Engineering in <span className="gradient-text">action.</span>
          </h2>
          <p>
            Personal engineering projects and enterprise application work that
            reflect my experience and approach to building software.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
            >
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-visual">
                <div className="project-visual-glow" />
                <div className="project-visual-icon">
                  {project.featured ? (
                    <Code2 size={42} />
                  ) : (
                    <Layers3 size={42} />
                  )}
                </div>
                <span className="project-visual-label">
                  {project.featured
                    ? "WORKFLOW ENGINEERING"
                    : "ENTERPRISE SOFTWARE"}
                </span>
              </div>

              <div className="project-content">
                <span className="project-subtitle">{project.subtitle}</span>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-highlights">
                  <span className="project-highlights-title">
                    KEY CONTRIBUTIONS
                  </span>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {project.github ? (
                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub <ArrowUpRight size={17} />
                  </a>
                ) : (
                  <span className="project-private-note">
                    <Layers3 size={15} /> Professional enterprise experience
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="resume-section" id="resume">
        <div className="resume-card">
          <div className="resume-icon">
            <Terminal size={30} />
          </div>

          <span className="section-kicker">05 / MY RESUME</span>

          <h2>
            Interested in my <span className="gradient-text">journey?</span>
          </h2>

          <p>
            Explore my professional experience, technical skills and engineering
            projects in more detail.
          </p>

          <a
            className="button-primary resume-download"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Vinod_Kumar_Resume.pdf"
          >
            Download Resume <ArrowUpRight size={18} />
          </a>

          <span className="resume-format">
            PDF DOCUMENT · UPDATED DECEMBER 2026
          </span>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow" />

        <div className="contact-content">
          <span className="section-kicker">06 / LET'S CONNECT</span>

          <h2>
            Have a project in <span className="gradient-text">mind?</span>
          </h2>

          <p>
            I'm always interested in meaningful engineering challenges,
            opportunities to build great products and connecting with people who
            love technology.
          </p>

          <a
            href="mailto:vinodzeroone@gmail.com?subject=Let's%20Connect"
            className="button-primary contact-email"
          >
            <Mail size={18} /> Say Hello <ArrowUpRight size={18} />
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/vinod0197"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} /> GitHub <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/vinod-kumar-bba69b183/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="linkedin-mark">in</span>
            </a>

            <a href="mailto:vinodzeroone@gmail.com">
              <Mail size={17} /> Email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="brand">
          <span className="brand-mark">V.</span>
          <span>
            VINOD<span className="brand-muted">.DEV</span>
          </span>
        </a>

        <p>Designed & built with curiosity and purpose.</p>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>

        <span className="footer-copy">
          © {new Date().getFullYear()} Vinod Kumar. All rights reserved.
        </span>
      </footer>
      <VinodChatbot />
    </main>
  );
}

export default App;
