import "./App.css";
import resumeFile from "./assets/Arun_Java_Developer_Resume.pdf";
import {
  profile,
  skillGroups,
  iconMap,
  customIconFiles,
  iconZoom,
  experience,
  achievements,
  projects,
  education,
} from "./data";
import { getIconFile } from "./icons";

function Hero() {
  return (
    <section className="hero">
      <h1>Hi, I'm {profile.name}</h1>
      <h2>{profile.title}</h2>
      <p>{profile.intro}</p>
      <p className="muted">📍 {profile.location}</p>
      <div className="actions">
        <a className="btn" href="#contact">Contact me</a>
        <a className="btn outline" href={resumeFile} download="Arun_Java_Developer_Resume.pdf">
          Download Resume
        </a>
      </div>
    </section>
  );
}

function SkillItem({ name }) {
  const fileName = customIconFiles[name];
  const customImg = fileName ? getIconFile(fileName) : null;
  const icon = iconMap[name];
  const zoom = iconZoom[name] || 1;

  return (
    <div style={{ width: 96, textAlign: "center" }}>
      <div
        style={{
          width: 68,
          height: 68,
          margin: "0 auto 6px",
          background: "#f1f5f9",
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {customImg ? (
          <img
            src={customImg}
            alt={name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              padding: 4,
              transform: `scale(${zoom})`,
            }}
          />
        ) : icon ? (
          <i className={icon} style={{ fontSize: 40 }}></i>
        ) : (
          <span style={{ fontWeight: 700, color: "#0f172a", fontSize: 24 }}>
            {name[0]}
          </span>
        )}
      </div>
      <span style={{ fontSize: "0.8rem", color: "#cbd5e1" }}>{name}</span>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills-scroll">
        {skillGroups.map((g) => (
          <div className="skill-group" key={g.group}>
            <h3>{g.group}</h3>
            <div className="skill-list">
              {g.items.map((item) => (
                <SkillItem name={item} key={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map((job) => (
        <div className="card" key={job.company}>
          <h3>{job.role}</h3>
          <p className="muted">{job.company} · {job.period}</p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements">
      <h2>Achievements</h2>
      <div className="card">
        <ul>
          {achievements.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ title, description, tech, link }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">
        {tech.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>
      {link && (
        <a href={link} target="_blank" rel="noreferrer">View on GitHub →</a>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <div className="card">
        <h3>{education.degree}</h3>
        <p>{education.college}</p>
        <p className="muted">{education.year} · {education.score}</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>
        Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        {profile.github && (
          <>
            {" · "}
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </>
        )}
      </p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <nav>
        <div className="brand">
          <img className="avatar" src="/profile.jpg" alt={profile.name} />
          <strong>{profile.name}</strong>
        </div>
        <div className="nav-links">
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Achievements />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}