"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Boxes, Brain, Boxes as BoxesIcon, Code2, Database, Monitor, Network, ShoppingCart, Smartphone, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { services } from "@/data/services";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.7 } };
const icons = [Code2, Monitor, Database, ShoppingCart, Network, BoxesIcon, Smartphone, Brain, Boxes];

export function ServicesSection() {
  return (
    <section id="services" className="services section-shell">
      <motion.div {...reveal} className="section-heading"><p>06 / CAPABILITIES</p><h2>WHAT I<br /><em>BUILD</em></h2></motion.div>
      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = icons[index];
          return (
            <motion.article {...reveal} className="service-card" key={service.title}>
              <div className="service-orb"><Icon size={24} /></div>
              <span>0{index + 1}</span><h3>{service.title}</h3><p>{service.description}</p>
            </motion.article>
          );
        })}
      </div>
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
          <p>07 / ESTABLISH CONNECTION</p><h2>LET&apos;S BUILD<br /><em>SOMETHING EXTRAORDINARY.</em></h2>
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
