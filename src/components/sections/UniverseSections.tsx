"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Sparkles, Cpu, Network, Workflow, Bot, GitBranch } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.7 } };

export function Hero({ children }: { children: React.ReactNode }) {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-canvas">{children}</div>
      <div className="hero-grid" />
      <motion.div className="hero-content" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.15 }}>
        <div className="availability"><span /> AVAILABLE FOR OPPORTUNITIES</div>
        <p className="eyebrow">FULL-STACK SOFTWARE ENGINEER</p>
        <h1>BUILDING THE<br /><em>DIGITAL FUTURE.</em></h1>
        <p className="hero-description">I&apos;m Nilanchal Patra — Full-Stack Software Engineer, building scalable applications, intelligent systems, and immersive digital experiences.</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}>Explore My Universe <ArrowUpRight size={17} /></button>
          <button className="secondary-button" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>View My Projects</button>
        </div>
        <a className="resume-link" href={profile.resumeUrl} download><Download size={15} /> Download Resume</a>
      </motion.div>
      <button className="scroll-cue" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} aria-label="Scroll to about"><span>SCROLL</span><ArrowDown size={16} /></button>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about section-shell">
      <motion.div {...reveal} className="section-heading">
        <p>01 / DIGITAL IDENTITY</p>
        <h2>THE ENGINEER<br /><em>BEHIND THE UNIVERSE</em></h2>
      </motion.div>
      <div className="about-layout">
        <motion.div {...reveal} className="identity-visual">
          <div className="identity-rings"><div /><div /><div /></div>
          <div className="profile-frame">
            <img src={profile.image} alt={`Portrait of ${profile.name}`} />
            <div className="profile-scan" />
          </div>
          <div className="identity-label"><span>ACTIVE</span><strong>NP.SYS</strong></div>
        </motion.div>
        <motion.div {...reveal} className="identity-copy">
          <p className="role-label">{profile.role}</p>
          <h3>{profile.name}</h3>
          <p>{profile.description}</p>
          <div className="identity-meta"><span>LOCATION<br /><strong>{profile.location}</strong></span><span>EXPERIENCE<br /><strong>{profile.experience}</strong></span></div>
        </motion.div>
      </div>
      <div className="stats-grid">
        {profile.stats.map((stat) => (
          <motion.div {...reveal} className="stat" key={stat.label}>
            <strong>{stat.value}<i>{stat.suffix}</i></strong><span>{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  const [selected, setSelected] = useState(skills[0]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [paused, setPaused] = useState(false);
  const categories = ["All", "Frontend", "Backend", "Database", "Other", "AI"];
  const visibleSkills = activeCategory === "All" ? skills : skills.filter((skill) => skill.category === activeCategory);

  useEffect(() => {
    if (!visibleSkills.length) return;
    setSelected(visibleSkills[0]);
  }, [activeCategory]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSelected((current) => {
        const currentIndex = visibleSkills.findIndex((skill) => skill.name === current.name);
        const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % visibleSkills.length : 0;
        return visibleSkills[nextIndex];
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, activeCategory, visibleSkills.length]);
  return (
    <section id="skills" className="skills section-shell">
      <motion.div {...reveal} className="section-heading">
        <p>02 / TECHNOLOGY GALAXY</p><h2>SKILLS IN<br /><em>ORBIT</em></h2>
      </motion.div>
      <div className="galaxy-controls" role="group" aria-label="Filter technologies">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="galaxy-layout">
        <motion.div
          {...reveal}
          className="galaxy"
          aria-label="Interactive technology galaxy"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="galaxy-atmosphere" />
          <div className="orbit-ring ring-main" />
          <div className="galaxy-core"><span>STACK</span><small>{visibleSkills.length} SYSTEMS</small></div>
          <motion.div
            key={activeCategory}
            className="circular-skills"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
          >
            {visibleSkills.map((skill, index) => {
              const angle = (360 / visibleSkills.length) * index - 90;
              const radians = (angle * Math.PI) / 180;
              const left = 50 + 50 * Math.cos(radians);
              const top = 50 + 50 * Math.sin(radians);
              return (
                <button
                  className={`planet ${selected.name === skill.name ? "selected" : ""}`}
                  key={skill.name}
                  style={{
                    "--planet": skill.color,
                    left: `${left}%`,
                    top: `${top}%`,
                  } as React.CSSProperties}
                  onMouseEnter={() => setSelected(skill)}
                  onFocus={() => setSelected(skill)}
                  onClick={() => setSelected(skill)}
                  title={skill.name}
                  aria-label={`View ${skill.name} expertise`}
                >
                  <img src={`/icons/${skill.icon}.svg`} alt="" />
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>
        <motion.div
          {...reveal}
          className="skill-panel"
          key={selected.name}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="skill-panel-head">
            <div className="skill-panel-icon" style={{ "--skill-color": selected.color } as React.CSSProperties}>
              <img src={`/icons/${selected.icon}.svg`} alt="" />
            </div>
            <div><p>{selected.category} / TECHNOLOGY</p><h3>{selected.name}</h3></div>
          </div>
          <span>{selected.description}</span>
          <div className="skill-experience">
            <span>HANDS-ON EXPERIENCE</span>
            <strong>{selected.years === null ? "Not specified" : `${selected.years}+ ${selected.years === 1 ? "year" : "years"}`}</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="experience section-shell">
      <motion.div {...reveal} className="section-heading">
        <p>03 / DEVELOPER JOURNEY</p><h2>THE PATH<br /><em>FORWARD</em></h2>
      </motion.div>
      {experiences.length ? (
        <div className="timeline">
          {experiences.map((item, index) => (
            <motion.article {...reveal} className="timeline-node" key={`${item.company}-${index}`}>
              <div className="node-index">0{index + 1}</div>
              <div className="timeline-content">
                <motion.p
                  className="timeline-duration"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  {item.duration}
                </motion.p>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <ul>{item.responsibilities.map((point, pointIndex) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: pointIndex * 0.08 }}
                  >
                    {point}
                  </motion.li>
                ))}</ul>
                <div className="timeline-stack" aria-label={`Technologies used at ${item.company}`}>
                  <span className="timeline-stack-label">PROJECT TECHNOLOGY</span>
                  <div className="tech-tags tech-tags-icons">
                    {item.technologies.map((tech, techIndex) => {
                      const skill = skills.find((itemSkill) => itemSkill.name === tech);
                      return (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, y: 8, scale: 0.92 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: techIndex * 0.07 }}
                          title={tech}
                        >
                          {skill?.icon && <img src={`/icons/${skill.icon}.svg`} alt="" />}
                          <b>{tech}</b>
                        </motion.span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <motion.div {...reveal} className="empty-portal"><div className="portal-orb" /><p>CAREER MILESTONES WILL APPEAR HERE</p><span>Experience data is ready to be connected in <code>src/data/experience.ts</code>.</span></motion.div>
      )}
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="projects section-shell">
      <motion.div {...reveal} className="section-heading">
        <p>04 / DIGITAL CREATIONS</p><h2>SELECTED<br /><em>PROJECTS</em></h2>
      </motion.div>
      {projects.length ? (
        <div className="project-grid">{projects.map((project, index) => (
          <motion.article {...reveal} className="project-card" key={project.title}>
            <div className="project-screen" style={{ "--accent": project.accent } as React.CSSProperties}><span>0{index + 1}</span><div className="screen-line" /></div>
            <p>{project.description}</p><h3>{project.title}</h3><div className="tech-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="project-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live <ArrowUpRight size={14} /></a>} {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><GitBranch size={14} /> Code</a>}</div>
          </motion.article>
        ))}</div>
      ) : (
        <motion.div {...reveal} className="empty-portal project-empty"><div className="hologram-screen"><span>PROJECT</span><div /></div><p>DIGITAL CREATIONS COMING INTO VIEW</p><span>Project data is ready to be connected in <code>src/data/projects.ts</code>.</span></motion.div>
      )}
    </section>
  );
}

export function AiLab() {
  const nodes = [
    { name: "AI Applications", icon: Cpu },
    { name: "LLM Integration", icon: Network },
    { name: "AI Agents", icon: Bot },
    { name: "Automation", icon: Workflow },
  ];
  const [selected, setSelected] = useState(nodes[0].name);
  return (
    <section id="ai-lab" className="ai-lab section-shell">
      <motion.div {...reveal} className="section-heading"><p>05 / INTELLIGENT SYSTEMS</p><h2>AI<br /><em>LAB</em></h2></motion.div>
      <div className="lab-layout">
        <motion.div {...reveal} className="ai-core-space">
          <div className="ai-radar" /><div className="ai-core"><Sparkles /><span>AI</span></div>
          {nodes.map((node, index) => {
            const Icon = node.icon;
            return <button key={node.name} onClick={() => setSelected(node.name)} className={`ai-node node-${index + 1}`}><Icon size={18} /><span>{node.name}</span></button>;
          })}
        </motion.div>
        <motion.div {...reveal} className="lab-panel"><p>ACTIVE MODULE</p><h3>{selected}</h3><span>Designing practical intelligent capabilities for scalable digital products.</span><div className="data-stream">{[1,2,3,4,5].map((line) => <i key={line} />)}</div></motion.div>
      </div>
    </section>
  );
}
