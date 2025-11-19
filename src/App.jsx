import './App.css'

const heroHighlights = [
  { label: 'Experience', value: '1+ yrs · Full Stack' },
  { label: 'Focus Areas', value: 'AI platforms · SaaS · Education' },
  { label: 'Toolkit', value: 'React · Next.js · FastAPI · GCP' },
]

const skills = [
  'React.js',
  'Next.js',
  'FastAPI',
  'Node.js (Express)',
  'Python',
  'JavaScript (ES6+)',
  'Tailwind CSS',
  'Docker',
  'GCP',
  'Firebase · MongoDB',
  'SQL',
  'Git · GitHub · Cursor · Claude',
]

const experiences = [
  {
    role: 'Freelance Full-Stack Developer',
    company: 'NavAd Technologies Solutions',
    location: 'Pune · Remote',
    period: 'Aug 2024 – Apr 2025',
    bullets: [
      'Developed scalable education and data platforms using React, Next.js, FastAPI, and Express with clean architecture and optimized rendering.',
      'Owned UI systems, dashboards, and reusable frontend components aligned with accessibility and SEO best practices.',
      'Designed and integrated REST APIs, JWT/Firebase auth, role-based access control, and MongoDB data models.',
      'Leveraged AI-assisted workflows (Cursor, Claude, ChatGPT) for prototyping, refactoring, and code reviews to accelerate delivery.',
      'Documented architecture decisions, created release notes, and strengthened code review rigor for reliable deployments.',
    ],
  },
  {
    role: 'Data Engineer – Full Stack (On-Role)',
    company: 'NavAd Technologies Solutions',
    location: 'Pune',
    period: 'Apr 2025 – Oct 2025',
    bullets: [
      'Led the full-stack build of Askimo.ai and Tasyay platforms with modular micro-frontends and role-based workflows.',
      'Integrated Firebase authentication with MongoDB session handling to enhance onboarding security and account recovery.',
      'Streamlined CI/CD pipelines with Docker and GCP, cutting deployment time by 40–50% and improving release reliability.',
      'Implemented caching, lazy loading, and API optimization strategies to reduce re-renders and improve perceived performance.',
      'Collaborated with design, QA, and product teams, driving prompt-driven workflows, detailed documentation, and knowledge sharing.',
    ],
  },
]

const projects = [
  {
    name: 'Askimo.ai – AI Voice Platform Website',
    link: 'https://askimo.ai/',
    description:
      'Relaunched the marketing and product experience for Askimo’s Evotalk voice AI platform, aligning every section with enterprise messaging and SEO goals.',
    impact:
      'Built the full React/Next.js + Tailwind stack, API-driven dynamic sections, and responsive/accessible components, improving page engagement and usability.',
    details: [
      'Collaborated directly with AI engineers to surface real-time capabilities, product tiles, and FAQ content backed by CMS data.',
      'Established a reusable design system and component architecture that cut future feature timelines by 30%.',
    ],
  },
  {
    name: 'Tasyay – Educational SaaS Platform (In Development)',
    description:
      'Full-stack initiative delivering student/teacher dashboards, live classes, and role-aware workflows using Next.js, FastAPI, and MongoDB.',
    impact:
      'Currently building modular components for payments, certification, and analytics while hardening CI/CD and observability.',
    details: [
      'Designing API schemas, access rules, and data models that will support multi-tenant deployments.',
      'Integrating Dockerized services with GCP to support preview environments and automated QA.',
    ],
  },
]

const leadership = [
  {
    title: 'Project Coordinator · Technical Events & Hackathons',
    details: [
      'Led a cross-functional student team to plan and deliver college-level tech events, managing schedules, registrations, and judging logistics.',
      'Coached participants on presenting polished demos, improving the quality of shortlisted projects.',
    ],
  },
]

const App = () => {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero__content">
          <p className="eyebrow">Full Stack Developer</p>
          <h1>Sujit Pawar</h1>
          <p className="intro">
            Full-stack data engineer turning ambitious ideas into polished, cloud-ready products.
            I stitch together elegant React/Next.js frontends, resilient FastAPI/Node.js services,
            and automated GCP + Docker pipelines—always with an eye on AI-assisted developer tooling
            and measurable product impact.
          </p>
          <div className="hero__actions">
            <a className="btn primary" href="mailto:sujitpawar2255@gmail.com">
              Contact Me
            </a>
            <a
              className="btn ghost"
              href="https://www.linkedin.com/in/sujitpawar31/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="btn ghost"
              href="https://github.com/pawarssujit"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="hero__panel">
          {heroHighlights.map((item) => (
            <article key={item.label} className="stat-card">
              <p className="stat-card__value">{item.value}</p>
              <p className="stat-card__label">{item.label}</p>
            </article>
          ))}
          <article className="stat-card">
            <p className="stat-card__value">Pune, India</p>
            <p className="stat-card__label">Open to remote & onsite</p>
          </article>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="section__header">
            <p className="eyebrow">Capabilities</p>
            <h2>Key Competencies</h2>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section__header">
            <p className="eyebrow">Experience</p>
            <h2>Professional Journey</h2>
          </div>
          <div className="timeline">
            {experiences.map((exp) => (
              <article key={exp.company} className="timeline__card">
                <div className="timeline__header">
                  <div>
                    <h3>{exp.role}</h3>
                    <p className="muted">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <p className="muted">{exp.period}</p>
                </div>
                <ul>
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section__header">
            <p className="eyebrow">Projects</p>
            <h2>Featured Work</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.name} className="project-card">
                <div className="project-card__header">
                  <h3>{project.name}</h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                      View
                    </a>
                  )}
                </div>
                <p>{project.description}</p>
                <p className="muted">{project.impact}</p>
                {project.details && (
                  <ul className="project-list">
                    {project.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section__header">
            <p className="eyebrow">Education</p>
            <h2>Academic Background</h2>
          </div>
          <div className="education-card">
            <div>
              <h3>Singhad College of Engineering, Pune</h3>
              <p className="muted">Bachelor of Engineering · 2021 – 2024</p>
            </div>
            <p>
              Built a strong foundation in software engineering, data
              structures, and cloud-ready architectures while collaborating on
              agile product teams and hackathon projects.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section__header">
            <p className="eyebrow">Leadership</p>
            <h2>Technical Leadership & Community</h2>
          </div>
          <div className="timeline">
            {leadership.map((item) => (
              <article key={item.title} className="timeline__card">
                <h3>{item.title}</h3>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Let’s build something impactful together.</p>
        <div className="footer__links">
          <a href="mailto:sujitpawar2255@gmail.com">sujitpawar2255@gmail.com</a>
          <a href="tel:+917218745031">+91 72187 45031</a>
          <a href="https://github.com/pawarssujit" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sujitpawar31/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
