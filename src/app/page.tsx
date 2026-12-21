"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import Navigation from "@/components/layout/Navigation";
import Loader from "@/components/ui/Loader";
import {
  About,
  // AiLab,
  ExperienceSection,
  Hero,
  ProjectsSection,
  Skills,
} from "@/components/sections/UniverseSections";
import {
  ContactSection,
  ServicesSection,
} from "@/components/sections/ClosingSections";
import { EducationSection } from "@/components/sections/EducationSection";

const UniverseCanvas = dynamic(
  () => import("@/components/three/UniverseCanvas"),
  { ssr: false },
);

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.className = "cursor-glow";
    document.body.appendChild(cursor);
    const move = (event: MouseEvent) => {
      cursor.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cursor.remove();
    };
  }, []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.to(".hero-canvas", {
        yPercent: 8,
        scale: 1.02,
        rotate: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.utils.toArray<HTMLElement>(".section-shell:not(.hero)").forEach((section) => {
        gsap.fromTo(
          section,
          { "--section-glow": 0 },
          {
            "--section-glow": 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top 35%",
              scrub: 1,
            },
          },
        );
      });
    });

    return () => context.revert();
  }, [loaded]);
  return (
    <>
      <AnimatePresence>
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>
      {loaded && (
        <main>
          <Navigation />
          <Hero>
            <UniverseCanvas />
          </Hero>
          <About />
          <Skills />
          <ExperienceSection />
          <ProjectsSection />
          {/* <AiLab /> */}
          <ServicesSection />
          <EducationSection />
          <ContactSection />
        </main>
      )}
    </>
  );
}
