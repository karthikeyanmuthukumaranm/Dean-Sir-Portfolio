"use client";

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#0b1e3d] via-[#1e3a8a] to-amber-500 dark:from-sky-500 dark:via-blue-400 dark:to-amber-400"
    />
  );
}

/**
 * Interactive 3D physics tilt container with subtle radial cursor sheen.
 */
export function InteractiveTiltCard({
  children,
  className = "",
  maxTilt = 6,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glowX = useTransform(smoothX, [0, 1], [0, 100]);
  const glowY = useTransform(smoothY, [0, 1], [0, 100]);
  const sheen = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(56, 189, 248, 0.14), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 950,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
      />
      {children}
    </motion.div>
  );
}

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function FadeIn({ children, delay = 0, className = "", y = 20 }: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.07,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={
        prefersReducedMotion
          ? undefined
          : {
              hidden: { opacity: 0, y: 18, scale: 0.985 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              },
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? to : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      if (prefersReducedMotion) setDisplay(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * Animated stochastic Markov Random Field (FRGMRF) lattice + sliding 3x3 raster scan
 * reflecting Dr. K. Seetharaman's foundational research in stochastic image modeling.
 */
export function StochasticLatticeBg() {
  const prefersReducedMotion = useReducedMotion();

  const nodes = [
    { cx: 120, cy: 70 },
    { cx: 240, cy: 55 },
    { cx: 360, cy: 85 },
    { cx: 480, cy: 50 },
    { cx: 160, cy: 170 },
    { cx: 290, cy: 155 },
    { cx: 410, cy: 180 },
    { cx: 520, cy: 145 },
    { cx: 210, cy: 265 },
    { cx: 340, cy: 250 },
    { cx: 465, cy: 270 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
    [1, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [3, 7],
    [4, 5],
    [5, 6],
    [6, 7],
    [4, 8],
    [5, 8],
    [5, 9],
    [6, 9],
    [6, 10],
    [7, 10],
    [8, 9],
    [9, 10],
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 330"
      className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[65%] opacity-55 dark:opacity-35"
    >
      <defs>
        <linearGradient id="latticeLine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Subtle animated sliding 3x3 raster kernel window */}
      {!prefersReducedMotion && (
        <motion.g
          animate={{ x: [0, 110, 220, 110, 0], y: [0, 35, 10, 65, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="170"
            y="80"
            width="64"
            height="64"
            rx="6"
            fill="rgba(30, 58, 138, 0.04)"
            stroke="rgba(30, 58, 138, 0.18)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <circle cx="202" cy="112" r="2.5" fill="rgba(217, 119, 6, 0.45)" />
        </motion.g>
      )}

      {edges.map(([a, b], i) => (
        <motion.line
          key={`edge-${i}`}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke="url(#latticeLine)"
          strokeWidth="1.2"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: i * 0.03, ease: "easeOut" }}
        />
      ))}
      {nodes.map((node, i) => (
        <g key={`node-${i}`}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="3.2"
            className="fill-[#1e3a8a]/40 dark:fill-sky-400/50"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1, 1.45, 1],
                    opacity: [0.4, 0.85, 0.4],
                  }
            }
            transition={{
              duration: 3.5 + (i % 3),
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeInOut",
            }}
          />
          <circle
            cx={node.cx}
            cy={node.cy}
            r="8"
            className="fill-none stroke-[#3b82f6]/15 dark:stroke-sky-400/15"
          />
        </g>
      ))}
    </svg>
  );
}

interface SectionHeaderProps {
  number?: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ number, eyebrow, title, description }: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <FadeIn className="mb-10 sm:mb-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-200/90 bg-[#edf3fc] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1e3a8a] dark:border-sky-800/70 dark:bg-sky-950/50 dark:text-sky-300">
            {number ? (
              <span className="font-mono-academic text-[#0b1e3d] dark:text-sky-200">
                {number}
              </span>
            ) : null}
            <span>{eyebrow}</span>
          </div>
          <h2 className="mt-3 font-serif-academic text-3xl font-bold tracking-tight text-[#0b1e3d] sm:text-4xl dark:text-white">
            {title}
          </h2>
        </div>

        {description ? (
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {description}
          </p>
        ) : null}
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 h-px w-full origin-left bg-gradient-to-r from-[#0b1e3d]/35 via-blue-300/60 to-transparent dark:from-sky-400/40 dark:via-slate-700"
      />
    </FadeIn>
  );
}
