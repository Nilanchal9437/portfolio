"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { certifications, education } from "@/data/education";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.7 } };

const EDU_INTRO = 0.06;
const EDU_END = 0.95;
const EDU_GAP = 1100;
const total = education.length;
const closeness = (distance: number) => Math.max(0, 1 - Math.abs(distance));

interface BlockSpec {
  w: number;
  h: number;
  d: number;
  bottom: number;
  z?: number;
  cols: number;
  rows: number;
  label?: string;
  door?: boolean;
}

// Each stage is built larger than the previous one: a school, a college and an engineering institute.
const buildings: BlockSpec[][] = [
  [
    { w: 380, h: 190, d: 210, bottom: 0, cols: 6, rows: 2, label: education[0].short, door: true },
    { w: 120, h: 84, d: 70, bottom: 0, z: 130, cols: 1, rows: 1 },
  ],
  [
    { w: 420, h: 270, d: 230, bottom: 0, cols: 7, rows: 3, label: education[1].short, door: true },
    { w: 130, h: 110, d: 120, bottom: 270, cols: 2, rows: 1 },
  ],
  [
    { w: 470, h: 340, d: 250, bottom: 0, cols: 8, rows: 4, label: education[2].short, door: true },
    { w: 190, h: 130, d: 150, bottom: 340, cols: 3, rows: 1 },
    { w: 16, h: 70, d: 16, bottom: 470, cols: 0, rows: 0 },
  ],
];

function Cuboid({ block }: { block: BlockSpec }) {
  const windows = Array.from({ length: block.cols * block.rows }, (_, index) => index);
  const sideCols = Math.max(0, Math.round(block.cols / 2.4));
  const sideWindows = Array.from({ length: sideCols * block.rows }, (_, index) => index);
  const style = {
    "--w": `${block.w}px`,
    "--h": `${block.h}px`,
    "--d": `${block.d}px`,
    left: -block.w / 2,
    top: -(block.bottom + block.h),
    transform: `translateZ(${block.z ?? 0}px)`,
  } as React.CSSProperties;

  return (
    <div className="cb" style={style}>
      <div className="cb-face cb-front" style={{ gridTemplateColumns: `repeat(${block.cols || 1}, 1fr)`, gridTemplateRows: `repeat(${block.rows || 1}, 1fr)` }}>
        {windows.map((index) => <i key={index} />)}
        {block.door && <b className="cb-door" />}
        {block.label && <span className="cb-sign">{block.label}</span>}
      </div>
      <div className="cb-face cb-back" />
      <div className="cb-face cb-side cb-right" style={{ gridTemplateColumns: `repeat(${sideCols || 1}, 1fr)`, gridTemplateRows: `repeat(${block.rows || 1}, 1fr)` }}>
        {sideWindows.map((index) => <i key={index} />)}
      </div>
      <div className="cb-face cb-side cb-left" style={{ gridTemplateColumns: `repeat(${sideCols || 1}, 1fr)`, gridTemplateRows: `repeat(${block.rows || 1}, 1fr)` }}>
        {sideWindows.map((index) => <i key={index} />)}
      </div>
      <div className="cb-face cb-top" />
    </div>
  );
}

function EduBuilding({ index, stage }: { index: number; stage: MotionValue<number> }) {
  const edu = education[index];
  // The building reaches the centre early and stays there while its panel is read, then leaves quickly.
  const z = useTransform(stage, (value) => {
    const offset = value - index;
    if (offset < -0.25) return (offset + 0.25) * EDU_GAP * 1.3;
    if (offset > 0.2) return (offset - 0.2) * EDU_GAP * 1.3 + 12;
    return offset * 60;
  });
  const rotateY = useTransform(stage, (value) => -32 + (value - index) * 26);
  const visible = useTransform(stage, (value) => {
    const offset = value - index;
    if (offset < -0.25) return Math.max(0, 1 + (offset + 0.25) * 2.2);
    if (offset > 0.2) return Math.max(0, 1 - (offset - 0.2) * 1.8);
    return 1;
  });
  const lit = useTransform(stage, (value) => 0.12 + 0.88 * Math.max(0, 1 - Math.max(0, Math.abs(value - index) - 0.2) / 0.5));

  return (
    <motion.div
      className="edu-building"
      style={{ z, rotateY, "--accent": edu.accent, "--vis": visible, "--lit": lit } as React.ComponentProps<typeof motion.div>["style"]}
      aria-hidden
    >
      <div className="edu-model">
        {buildings[index].map((block, blockIndex) => <Cuboid key={blockIndex} block={block} />)}
      </div>
    </motion.div>
  );
}

