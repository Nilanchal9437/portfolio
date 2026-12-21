"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Sparkles,
  Cpu,
  Network,
  Workflow,
  Bot,
  GitBranch,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Experience, Project, Skill } from "@/types";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7 },
};

export function Hero({ children }: { children: React.ReactNode }) {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-canvas">{children}</div>
      <div className="hero-grid" />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.15 }}
      >
        <div className="availability">
          <span /> AVAILABLE FOR OPPORTUNITIES
        </div>
        <p className="eyebrow">FULL STACK DEVELOPER · NEXT.JS · MERN</p>
        <h1>
          BUILDING THE
          <br />
          <em>DIGITAL FUTURE.</em>
        </h1>
        <p className="hero-description">
          I&apos;m {profile.name} — a Full Stack Developer with{" "}
          {profile.experience} of experience building scalable MERN and Next.js
          applications, cloud-ready systems, and AI-powered digital experiences.
        </p>
        <div className="hero-actions">
          <button
            className="primary-button"
            onClick={() =>
              document
                .getElementById("skills")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore My Universe <ArrowUpRight size={17} />
          </button>
          <button
            className="secondary-button"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View My Projects
          </button>
        </div>
      </motion.div>
      <button
        className="scroll-cue"
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        aria-label="Scroll to about"
      >
        <span>SCROLL</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}

type CodeToken = [string, string];

function buildAboutCode(): CodeToken[][] {
  const wrap = (text: string, width: number) => {
    const lines: string[] = [];
    let line = "";
    text.split(" ").forEach((word) => {
      if (line && `${line} ${word}`.length > width) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    });
    if (line) lines.push(line);
    return lines;
  };
  const summary = wrap(profile.description, 46);
  return [
    [["c-c", "// about.ts"]],
    [
      ["c-k", "import"],
      ["", " { passion } "],
      ["c-k", "from"],
      ["c-s", ' "@/life"'],
      ["", ";"],
    ],
    [],
    [
      ["c-k", "export const"],
      ["c-v", " developer"],
      ["", " = {"],
    ],
    [
      ["", "  name: "],
      ["c-s", `"${profile.name}"`],
      ["", ","],
    ],
    [
      ["", "  role: "],
      ["c-s", `"${profile.role}"`],
      ["", ","],
    ],
    [
      ["", "  location: "],
      ["c-s", `"${profile.location}"`],
      ["", ","],
    ],
    [
      ["", "  focus: ["],
      ["c-s", '"Web Apps"'],
      ["", ", "],
      ["c-s", '"APIs"'],
      ["", ", "],
      ["c-s", '"AI"'],
      ["", "],"],
    ],
    [["", "  summary:"]],
    ...summary.map((text, index): CodeToken[] => [
      ["c-s", `    "${text}${index === summary.length - 1 ? '"' : ' " +'}`],
    ]),
    [
      ["", "  mission: "],
      ["c-s", `"${profile.tagline}"`],
      ["", ","],
    ],
    [
      ["", "  available: "],
      ["c-b", "true"],
      ["", ","],
    ],
    [["", "};"]],
    [],
    [
      ["c-v", "developer"],
      ["", "."],
      ["c-f", "build"],
      ["", "();"],
    ],
  ];
}

const aboutCode = buildAboutCode();
const aboutSegments = aboutCode.flatMap((line, lineIndex) => [
  ...line,
  ["", lineIndex === aboutCode.length - 1 ? "" : "\n"] as CodeToken,
]);
const aboutLength = aboutSegments.reduce(
  (sum, [, text]) => sum + text.length,
  0,
);

const ABOUT_INTRO = 0.1;
const ABOUT_TYPING_END = 0.62;

