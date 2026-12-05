import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import { PillButton } from "@/components/PillButton";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <article className="mx-auto max-w-[1200px] px-6 pb-24 pt-32 md:px-10">
      <div>
        <span className="inline-block rounded-[99px] border border-[var(--accent)] px-5 py-1.5 text-sm text-[var(--accent)]">
          {project.category}
        </span>

        <h1 className="type-h1 mt-6 text-[var(--fg)]">{project.title}</h1>
        <p className="type-body mt-4 max-w-[680px] text-[var(--muted)]">
          {project.description}
        </p>

        {/* 4-column Metadata Row */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[var(--border)] py-6 sm:grid-cols-4">
          <div>
            <p className="type-small text-[var(--muted)]">Year :</p>
            <p className="type-body-semibold mt-1 text-[var(--accent)]">
              {project.year}
            </p>
          </div>
          <div>
            <p className="type-small text-[var(--muted)]">Industry :</p>
            <p className="type-body-semibold mt-1 text-[var(--accent)]">
              {project.industry}
            </p>
          </div>
          <div>
            <p className="type-small text-[var(--muted)]">Client :</p>
            <p className="type-body-semibold mt-1 text-[var(--accent)]">
              {project.client}
            </p>
          </div>
          <div>
            <p className="type-small text-[var(--muted)]">Project Duration :</p>
            <p className="type-body-semibold mt-1 text-[var(--accent)]">
              {project.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Full-width Cover Image */}
      <div className="mt-12 aspect-[16/9] overflow-hidden rounded-[20px] bg-[var(--surface)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Case Study Narrative Sections */}
      <div className="mx-auto mt-16 max-w-[820px] space-y-12">
        <div>
          <h2 className="type-h3 text-[var(--fg)]">PROBLEM :</h2>
          <p className="type-body mt-3 text-[var(--muted)]">{project.problem}</p>
        </div>

        <div>
          <h2 className="type-h3 text-[var(--fg)]">SOLUTION :</h2>
          <p className="type-body mt-3 text-[var(--muted)]">{project.solution}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} detail`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/workspace.jpg"
              alt="Design process workstation"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div>
          <h2 className="type-h3 text-[var(--fg)]">CHALLENGE :</h2>
          <p className="type-body mt-3 text-[var(--muted)]">{project.challenge}</p>
        </div>

        <div>
          <h2 className="type-h3 text-[var(--fg)]">SUMMARY :</h2>
          <p className="type-body mt-3 text-[var(--muted)]">{project.summary}</p>
        </div>
      </div>

      {/* MORE PROJECTS */}
      <section className="mt-28">
        <div className="flex items-center gap-6">
          <h2 className="type-h2 shrink-0 text-[var(--fg)]">MORE PROJECTS</h2>
          <div className="h-px w-full bg-[var(--border)]" />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/projects/${item.slug}`}
              data-cursor="arrow"
              className="group block"
            >
              <div className="aspect-[540/360] overflow-hidden rounded-[20px] bg-[var(--surface)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <span className="inline-block rounded-[99px] border border-[var(--accent)] px-4 py-1 text-xs text-[var(--accent)]">
                  {item.category}
                </span>
                <h3 className="type-h3 mt-3 text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                  {item.title}
                </h3>
                <p className="type-small mt-2 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <PillButton href="/projects">LOAD MORE</PillButton>
        </div>
      </section>
    </article>
  );
}