function EduPanel({ index, stage }: { index: number; stage: MotionValue<number> }) {
  const edu = education[index];
  const first = index === 0;
  const last = index === total - 1;
  const inputs = [index - 0.55, index - 0.2, index + 0.2, index + 0.55];
  const pick = <T,>(enter: T, rest: T, exit: T): T[] => [first ? rest : enter, rest, rest, last ? rest : exit];
  const opacity = useTransform(stage, inputs, pick(0, 1, 0));
  const y = useTransform(stage, inputs, pick(60, 0, -60));
  const rotateX = useTransform(stage, inputs, pick(-35, 0, 35));
  const visibility = useTransform(opacity, (value) => (value > 0.01 ? "visible" : "hidden"));
  const details = [
    ["QUALIFICATION", edu.qualification],
    ["FIELD", edu.field],
    ["BOARD", edu.board],
    ["DURATION", edu.duration],
    ["LOCATION", edu.location],
  ];

  return (
    <motion.article className="edu-panel" style={{ opacity, y, rotateX, visibility, "--accent": edu.accent } as React.ComponentProps<typeof motion.article>["style"]} aria-label={edu.institution}>
      <p className="edu-eyebrow">STAGE {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} — {edu.stage.toUpperCase()}</p>
      <h3>{edu.institution}</h3>
      <p className="edu-summary">{edu.summary}</p>
      <dl>
        {details.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {last && (
        <div className="edu-certs">
          <span>ADDITIONAL CERTIFICATIONS</span>
          <ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
    </motion.article>
  );
}

function EduStep({ index, stage }: { index: number; stage: MotionValue<number> }) {
  const opacity = useTransform(stage, (value) => 0.35 + 0.65 * closeness(value - index) ** 0.5);
  return (
    <motion.li style={{ opacity, "--accent": education[index].accent } as React.ComponentProps<typeof motion.li>["style"]}>
      <i />
      <span>{education[index].stage}</span>
      <small>{education[index].duration}</small>
    </motion.li>
  );
}

function EducationJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stage = useTransform(scrollYProgress, [EDU_INTRO, EDU_END], [0, total - 1], { clamp: true });
  const viewOpacity = useTransform(scrollYProgress, [0, EDU_INTRO * 0.7], [0, 1]);
  const sceneTilt = useTransform(scrollYProgress, [0, EDU_INTRO, 1], [-30, -9, -12]);
  const groundScroll = useTransform(stage, (value) => `0px ${value * EDU_GAP}px`);
  const barScale = useTransform(scrollYProgress, [EDU_INTRO, EDU_END], [0, 1]);

  return (
    <div ref={ref} className="edu-scroll" style={{ height: `${total * 100 + 140}vh` }}>
      <div className="edu-stage">
        <div className="edu-light" aria-hidden />
        <div className="edu-layout">
          <motion.div className="edu-view" style={{ opacity: viewOpacity }}>
            <ul className="edu-steps">
              {education.map((item, index) => <EduStep key={item.institution} index={index} stage={stage} />)}
            </ul>
            <motion.div className="edu-scene" style={{ rotateX: sceneTilt }}>
              <motion.i className="edu-ground" style={{ backgroundPosition: groundScroll }} aria-hidden />
              {education.map((item, index) => <EduBuilding key={item.institution} index={index} stage={stage} />)}
            </motion.div>
          </motion.div>
          <div className="edu-panels">
            {education.map((item, index) => <EduPanel key={item.institution} index={index} stage={stage} />)}
          </div>
        </div>
        <div className="edu-progress" aria-hidden><span>SCROLL THROUGH MY ACADEMIC JOURNEY</span><div><motion.i style={{ scaleX: barScale }} /></div></div>
      </div>
    </div>
  );
}

export function EducationSection() {
  return (
    <section id="education">
      <div className="education section-shell edu-intro">
        <motion.div {...reveal} className="section-heading"><p>07 / ACADEMIC JOURNEY</p><h2>WHERE I<br /><em>LEARNED</em></h2></motion.div>
      </div>
      <EducationJourney />
    </section>
  );
}
