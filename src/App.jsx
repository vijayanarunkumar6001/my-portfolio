import "./App.css";
import { FaLinkedin, FaWhatsapp, FaGithub, FaPhoneAlt } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import resumeFile from "./assets/Arun_Java_Developer_Resume.pdf";
import { useState, useEffect, useRef } from "react";
import { galleryImages } from "./gallery";
import { getIconFile } from "./icons";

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
    <div className="skill">
      <div className="skill-icon-container">
        {customImg ? (
          <img
            src={customImg}
            alt={name}
            style={{
              transform: `scale(${zoom})`,
            }}
          />
        ) : icon ? (
          <i
            className={icon}
            style={{ fontSize: 40 }}
          ></i>
        ) : (
          <span
            style={{
              fontWeight: 700,
              color: "#0f172a",
              fontSize: 24,
            }}
          >
            {name[0]}
          </span>
        )}
      </div>

      <span>{name}</span>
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
                <SkillItem
                  name={item}
                  key={item}
                />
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
function Gallery() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const delayRef = useRef(3500); // wait before the next automatic slide
  const total = galleryImages.length;

  useEffect(() => {
    if (paused || total < 2) return;
    const wait = delayRef.current;
    delayRef.current = 3500; // back to the normal speed after this wait
    const id = setTimeout(() => setActive((a) => (a + 1) % total), wait);
    return () => clearTimeout(id);
  }, [active, paused, total]);

  if (total === 0) return null;

  // manual actions: change slide and give extra time before auto-play resumes
  const goTo = (i) => {
    delayRef.current = 7000;
    setActive(i);
  };
  const next = () => goTo((active + 1) % total);
  const prev = () => goTo((active - 1 + total) % total);

  return (
    <section id="gallery">
      <h2>Beyond the Code</h2>
      <p className="muted">Moments with the people I worked with.</p>

      <div
        className="stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {galleryImages.map((item, i) => {
          let offset = i - active;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const abs = Math.abs(offset);

          return (
            <figure
              key={item.id}
              className={`slide ${abs === 0 ? "active" : ""}`}
              onClick={() => goTo(i)}
              style={{
                transform: `translateX(calc(${offset} * var(--shift))) translateZ(${-abs * 120}px) rotateY(${offset * -35}deg) scale(${1 - abs * 0.1})`,
                zIndex: 10 - abs,
                opacity: abs > 2 ? 0 : 1 - abs * 0.2,
                filter: abs === 0 ? "none" : "brightness(0.5) blur(1px)",
                pointerEvents: abs > 2 ? "none" : "auto",
              }}
            >
              <img src={item.src} alt="Team moment" />
            </figure>
          );
        })}
      </div>

      <div className="gallery-controls">
        <button onClick={prev} aria-label="Previous photo">‹</button>
        <div className="dots">
          {galleryImages.map((item, i) => (
            <span
              key={item.id}
              className={i === active ? "dot on" : "dot"}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button onClick={next} aria-label="Next photo">›</button>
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
  const links = [
    {
      name: "Call",
      icon: <FaPhoneAlt />,
      color: "#38bdf8",
      href: `tel:${profile.phone}`,      
      external: false,
    },
    {
      name: "Gmail",
      icon: <SiGmail />,
      color: "#EA4335",
      href: `mailto:${profile.email}`,      
      external: false,
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      color: "#0A66C2",
      href: profile.linkedin,      
      external: true,
    },
    profile.whatsapp && {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      color: "#25D366",
      href: `https://wa.me/${profile.whatsapp}`,      
      external: true,
    },
    profile.github && {
      name: "GitHub",
      icon: <FaGithub />,
      color: "#f1f5f9",
      href: profile.github,
      text: "See my code",
      external: true,
    },
  ].filter(Boolean);

  return (
    <section id="contact">
      <h2>Contact</h2>
      <p className="muted">Open to Java backend opportunities in Bengaluru and Chennai.</p>
      <div className="contact-grid">
        {links.map((l) => (
          <a
            className="contact-card"
            key={l.name}
            href={l.href}
            {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <span className="contact-icon" style={{ color: l.color }}>{l.icon}</span>
            <span>
              <strong>{l.name}</strong>
              <small>{l.text}</small>
            </span>
          </a>
        ))}
      </div>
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
        <Gallery />
        <Education />
        <Contact />
      </main>
    </>
  );
}