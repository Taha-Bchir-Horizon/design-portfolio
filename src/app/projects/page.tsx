import type { Metadata } from "next";
import Link from "next/link";
import { projects, siteConfig } from "@/data/portfolio";
import { FeaturedProjectsStack } from "@/components/FeaturedProjectsStack";

export const metadata: Metadata = {
  title: `Projects — ${siteConfig.brandName}`,
  description: "Featured and archive design projects.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-32 md:px-10">
      <div className="max-w-[660px]">
        <h1 className="type-h1 text-[var(--fg)]">FEATURED PROJECTS</h1>
        <p className="type-body mt-4 text-[var(--muted)]">
          Explore selected client work across branding, visual identity, UI/UX,
          and interactive web experiences.
        </p>
      </div>

      <FeaturedProjectsStack projects={featured} />

      {/* MORE PROJECTS */}
      <section className="mt-28">
        <div className="flex items-center gap-6">
          <h2 className="type-h2 shrink-0 text-[var(--fg)]">MORE PROJECTS</h2>
          <div className="h-px w-full bg-[var(--border)]" />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {more.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              data-cursor="arrow"
              className="group block"
            >
              <div className="aspect-[540/360] overflow-hidden rounded-[20px] bg-[var(--surface)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-5">
                <span className="inline-block rounded-[99px] border border-[var(--accent)] px-4 py-1 text-xs text-[var(--accent)]">
                  {project.category}
                </span>
                <h3 className="type-h3 mt-3 text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                  {project.title}
                </h3>
                <p className="type-small mt-2 text-[var(--muted)]">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
