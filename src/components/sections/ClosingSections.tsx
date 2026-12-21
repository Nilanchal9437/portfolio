"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { Boxes, Brain, Cloud, Code2, Database, FlaskConical, Gauge, LayoutDashboard, Monitor, Smartphone, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { skills } from "@/data/skills";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.7 } };
const icons = [Code2, Monitor, Database, Gauge, LayoutDashboard, Cloud, FlaskConical, Brain, Smartphone];

const SERVICE_INTRO = 0.08;
const SERVICE_END = 0.96;
const SERVICE_STEP = 360 / services.length;
const normalizeAngle = (value: number) => ((((value + 180) % 360) + 360) % 360) - 180;
const closeness = (angle: number) => Math.max(0, Math.cos((angle * Math.PI) / 180));

function ServiceNode({ index, wheel }: { index: number; wheel: MotionValue<number> }) {
  const Icon = icons[index % icons.length];
  const angle = useTransform(wheel, (value) => normalizeAngle((index - value) * SERVICE_STEP));
  const left = useTransform(angle, (value) => `${50 + 50 * Math.cos((value * Math.PI) / 180)}%`);
  const top = useTransform(angle, (value) => `${50 + 50 * Math.sin((value * Math.PI) / 180)}%`);
  const scale = useTransform(angle, (value) => 0.55 + 0.65 * closeness(value) ** 2);
  const opacity = useTransform(angle, (value) => 0.3 + 0.7 * closeness(value));
  const z = useTransform(angle, (value) => 110 * closeness(value) ** 2);
  const zIndex = useTransform(angle, (value) => Math.round(closeness(value) * 10) + 2);
  const spokeOpacity = useTransform(angle, (value) => 0.1 + 0.7 * closeness(value) ** 3);
  const active = useTransform(angle, (value) => (Math.abs(value) < SERVICE_STEP / 2 ? 1 : 0));

  return (
    <>
      <motion.i className="svc-spoke" style={{ rotate: angle, opacity: spokeOpacity }} aria-hidden />
      <motion.div className="svc-node" style={{ left, top, scale, opacity, z, zIndex, x: "-50%", y: "-50%" }} aria-hidden>
        <motion.span className="svc-node-glow" style={{ opacity: active }} />
        <Icon />
        <small>{String(index + 1).padStart(2, "0")}</small>
      </motion.div>
    </>
  );
}

function ServicePanel({ index, wheel }: { index: number; wheel: MotionValue<number> }) {
  const service = services[index];
  const total = services.length;
  const first = index === 0;
  const last = index === total - 1;
  const inputs = [index - 0.55, index - 0.2, index + 0.2, index + 0.55];
  const pick = <T,>(enter: T, rest: T, exit: T): T[] => [first ? rest : enter, rest, rest, last ? rest : exit];
  const opacity = useTransform(wheel, inputs, pick(0, 1, 0));
  const y = useTransform(wheel, inputs, pick(60, 0, -60));
  const rotateX = useTransform(wheel, inputs, pick(-35, 0, 35));
  const visibility = useTransform(opacity, (value) => (value > 0.01 ? "visible" : "hidden"));

  return (
    <motion.article className="svc-panel" style={{ opacity, y, rotateX, visibility }} aria-label={service.title}>
      <p className="svc-eyebrow">SERVICE {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>
      <h3>{service.title}</h3>
      <p className="svc-desc">{service.description}</p>
      <ul>
        {service.highlights.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="tech-tags tech-tags-icons">
        {service.technologies.map((tech) => {
          const skill = skills.find((itemSkill) => itemSkill.name === tech);
          return (
            <span key={tech} title={tech}>
              {skill?.icon && <img src={`/icons/${skill.icon}.svg`} alt="" />}
              <b>{tech}</b>
            </span>
          );
        })}
      </div>
    </motion.article>
  );
}

function ServiceWheel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = services.length;
  const wheel = useTransform(scrollYProgress, [SERVICE_INTRO, SERVICE_END], [0, total - 1], { clamp: true });
  const intro = [0, SERVICE_INTRO];
  const wheelZ = useTransform(scrollYProgress, intro, [-1200, 0]);
  const wheelOpacity = useTransform(scrollYProgress, [0, SERVICE_INTRO * 0.7], [0, 1]);
  const wheelRotateY = useTransform(scrollYProgress, intro, [-70, -18]);
  const ringSpin = useTransform(wheel, (value) => -value * SERVICE_STEP);
  const hubNumber = useTransform(wheel, (value) => String(Math.round(value) + 1).padStart(2, "0"));
  const barScale = useTransform(scrollYProgress, [SERVICE_INTRO, SERVICE_END], [0, 1]);

  return (
    <div ref={ref} className="svc-scroll" style={{ height: `${total * 70 + 150}vh` }}>
      <div className="svc-stage">
        <div className="svc-light" aria-hidden />
        <div className="svc-layout">
          <motion.div className="svc-wheel" style={{ z: wheelZ, opacity: wheelOpacity, rotateY: wheelRotateY }}>
            <div className="svc-ring">
              <motion.div className="svc-orbit" style={{ rotate: ringSpin }} aria-hidden />
              <div className="svc-hub" aria-hidden><span>SERVICES</span><motion.b>{hubNumber}</motion.b></div>
              {services.map((service, index) => <ServiceNode key={service.title} index={index} wheel={wheel} />)}
            </div>
            <i className="svc-link" aria-hidden />
          </motion.div>
          <div className="svc-panels">
            {services.map((service, index) => <ServicePanel key={service.title} index={index} wheel={wheel} />)}
          </div>
        </div>
        <div className="svc-progress" aria-hidden><span>SCROLL TO CLIMB THE SERVICE TREE</span><div><motion.i style={{ scaleX: barScale }} /></div></div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services">
      <div className="services section-shell services-intro">
        <motion.div {...reveal} className="section-heading"><p>06 / CAPABILITIES</p><h2>WHAT I<br /><em>BUILD</em></h2></motion.div>
      </div>
      <ServiceWheel />
    </section>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Sending...");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      setStatus(response.ok ? "Transmission received." : result.error || "Unable to send.");
      if (response.ok) event.currentTarget.reset();
    } catch {
      setStatus("Unable to send. Please try again.");
    }
  }
  return (
    <section id="contact" className="contact section-shell">
      <div className="contact-grid">
        <motion.div {...reveal} className="contact-copy">
          <p>08 / ESTABLISH CONNECTION</p><h2>LET&apos;S BUILD<br /><em>SOMETHING EXTRAORDINARY.</em></h2>
          <span>Have an idea, project, or opportunity? Let&apos;s turn it into reality.</span>
          <div className="social-links">
            <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </motion.div>
        <motion.form {...reveal} className="contact-form" onSubmit={submit}>
          <label><span>NAME</span><input name="name" required minLength={2} placeholder="Your name" /></label>
          <label><span>EMAIL</span><input name="email" type="email" required placeholder="you@company.com" /></label>
          <label><span>SUBJECT</span><input name="subject" required minLength={2} placeholder="Project inquiry" /></label>
          <label><span>MESSAGE</span><textarea name="message" required minLength={10} placeholder="Tell me about your idea..." /></label>
          <button type="submit" className="primary-button">Send Message <Send size={16} /></button>
          {status && <p className="form-status" role="status">{status}</p>}
        </motion.form>
      </div>
      <footer><button onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}>NILANCHAL.PATRA</button><span>© {new Date().getFullYear()} / DIGITAL UNIVERSE</span></footer>
    </section>
  );
}
