"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";

const items = ["Home", "About", "Skills", "Experience", "Projects", "AI Lab", "Services", "Education", "Contact"];

export default function Navigation() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigate = (label: string) => {
    setOpen(false);
    document.getElementById(label === "AI Lab" ? "ai-lab" : label.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="nav-shell" aria-label="Primary navigation">
        <button className="brand-mark" onClick={() => navigate("Home")} aria-label="Go to home">
          <span>NP</span>
        </button>
        <div className="nav-links">
          {items.map((item) => (
            <button key={item} onClick={() => navigate(item)} className={active.toLowerCase() === item.toLowerCase().replace(" ", "-") || (item === "AI Lab" && active === "ai-lab") ? "active" : ""}>
              {item}
            </button>
          ))}
        </div>
        <motion.a
          className="nav-resume"
          href={profile.resumeUrl}
          download
          aria-label="Download resume"
          whileHover={{ y: -3, rotateX: 7, rotateY: -4, scale: 1.03 }}
          whileTap={{ y: 1, rotateX: -5, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
        >
          <span className="nav-resume-glow" />
          <Download size={14} />
          <span>Resume</span>
        </motion.a>
        <button className="mobile-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {items.map((item) => <button key={item} onClick={() => navigate(item)}>{item}</button>)}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
