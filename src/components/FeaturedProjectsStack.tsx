"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";

function StickyProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - index - 1) * 0.04;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      style={{ top: `${92 + index * 18}px` }}
      className="sticky mb-8 last:mb-0"
    >
      <motion.div style={{ scale }}>
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="arrow"
          className="group relative flex h-[420px] w-full flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[var(--border)]/40 px-6 text-center sm:h-[500px]"
        >
          {/* Full-bleed background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Dark editorial scrim so centered white typography stays crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/55 to-black/70 transition-opacity duration-300 group-hover:opacity-90" />

          {/* Centered Content */}
          <div className="relative z-10 flex max-w-[700px] flex-col items-center">
            <span className="rounded-[99px] bg-[var(--accent)] px-5 py-1.5 text-sm font-normal text-[var(--fg-inverted)]">
              {project.category}
            </span>
            <h3 className="type-h2 mt-5 text-white">{project.title}</h3>
            <p className="type-body mt-3 max-w-[520px] text-white/85">
              {project.description}
            </p>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function FeaturedProjectsStack({ projects }: { projects: ProjectItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative mt-12">
      {projects.map((project, idx) => (
        <StickyProjectCard
          key={project.slug}
          project={project}
          index={idx}
          total={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
