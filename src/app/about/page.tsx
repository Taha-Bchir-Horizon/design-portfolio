import type { Metadata } from "next";
import {
  siteConfig,
  services,
  journey,
  techStack,
  processBento,
} from "@/data/portfolio";
import { SocialIcons } from "@/components/SocialIcons";
import { ServicesAccordion } from "@/components/Accordions";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: `About — ${siteConfig.brandName}`,
  description: siteConfig.aboutSummary,
};

export default function AboutPage() {
  return (
    <div className="pt-28">
      {/* About Hero */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
        <h1 className="type-h1 text-[var(--fg)]">ABOUT ME</h1>
        <p className="type-h3 mt-4 text-[var(--accent)]">{siteConfig.fullName}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {siteConfig.aboutBioExtended.map((para, i) => (
            <p key={i} className="type-body text-[var(--muted)]">
              {para}
            </p>
          ))}
        </div>

        <div className="mt-8">
          <SocialIcons />
        </div>
      </section>

      {/* Sticky Split 1: Services */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_420px]">
          <div>
            <h2 className="type-h2 text-[var(--fg)]">WHAT I CAN DO FOR YOU</h2>
            <p className="type-body mt-4 text-[var(--muted)]">
              Tailored capabilities across interface design, brand storytelling,
              and modern web development.
            </p>
            <div className="mt-10">
              <ServicesAccordion items={services} />
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="aspect-[340/440] overflow-hidden rounded-[20px] bg-[var(--surface)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.workspaceImage}
                alt="Designer working on laptop"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Split 2: Journey */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_420px]">
          <div>
            <h2 className="type-h2 text-[var(--fg)]">
              DISCOVER MY JOURNEY IN DESIGN
            </h2>
            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {journey.map((item) => (
                <div
                  key={item.role}
                  className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="type-h3 text-[var(--fg)]">{item.role}</h3>
                    <p className="type-body mt-1 text-[var(--accent)]">
                      {item.company}
                    </p>
                  </div>
                  <span className="type-small text-[var(--muted)]">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="aspect-[340/440] overflow-hidden rounded-[20px] bg-[var(--surface)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.portraitImage}
                alt={siteConfig.fullName}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Split 3: Tech Stack */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_420px]">
          <div>
            <h2 className="type-h2 text-[var(--fg)]">MY TECH STACK</h2>
            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {techStack.map((tool) => (
                <div key={tool.name} className="flex items-start gap-5 py-6">
                  <div className="font-antonio flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[var(--surface)] text-lg font-bold text-[var(--accent)]">
                    {tool.badge}
                  </div>
                  <div>
                    <h3 className="type-h3 text-[var(--fg)]">{tool.name}</h3>
                    <p className="type-small mt-1 text-[var(--muted)]">
                      {tool.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="aspect-[340/440] overflow-hidden rounded-[20px] bg-[var(--surface)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.workspaceImage}
                alt="Desk monitor setup"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Process Bento Grid */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
        <h2 className="type-h2 max-w-[700px] text-[var(--fg)]">
          DESIGN WITH STRATEGY AND CREATIVITY
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Row 1: 01 (White) | Photo | 02 (Accent) */}
          <div className="flex min-h-[260px] flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[#ffffff] p-7 text-[#303030]">
            <span className="type-h3 opacity-50">{processBento[0].number}</span>
            <div>
              <h3 className="type-h3">{processBento[0].title}</h3>
              <p className="type-small mt-2 opacity-75">
                {processBento[0].description}
              </p>
            </div>
          </div>

          <div className="min-h-[260px] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/uploaded-projects/mouled.png"
              alt="Strategy and inspiration"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex min-h-[260px] flex-col justify-between rounded-[20px] bg-[var(--accent)] p-7 text-[var(--fg-inverted)]">
            <span className="type-h3 opacity-60">{processBento[1].number}</span>
            <div>
              <h3 className="type-h3">{processBento[1].title}</h3>
              <p className="type-small mt-2 opacity-85">
                {processBento[1].description}
              </p>
            </div>
          </div>

          {/* Row 2: Photo (1 col) | 03 (Dark, spanning 2 cols) */}
          <div className="min-h-[260px] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/uploaded-projects/faskeya.png"
              alt="Concept exploration"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex min-h-[260px] flex-col justify-between rounded-[20px] bg-[var(--surface)] p-7 text-[var(--fg)] md:col-span-2">
            <span className="type-h3 text-[var(--accent)]">
              {processBento[2].number}
            </span>
            <div>
              <h3 className="type-h3">{processBento[2].title}</h3>
              <p className="type-body mt-2 max-w-[540px] text-[var(--muted)]">
                {processBento[2].description}
              </p>
            </div>
          </div>

          {/* Row 3: 04 (Accent) | 05 (White) | Photo */}
          <div className="flex min-h-[260px] flex-col justify-between rounded-[20px] bg-[var(--accent)] p-7 text-[var(--fg-inverted)]">
            <span className="type-h3 opacity-60">{processBento[3].number}</span>
            <div>
              <h3 className="type-h3">{processBento[3].title}</h3>
              <p className="type-small mt-2 opacity-85">
                {processBento[3].description}
              </p>
            </div>
          </div>

          <div className="flex min-h-[260px] flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[#ffffff] p-7 text-[#303030]">
            <span className="type-h3 opacity-50">{processBento[4].number}</span>
            <div>
              <h3 className="type-h3">{processBento[4].title}</h3>
              <p className="type-small mt-2 opacity-75">
                {processBento[4].description}
              </p>
            </div>
          </div>

          <div className="min-h-[260px] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/uploaded-projects/ISET.png"
              alt="Final launch delivery"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <ContactSection />
    </div>
  );
}
