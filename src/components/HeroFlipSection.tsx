"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { siteConfig, services, stats } from "@/data/portfolio";
import { HiBadge } from "./HiBadge";
import { ServicesAccordion } from "./Accordions";
import { CountUpStat } from "./CountUpStat";
import { SocialIcons } from "./SocialIcons";
import { PillButton } from "./PillButton";

export function HeroFlipSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  // 0.0 -> Hero (centered front)
  // 0.38 -> Services (right column, flipped 180deg to workspace back)
  // 0.80 -> About Me (right column, flipped 360deg back to front portrait)
  const cardX = useTransform(smoothProgress, [0, 0.28, 0.85, 1], [0, 345, 345, 345]);
  const cardRotateY = useTransform(
    smoothProgress,
    [0, 0.25, 0.45, 0.72, 0.92, 1],
    [0, 90, 180, 270, 360, 360]
  );
  const cardRotateZ = useTransform(
    smoothProgress,
    [0, 0.35, 0.6, 0.88, 1],
    [0, -4, 0, 4, 3]
  );
  const cardScale = useTransform(
    smoothProgress,
    [0, 0.35, 0.85, 1],
    [1, 0.96, 0.96, 0.96]
  );

  return (
    <div ref={wrapperRef} className="relative mx-auto max-w-[1200px] px-6 md:px-10">
      {/* Desktop Sticky 3D Flipping Card Overlay */}
      <div className="pointer-events-none hidden lg:block">
        <div className="absolute inset-0">
          <div className="sticky top-[calc(50vh-225px)] flex h-[476px] w-full items-center justify-center">
            <motion.div
              style={{
                x: cardX,
                rotateY: cardRotateY,
                rotateZ: cardRotateZ,
                scale: cardScale,
                transformStyle: "preserve-3d",
                perspective: 1200,
              }}
              className="relative h-[460px] w-[330px] xl:h-[476px] xl:w-[340px]"
            >
              {/* Front Face: Portrait + Hi Badge */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 rounded-[20px] bg-[var(--surface)]"
              >
                <div className="h-full w-full overflow-hidden rounded-[20px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={siteConfig.portraitImage}
                    alt={siteConfig.fullName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-5 -left-5 z-10">
                  <HiBadge />
                </div>
              </div>

              {/* Back Face: Desk Workspace */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 overflow-hidden rounded-[20px] bg-[var(--surface)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteConfig.workspaceImage}
                  alt="Design workstation"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* SECTION 1: HERO */}
      <section className="relative flex min-h-[calc(100vh-40px)] flex-col items-center justify-center overflow-x-clip pb-16 pt-28 lg:py-24">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px_minmax(0,1fr)] lg:gap-8">
          {/* Left Hero Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 text-center lg:text-left"
          >
            <p className="type-h3 text-[var(--fg)]">{siteConfig.fullName}</p>
            <h1 className="font-antonio mt-1 text-[clamp(56px,6.8vw,112px)] font-bold uppercase leading-[1.05] tracking-[-0.03em] text-[var(--fg)]">
              {siteConfig.heroLeftWord}
            </h1>
          </motion.div>

          {/* Center Spacer on Desktop (occupied by sticky 3D card) / Inline Card on Mobile */}
          <div className="mx-auto flex justify-center">
            <div className="relative h-[400px] w-[290px] rounded-[20px] bg-[var(--surface)] sm:h-[440px] sm:w-[320px] lg:invisible lg:h-[476px] lg:w-[340px]">
              <div className="h-full w-full overflow-hidden rounded-[20px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteConfig.portraitImage}
                  alt={siteConfig.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 lg:hidden">
                <HiBadge className="h-16 w-16" />
              </div>
            </div>
          </div>

          {/* Right Hero Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col items-center text-center lg:items-end lg:text-right"
          >
            <span
              className="font-antonio text-[clamp(56px,6.8vw,112px)] font-bold uppercase leading-[1.05] tracking-[-0.03em] text-[var(--fg)]"
              aria-hidden="true"
            >
              {siteConfig.heroRightWord}
            </span>
            <p className="type-body mt-3 max-w-[280px] text-[var(--muted)]">
              {siteConfig.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: SERVICES (WHAT I CAN DO FOR YOU) */}
      <section className="relative py-20 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,600px)_1fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
            >
              <h2 className="type-h2 text-[var(--fg)]">
                WHAT I CAN DO FOR YOU
              </h2>
              <p className="type-body mt-4 max-w-[520px] text-[var(--muted)]">
                From strategic product interfaces to expressive brand systems, I
                help ambitious teams design and ship work that stands apart.
              </p>
            </motion.div>

            <div className="mt-10">
              <ServicesAccordion items={services} />
            </div>
          </div>

          {/* Mobile/Tablet Workspace Card (Desktop uses the flipped 3D sticky card) */}
          <div className="mx-auto w-full max-w-[340px] lg:hidden">
            <div className="aspect-[340/440] overflow-hidden rounded-[20px] bg-[var(--surface)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.workspaceImage}
                alt="Design workstation"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="hidden h-[476px] lg:block" aria-hidden="true" />
        </div>
      </section>

      {/* SECTION 3: ABOUT ME */}
      <section className="relative py-20 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,600px)_1fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
            >
              <h2 className="type-h2 text-[var(--fg)]">ABOUT ME</h2>
              <p className="type-body mt-4 text-[var(--muted)]">
                {siteConfig.aboutSummary}
              </p>
            </motion.div>

            {/* 3 Animated Stat Counters */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <CountUpStat
                    target={s.target}
                    suffix={s.suffix}
                    className="block text-[var(--accent)]"
                  />
                  <p className="type-small mt-2 font-semibold text-[var(--fg)]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Call Today & Email */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="type-small text-[var(--muted)]">Call Today :</p>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="type-body-semibold mt-1 inline-block text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="type-small text-[var(--muted)]">Email :</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="type-body-semibold mt-1 inline-block text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            {/* Social Icons & MY STORY CTA */}
            <div className="mt-8 space-y-8">
              <SocialIcons />
              <div>
                <PillButton href="/about">MY STORY</PillButton>
              </div>
            </div>
          </div>

          <div className="hidden h-[476px] lg:block" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
