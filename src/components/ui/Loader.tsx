"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const next = Math.min(Math.floor((elapsed / 2200) * 100), 100);
      setProgress(next);
      if (next === 100) window.clearInterval(timer);
    }, 55);

    const fallback = window.setTimeout(() => setProgress(100), 2600);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(fallback);
    };
  }, []);
  useEffect(() => {
    if (progress === 100) {
      const timer = window.setTimeout(onComplete, 550);
      return () => window.clearTimeout(timer);
    }
  }, [progress, onComplete]);
  return (
    <motion.div className="loader" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.8 }}>
      <div className="loader-orbit"><div /><div /><span /></div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="loader-brand">NILANCHAL.PATRA</motion.p>
      <p className="loader-status">INITIALIZING DIGITAL UNIVERSE</p>
      <div className="loader-progress"><motion.div animate={{ width: `${progress}%` }} /></div>
      <p className="loader-percent">{progress.toString().padStart(3, "0")}%</p>
    </motion.div>
  );
}
