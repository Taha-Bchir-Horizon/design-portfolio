import { notFound } from "next/navigation";
import { blogPosts } from "@/data/portfolio";
import { BlogCard } from "@/components/BlogCard";
import { PillButton } from "@/components/PillButton";
import { NewsletterCard } from "@/components/NewsletterCard";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-[1200px] px-6 pb-24 pt-32 md:px-10">
      <div className="max-w-[920px]">
        <h1 className="type-h1 text-[var(--fg)]">{post.title}</h1>
        <p className="type-body mt-5 max-w-[680px] text-[var(--muted)]">
          {post.excerpt}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <span className="rounded-[99px] border border-[var(--accent)] px-4 py-1 text-xs text-[var(--accent)]">
            {post.category}
          </span>
          <span className="type-small text-[var(--muted)]">{post.date}</span>
        </div>
      </div>

      {/* Full-width Cover Image */}
      <div className="mt-10 aspect-[16/8] overflow-hidden rounded-[20px] bg-[var(--surface)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* 5 Numbered Article Sections */}
      <div className="mx-auto mt-16 max-w-[820px] space-y-12">
        {post.sections.map((section, idx) => (
          <div key={section.heading} className="space-y-4">
            <h2 className="type-h2 text-[var(--fg)]">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="type-body text-[var(--muted)]">
                {p}
              </p>
            ))}

            {idx === 1 && (
              <div className="grid gap-6 pt-4 sm:grid-cols-2">
                <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/uploaded-projects/faskeya.png"
                    alt="Article visual"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/uploaded-projects/ISET.png"
                    alt="Article visual"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Newsletter Card */}
      <NewsletterCard />

      {/* MORE TO DISCOVER */}
      <section className="mt-24">
        <div className="flex items-center gap-6">
          <h2 className="type-h2 shrink-0 text-[var(--fg)]">
            MORE TO DISCOVER
          </h2>
          <div className="h-px w-full bg-[var(--border)]" />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {related.map((item) => (
            <BlogCard key={item.slug} post={item} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <PillButton href="/blogs">LOAD MORE</PillButton>
        </div>
      </section>
    </article>
  );
}
