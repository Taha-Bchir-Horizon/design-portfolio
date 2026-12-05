import type { Metadata } from "next";
import { blogPosts, siteConfig } from "@/data/portfolio";
import { BlogCard } from "@/components/BlogCard";

export const metadata: Metadata = {
  title: `Blogs — ${siteConfig.brandName}`,
  description: "Design insights, articles, and tutorials.",
};

export default function BlogsPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-32 md:px-10">
      <div className="max-w-[660px]">
        <h1 className="type-h1 text-[var(--fg)]">DESIGN INSIGHTS &amp; IDEAS</h1>
        <p className="type-body mt-4 text-[var(--muted)]">
          Thoughts on visual storytelling, UI/UX strategy, typography, and
          streamlining creative workflows.
        </p>
      </div>

      {/* Featured Most Viewed Post */}
      {featured && (
        <div className="mt-14">
          <BlogCard post={featured} featured />
        </div>
      )}

      {/* Remaining 2-Column Grid */}
      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {rest.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
