import Link from "next/link";
import type { BlogPost } from "@/data/portfolio";

export function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      data-cursor="arrow"
      className="group block"
    >
      <div
        className={`relative overflow-hidden rounded-[20px] bg-[var(--surface)] ${
          featured ? "aspect-[16/8]" : "aspect-[540/340]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {post.mostViewed && (
          <span className="font-antonio absolute left-5 top-5 rounded-[99px] bg-[var(--accent)] px-4 py-1 text-sm uppercase tracking-wide text-[var(--fg-inverted)]">
            MOST VIEWED
          </span>
        )}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <span className="rounded-[99px] border border-[var(--accent)] px-4 py-1 text-xs font-normal text-[var(--accent)]">
          {post.category}
        </span>
        <span className="type-small text-[var(--muted)]">{post.date}</span>
      </div>

      <h3 className="type-h3 mt-3 text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
        {post.title}
      </h3>
      <p className="type-small mt-2 line-clamp-2 text-[var(--muted)]">
        {post.excerpt}
      </p>
    </Link>
  );
}