function AboutStatRow({
  stat,
  index,
  progress,
}: {
  stat: (typeof profile.stats)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const from = 0.7 + index * 0.05;
  const to = from + 0.1;
  const opacity = useTransform(progress, [from, from + 0.04], [0, 1]);
  const x = useTransform(progress, [from, from + 0.04], [-20, 0]);
  const count = useTransform(progress, [from, to], [0, stat.value]);
  const rounded = useTransform(count, (value) => Math.round(value));
  return (
    <motion.li style={{ opacity, x }}>
      <span>
        <i>&gt;</i> {stat.label.toLowerCase().replace(/ /g, "_")}
      </span>
      <strong>
        <motion.b>{rounded}</motion.b>
        {stat.suffix}
      </strong>
    </motion.li>
  );
}

function AboutDeveloper() {
  const ref = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLPreElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const segmentRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const typedRef = useRef(-1);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const renderTyped = (value: number) => {
    const typed = Math.round(
      Math.min(
        1,
        Math.max(0, (value - ABOUT_INTRO) / (ABOUT_TYPING_END - ABOUT_INTRO)),
      ) * aboutLength,
    );
    if (typed === typedRef.current) return;
    typedRef.current = typed;
    let offset = 0;
    aboutSegments.forEach(([, text], index) => {
      const node = segmentRefs.current[index];
      const visible = text.slice(0, Math.max(0, typed - offset));
      if (node && node.textContent !== visible) node.textContent = visible;
      offset += text.length;
    });
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  };
  useMotionValueEvent(scrollYProgress, "change", renderTyped);
  useEffect(() => renderTyped(scrollYProgress.get()), [scrollYProgress]);

  const intro = [0, ABOUT_INTRO];
  const editorZ = useTransform(scrollYProgress, intro, [-900, 0]);
  const editorOpacity = useTransform(
    scrollYProgress,
    [0, ABOUT_INTRO * 0.7],
    [0, 1],
  );
  const editorRotateY = useTransform(
    scrollYProgress,
    [0, ABOUT_INTRO, 1],
    [-38, -12, -4],
  );
  const editorRotateX = useTransform(
    scrollYProgress,
    [0, ABOUT_INTRO, 1],
    [18, 6, 2],
  );
  const cardRotateY = useTransform(
    scrollYProgress,
    [0.5, 0.66, 1],
    [80, 14, 8],
  );
  const cardOpacity = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);
  const cardScale = useTransform(scrollYProgress, [0.5, 0.66], [0.7, 1]);
  const termOpacity = useTransform(scrollYProgress, [0.64, 0.7], [0, 1]);
  const termRotateY = useTransform(scrollYProgress, [0.64, 0.72], [-50, 8]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="about-scroll" style={{ height: "380vh" }}>
      <div className="about-stage">
        <div className="about-light" aria-hidden />
        <div className="about-grid">
          <motion.div
            className="dev-editor"
            style={{
              z: editorZ,
              opacity: editorOpacity,
              rotateY: editorRotateY,
              rotateX: editorRotateX,
            }}
          >
            <div className="dev-titlebar">
              <i />
              <i />
              <i />
              <span>about.ts — portfolio</span>
            </div>
            <div className="dev-tabs">
              <span>about.ts</span>
              <span>skills.ts</span>
              <span>projects.ts</span>
            </div>
            <div className="dev-scroller" ref={scrollerRef}>
              <pre className="dev-gutter" aria-hidden>
                {aboutCode.map((_, index) => index + 1).join("\n")}
              </pre>
              <pre
                className="dev-code"
                ref={codeRef}
                aria-label={profile.description}
              >
                {aboutSegments.map(([className], index) => (
                  <span
                    key={index}
                    className={className}
                    ref={(node) => {
                      segmentRefs.current[index] = node;
                    }}
                  />
                ))}
                <i className="dev-caret" />
              </pre>
            </div>
          </motion.div>
          <div className="dev-side">
            <motion.div
              className="dev-card"
              style={{
                rotateY: cardRotateY,
                opacity: cardOpacity,
                scale: cardScale,
              }}
            >
              <div className="dev-card-photo">
                <img src={profile.image} alt={`Portrait of ${profile.name}`} />
                <div className="profile-scan" />
              </div>
              <div>
                <p>{profile.role.toUpperCase()}</p>
                <h3>{profile.name}</h3>
                <span>
                  {profile.location} · {profile.experience}
                </span>
              </div>
            </motion.div>
            <motion.div
              className="dev-terminal"
              style={{ opacity: termOpacity, rotateY: termRotateY }}
            >
              <p>$ node stats.js</p>
              <ul>
                {profile.stats.map((stat, index) => (
                  <AboutStatRow
                    key={stat.label}
                    stat={stat}
                    index={index}
                    progress={scrollYProgress}
                  />
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
        <div className="about-progress" aria-hidden>
          <span>SCROLL TO COMPILE MY PROFILE</span>
          <div>
            <motion.i style={{ scaleX: barScale }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about">
      <div className="about section-shell about-intro">
        <motion.div {...reveal} className="section-heading">
          <p>01 / DIGITAL IDENTITY</p>
          <h2>
            THE ENGINEER
            <br />
            <em>BEHIND THE UNIVERSE</em>
          </h2>
        </motion.div>
      </div>
      <AboutDeveloper />
    </section>
  );
}

const TOWER_INTRO = 0.06;
const TOWER_END = 0.94;
const TOWER_SPIN = 2400;
const towerFloors = ["Frontend", "Backend", "Database", "Other", "AI"]
  .map((category) => ({
    category,
    items: skills.filter((skill) => skill.category === category),
  }))
  .filter((floor) => floor.items.length > 0);
const towerClamp = (value: number) => Math.min(1, Math.max(0, value));
const towerDirection = (floor: number) => (floor % 2 === 0 ? 1 : -1);
const towerAngle = (value: number) =>
  ((((value + 180) % 360) + 360) % 360) - 180;

function towerState(progress: number) {
  const floorFloat =
    towerClamp((progress - TOWER_INTRO) / (TOWER_END - TOWER_INTRO)) *
    (towerFloors.length - 1);
  const floor = Math.round(floorFloat);
  const rotation = towerDirection(floor) * progress * TOWER_SPIN;
  const items = towerFloors[floor].items;
  let front = 0;
  let best = Infinity;
  items.forEach((_, index) => {
    const distance = Math.abs(
      towerAngle((index * 360) / items.length + rotation),
    );
    if (distance < best) {
      best = distance;
      front = index;
    }
  });
  return { floor, front };
}

function TowerFloor({
  floor,
  index,
  progress,
  floorFloat,
}: {
  floor: (typeof towerFloors)[number];
  index: number;
  progress: MotionValue<number>;
  floorFloat: MotionValue<number>;
}) {
  const rotateY = useTransform(
    progress,
    [0, 1],
    [0, towerDirection(index) * TOWER_SPIN],
  );
  const opacity = useTransform(
    floorFloat,
    (value) => 1 - 0.78 * Math.min(1, Math.abs(value - index)),
  );
  const scale = useTransform(
    floorFloat,
    (value) => 1 - 0.12 * Math.min(1, Math.abs(value - index)),
  );
  const count = floor.items.length;

  return (
    <div className="tw-floor" style={{ "--k": index } as React.CSSProperties}>
      <motion.div
        className="tw-ring"
        style={
          {
            rotateY,
            scale,
            "--spin": rotateY,
            "--dim": opacity,
          } as React.ComponentProps<typeof motion.div>["style"]
        }
      >
        <i className="tw-disc" aria-hidden />
        {floor.items.map((skill: Skill, chipIndex: number) => (
          <div
            className="tw-chip"
            key={skill.name}
            style={
              {
                "--a": (chipIndex * 360) / count,
                "--skill-color": skill.color,
              } as React.CSSProperties
            }
          >
            <span>
              <img src={`/icons/${skill.icon}.svg`} alt="" />
            </span>
            <b>{skill.name}</b>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function TowerHud({ progress }: { progress: MotionValue<number> }) {
  const [state, setState] = useState(() => towerState(0));
  useMotionValueEvent(progress, "change", (value) => {
    const next = towerState(value);
    setState((current) =>
      current.floor === next.floor && current.front === next.front
        ? current
        : next,
    );
  });
  const floor = towerFloors[state.floor];
  const skill = floor.items[state.front] ?? floor.items[0];
  const average = Math.round(
    floor.items.reduce((sum, item) => sum + item.level, 0) / floor.items.length,
  );

  return (
    <div
      className="tw-hud"
      style={{ "--skill-color": skill.color } as React.CSSProperties}
    >
      <p className="tw-floor-label">
        FLOOR {String(state.floor + 1).padStart(2, "0")} /{" "}
        {String(towerFloors.length).padStart(2, "0")}
      </p>
      <h3>{floor.category}</h3>
      <p className="tw-floor-meta">
        {floor.items.length} TECHNOLOGIES · {average}% AVG PROFICIENCY
      </p>
      <ol className="tw-floor-list">
        {towerFloors.map((item, index) => (
          <li
            key={item.category}
            className={index === state.floor ? "active" : ""}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.category}
          </li>
        ))}
      </ol>
      <div className="tw-feature" key={skill.name}>
        <div className="tw-feature-head">
          <span>
            <img src={`/icons/${skill.icon}.svg`} alt="" />
          </span>
          <div>
            <small>IN FOCUS</small>
            <strong>{skill.name}</strong>
          </div>
        </div>
        <p>{skill.description}</p>
        <div className="tw-feature-stats">
          <div>
            <small>PROFICIENCY</small>
            <div className="tw-bar">
              <i style={{ width: `${skill.level}%` }} />
            </div>
            <b>{skill.level}%</b>
          </div>
          <div>
            <small>EXPERIENCE</small>
            <b>
              {skill.years === null
                ? "—"
                : `${skill.years}+ ${skill.years === 1 ? "yr" : "yrs"}`}
            </b>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const floorFloat = useTransform(
    scrollYProgress,
    [TOWER_INTRO, TOWER_END],
    [0, towerFloors.length - 1],
    { clamp: true },
  );
  const intro = [0, TOWER_INTRO];
  const sceneZ = useTransform(scrollYProgress, intro, [-1600, 0]);
  const sceneOpacity = useTransform(
    scrollYProgress,
    [0, TOWER_INTRO * 0.7],
    [0, 1],
  );
  const sceneTilt = useTransform(
    scrollYProgress,
    [0, TOWER_INTRO, 1],
    [-50, -14, -20],
  );
  const towerY = useTransform(
    floorFloat,
    (value) => `calc(var(--gap) * ${value})`,
  );
  const axisGlow = useTransform(scrollYProgress, [0, 1], [0.35, 0.9]);
  const barScale = useTransform(
    scrollYProgress,
    [TOWER_INTRO, TOWER_END],
    [0, 1],
  );

  return (
    <div
      ref={ref}
      className="tw-scroll"
      style={{ height: `${towerFloors.length * 120 + 160}vh` }}
    >
      <div className="tw-stage">
        <div className="tw-light" aria-hidden />
        <div className="tw-layout">
          <TowerHud progress={scrollYProgress} />
          <motion.div className="tw-view" style={{ opacity: sceneOpacity }}>
            <motion.div
              className="tw-scene"
              style={{ z: sceneZ, rotateX: sceneTilt }}
            >
              <motion.div className="tw-tower" style={{ y: towerY }}>
                <motion.i
                  className="tw-axis"
                  style={{ opacity: axisGlow }}
                  aria-hidden
                />
                {towerFloors.map((floor, index) => (
                  <TowerFloor
                    key={floor.category}
                    floor={floor}
                    index={index}
                    progress={scrollYProgress}
                    floorFloat={floorFloat}
                  />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        <div className="tw-progress" aria-hidden>
          <span>SCROLL TO CLIMB THE TECH TOWER</span>
          <div>
            <motion.i style={{ scaleX: barScale }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  const [selected, setSelected] = useState(skills[0]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [paused, setPaused] = useState(false);
  const categories = ["All", "Frontend", "Backend", "Database", "Other", "AI"];
  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  useEffect(() => {
    if (!visibleSkills.length) return;
    setSelected(visibleSkills[0]);
  }, [activeCategory]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSelected((current) => {
        const currentIndex = visibleSkills.findIndex(
          (skill) => skill.name === current.name,
        );
        const nextIndex =
          currentIndex >= 0 ? (currentIndex + 1) % visibleSkills.length : 0;
        return visibleSkills[nextIndex];
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, activeCategory, visibleSkills.length]);
  return (
    <>
      <section id="skills">
        <div className="skills section-shell">
          <motion.div {...reveal} className="section-heading">
            <p>02 / TECHNOLOGY GALAXY</p>
            <h2>
              SKILLS IN
              <br />
              <em>ORBIT</em>
            </h2>
          </motion.div>
          <div
            className="galaxy-controls"
            role="group"
            aria-label="Filter technologies"
          >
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
              <div className="galaxy-core">
                <span>STACK</span>
                <small>{visibleSkills.length} SYSTEMS</small>
              </div>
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
                      style={
                        {
                          "--planet": skill.color,
                          left: `${left}%`,
                          top: `${top}%`,
                        } as React.CSSProperties
                      }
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
                <div
                  className="skill-panel-icon"
                  style={
                    { "--skill-color": selected.color } as React.CSSProperties
                  }
                >
                  <img src={`/icons/${selected.icon}.svg`} alt="" />
                </div>
                <div>
                  <p>{selected.category} / TECHNOLOGY</p>
                  <h3>{selected.name}</h3>
                </div>
              </div>
              <span>{selected.description}</span>
              <div className="skill-experience">
                <span>HANDS-ON EXPERIENCE</span>
                <strong>
                  {selected.years === null
                    ? "Not specified"
                    : `${selected.years}+ ${selected.years === 1 ? "year" : "years"}`}
                </strong>
              </div>
            </motion.div>
          </div>
        </div>
        <SkillShowcase />
      </section>
    </>
  );
}

const EXPERIENCE_INTRO = 0.14;

function ExperienceEntry({
  item,
  index,
  total,
  progress,
}: {
  item: Experience;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = (1 - EXPERIENCE_INTRO) / total;
  const start = EXPERIENCE_INTRO + index * seg;
  const last = index === total - 1;
  const inputs = [
    start,
    start + seg * 0.3,
    start + seg * 0.78,
    Math.min(1, start + seg),
  ];
  const pick = <T,>(enter: T, rest: T, exit: T): T[] => [
    enter,
    rest,
    rest,
    last ? rest : exit,
  ];
  const x = useTransform(progress, inputs, pick("105%", "0%", "-105%"));
  const rotateY = useTransform(progress, inputs, pick(-28, 0, 28));
  const opacity = useTransform(progress, inputs, pick(0, 1, 0));
  const visibility = useTransform(opacity, (value) =>
    value > 0.01 ? "visible" : "hidden",
  );
  const stackOpacity = useTransform(
    progress,
    [start + seg * 0.3, start + seg * 0.5],
    [0, 1],
  );
  const stackY = useTransform(
    progress,
    [start + seg * 0.3, start + seg * 0.5],
    [14, 0],
  );

  return (
    <motion.article
      className="office-entry"
      style={{ x, rotateY, opacity, visibility }}
      aria-label={`${item.role} at ${item.company}`}
    >
      <p className="office-entry-duration">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}{" "}
        — {item.duration}
      </p>
      <h3>{item.role}</h3>
      <h4>{item.company}</h4>
      <ul>
        {item.responsibilities.map((point, pointIndex) => (
          <ExperienceLine
            key={point}
            progress={progress}
            from={
              start +
              seg * (0.15 + (0.35 * pointIndex) / item.responsibilities.length)
            }
            to={
              start +
              seg * (0.3 + (0.35 * pointIndex) / item.responsibilities.length)
            }
          >
            {point}
          </ExperienceLine>
        ))}
      </ul>
      <motion.div
        className="office-entry-stack"
        style={{ opacity: stackOpacity, y: stackY }}
        aria-label={`Technologies used at ${item.company}`}
      >
        <span>PROJECT TECHNOLOGY</span>
        <div className="tech-tags tech-tags-icons">
          {item.technologies.map((tech) => {
            const skill = skills.find((itemSkill) => itemSkill.name === tech);
            return (
              <span key={tech} title={tech}>
                {skill?.icon && <img src={`/icons/${skill.icon}.svg`} alt="" />}
                <b>{tech}</b>
              </span>
            );
          })}
        </div>
      </motion.div>
    </motion.article>
  );
}

function ExperienceLine({
  progress,
  from,
  to,
  children,
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, [from, to], [0, 1]);
  const x = useTransform(progress, [from, to], [28, 0]);
  return <motion.li style={{ opacity, x }}>{children}</motion.li>;
}

function ExperienceTab({
  item,
  index,
  total,
  progress,
}: {
  item: Experience;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = (1 - EXPERIENCE_INTRO) / total;
  const start = EXPERIENCE_INTRO + index * seg;
  const last = index === total - 1;
  const opacity = useTransform(
    progress,
    [
      start - seg * 0.1,
      start + seg * 0.3,
      start + seg * 0.78,
      Math.min(1, start + seg * 1.05),
    ],
    [0.35, 1, 1, last ? 1 : 0.35],
  );
  return (
    <motion.li style={{ opacity }}>
      <span>{String(index + 1).padStart(2, "0")}</span>
      <div>
        <b>{item.company}</b>
        <small>{item.duration}</small>
      </div>
    </motion.li>
  );
}

function ExperienceOffice() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const total = experiences.length;
  const introRange = [0, EXPERIENCE_INTRO];
  const monitorZ = useTransform(scrollYProgress, introRange, [-1400, 0]);
  const monitorY = useTransform(scrollYProgress, introRange, [160, 0]);
  const monitorRotateX = useTransform(scrollYProgress, introRange, [38, 0]);
  const monitorOpacity = useTransform(
    scrollYProgress,
    [0, EXPERIENCE_INTRO * 0.6],
    [0, 1],
  );
  const sway = useTransform(scrollYProgress, [EXPERIENCE_INTRO, 1], [-5, 5]);
  const screenOn = useTransform(
    scrollYProgress,
    [EXPERIENCE_INTRO * 0.5, EXPERIENCE_INTRO],
    [0, 1],
  );
  const barScale = useTransform(scrollYProgress, [EXPERIENCE_INTRO, 1], [0, 1]);

  return (
    <div
      ref={ref}
      className="office"
      style={{ height: `${total * 95 + 170}vh` }}
    >
      <div className="office-stage">
        <div className="office-light" aria-hidden />
        <motion.div
          className="office-monitor"
          style={{
            z: monitorZ,
            y: monitorY,
            rotateX: monitorRotateX,
            rotateY: sway,
            opacity: monitorOpacity,
          }}
        >
          <div className="office-bezel">
            <div className="office-titlebar">
              <i />
              <i />
              <i />
              <span>~/career/experience.log</span>
            </div>
            <motion.div className="office-screen" style={{ opacity: screenOn }}>
              <ul className="office-tabs">
                {experiences.map((item, index) => (
                  <ExperienceTab
                    key={`${item.company}-${index}`}
                    item={item}
                    index={index}
                    total={total}
                    progress={scrollYProgress}
                  />
                ))}
              </ul>
              <div className="office-view">
                {experiences.map((item, index) => (
                  <ExperienceEntry
                    key={`${item.company}-${index}`}
                    item={item}
                    index={index}
                    total={total}
                    progress={scrollYProgress}
                  />
                ))}
              </div>
              <div className="office-scan" aria-hidden />
            </motion.div>
            <div className="office-statusbar">
              <span>SCROLL TO READ EACH ENTRY</span>
              <div>
                <motion.i style={{ scaleX: barScale }} />
              </div>
            </div>
          </div>
          <div className="office-neck" />
          <div className="office-base" />
        </motion.div>
        <div className="office-desk" aria-hidden />
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience">
      <div className="experience section-shell experience-intro">
        <motion.div {...reveal} className="section-heading">
          <p>03 / DEVELOPER JOURNEY</p>
          <h2>
            THE PATH
            <br />
            <em>FORWARD</em>
          </h2>
        </motion.div>
        {!experiences.length && (
          <motion.div {...reveal} className="empty-portal">
            <div className="portal-orb" />
            <p>CAREER MILESTONES WILL APPEAR HERE</p>
            <span>
              Experience data is ready to be connected in{" "}
              <code>src/data/experience.ts</code>.
            </span>
          </motion.div>
        )}
      </div>
      {experiences.length > 0 && <ExperienceOffice />}
    </section>
  );
}

const BOOK_INTRO = 0.12;

function BookLeftPage({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <div
      className="book-page book-page-left"
      style={{ "--accent": project.accent } as React.CSSProperties}
    >
      <p className="book-chapter">
        CHAPTER {String(index + 1).padStart(2, "0")}{" "}
        <span>/ {String(total).padStart(2, "0")}</span>
      </p>
      <h3>{project.title}</h3>
      <pre className="book-code" aria-hidden>
        <code>
          <span className="c-k">const</span>{" "}
          <span className="c-v">project</span> = {"{"}
          {"\n"}
          {"  "}title: <span className="c-s">&quot;{project.title}&quot;</span>,
          {"\n"}
          {"  "}stack: [{"\n"}
          {project.technologies.map((tech) => (
            <span key={tech}>
              {"    "}
              <span className="c-s">&quot;{tech}&quot;</span>,{"\n"}
            </span>
          ))}
          {"  "}],{"\n"}
          {"  "}status:{" "}
          <span className="c-s">
            &quot;{project.liveUrl ? "live" : "in-progress"}&quot;
          </span>
          ,{"\n"}
          {"}"};
        </code>
      </pre>
      <span className="book-folio">{index * 2 + 2}</span>
    </div>
  );
}

function BookRightPage({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <div
      className="book-page book-page-right"
      style={{ "--accent": project.accent } as React.CSSProperties}
    >
      <div className="book-mobile-head">
        <p className="book-chapter">
          CHAPTER {String(index + 1).padStart(2, "0")}{" "}
          <span>/ {String(total).padStart(2, "0")}</span>
        </p>
        <h3>{project.title}</h3>
      </div>
      <p className="book-label">ABSTRACT</p>
      <p className="book-text">{project.description}</p>
      <p className="book-label">TECH STACK</p>
      <div className="tech-tags tech-tags-icons">
        {project.technologies.map((tech) => {
          const skill = skills.find((itemSkill) => itemSkill.name === tech);
          return (
            <span key={tech} title={tech}>
              {skill?.icon && <img src={`/icons/${skill.icon}.svg`} alt="" />}
              <b>{tech}</b>
            </span>
          );
        })}
      </div>
      <div className="book-links">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Live Demo <ArrowUpRight size={14} />
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            <GitBranch size={14} /> Source Code
          </a>
        )}
      </div>
      <span className="book-folio">{index * 2 + 3}</span>
    </div>
  );
}

function BookLeaf({
  leaf,
  total,
  progress,
}: {
  leaf: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = (1 - BOOK_INTRO) / total;
  const start = BOOK_INTRO + leaf * seg;
  const flips = leaf < total;
  const rotateY = useTransform(
    progress,
    flips ? [start, start + seg * 0.55] : [0, 1],
    [0, flips ? -180 : 0],
  );
  const zIndex = useTransform(rotateY, (value) =>
    value > -90 ? total + 2 - leaf : 20 + leaf,
  );
  const front =
    leaf === 0 ? (
      <div className="book-cover">
        <p>VOLUME 01</p>
        <h3>PROJECTS</h3>
        <code>{"</>"}</code>
        <span>{total} CHAPTERS — SCROLL TO TURN THE PAGE</span>
      </div>
    ) : (
      <BookRightPage
        project={projects[leaf - 1]}
        index={leaf - 1}
        total={total}
      />
    );

  return (
    <motion.div
      className={`book-leaf ${leaf === 0 ? "book-leaf-cover" : ""}`}
      style={{ rotateY, zIndex }}
    >
      <div className="book-face book-front">{front}</div>
      {flips && (
        <div className="book-face book-back">
          <BookLeftPage project={projects[leaf]} index={leaf} total={total} />
        </div>
      )}
    </motion.div>
  );
}

function ProjectBook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const total = projects.length;
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const seg = (1 - BOOK_INTRO) / total;
  const introRange = [0, BOOK_INTRO];
  const bookZ = useTransform(scrollYProgress, introRange, [-1400, 0]);
  const bookY = useTransform(scrollYProgress, introRange, [160, 0]);
  const bookTilt = useTransform(scrollYProgress, introRange, [40, 12]);
  const bookOpacity = useTransform(
    scrollYProgress,
    [0, BOOK_INTRO * 0.6],
    [0, 1],
  );
  const bookX = useTransform(
    scrollYProgress,
    [BOOK_INTRO, BOOK_INTRO + seg * 0.55],
    [compact ? "0%" : "-25%", "0%"],
  );
  const boardOpacity = useTransform(
    scrollYProgress,
    [BOOK_INTRO + seg * 0.2, BOOK_INTRO + seg * 0.5],
    [0, 1],
  );
  const barScale = useTransform(scrollYProgress, [BOOK_INTRO, 1], [0, 1]);

  return (
    <div
      ref={ref}
      className="book-scroll"
      style={{ height: `${total * 95 + 170}vh` }}
    >
      <div className="book-stage">
        <div className="book-light" aria-hidden />
        <motion.div
          className="book"
          style={{
            z: bookZ,
            y: bookY,
            rotateX: bookTilt,
            x: bookX,
            opacity: bookOpacity,
          }}
        >
          <motion.div
            className="book-board-left"
            style={{ opacity: boardOpacity }}
            aria-hidden
          />
          <div className="book-board-right" aria-hidden />
          <motion.div
            className="book-spine"
            style={{ opacity: boardOpacity }}
            aria-hidden
          />
          {Array.from({ length: total + 1 }, (_, leaf) => (
            <BookLeaf
              key={leaf}
              leaf={leaf}
              total={total}
              progress={scrollYProgress}
            />
          ))}
        </motion.div>
        <div className="book-progress" aria-hidden>
          <span>SCROLL TO TURN EACH PAGE</span>
          <div>
            <motion.i style={{ scaleX: barScale }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects">
      <div className="projects section-shell projects-intro">
        <motion.div {...reveal} className="section-heading">
          <p>04 / DIGITAL CREATIONS</p>
          <h2>
            SELECTED
            <br />
            <em>PROJECTS</em>
          </h2>
        </motion.div>
        {!projects.length && (
          <motion.div {...reveal} className="empty-portal project-empty">
            <div className="hologram-screen">
              <span>PROJECT</span>
              <div />
            </div>
            <p>DIGITAL CREATIONS COMING INTO VIEW</p>
            <span>
              Project data is ready to be connected in{" "}
              <code>src/data/projects.ts</code>.
            </span>
          </motion.div>
        )}
      </div>
      {projects.length > 0 && <ProjectBook />}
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
      <motion.div {...reveal} className="section-heading">
        <p>05 / INTELLIGENT SYSTEMS</p>
        <h2>
          AI
          <br />
          <em>LAB</em>
        </h2>
      </motion.div>
      <div className="lab-layout">
        <motion.div {...reveal} className="ai-core-space">
          <div className="ai-radar" />
          <div className="ai-core">
            <Sparkles />
            <span>AI</span>
          </div>
          {nodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <button
                key={node.name}
                onClick={() => setSelected(node.name)}
                className={`ai-node node-${index + 1}`}
              >
                <Icon size={18} />
                <span>{node.name}</span>
              </button>
            );
          })}
        </motion.div>
        <motion.div {...reveal} className="lab-panel">
          <p>ACTIVE MODULE</p>
          <h3>{selected}</h3>
          <span>
            Designing practical intelligent capabilities for scalable digital
            products.
          </span>
          <div className="data-stream">
            {[1, 2, 3, 4, 5].map((line) => (
              <i key={line} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
