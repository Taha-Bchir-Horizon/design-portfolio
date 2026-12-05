import { projects, faqs, blogPosts } from "@/data/portfolio";
import { HeroFlipSection } from "@/components/HeroFlipSection";
import { FeaturedProjectsStack } from "@/components/FeaturedProjectsStack";
import { PillButton } from "@/components/PillButton";
import { FaqAccordion } from "@/components/Accordions";
import { BlogCard } from "@/components/BlogCard";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const latestBlogs = blogPosts.slice(0, 2);

  return (
    <div>
      {/* Sections 1, 2, 3: Hero -> Services -> About Me with 3D Flipping Card */}
      <HeroFlipSection />

      {/* Section 4: Featured Projects (Sticky Stacking Cards) */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 lg:py-28">
        <div className="max-w-[580px]">
          <h2 className="type-h2 text-[var(--fg)]">FEATURED PROJECTS</h2>
          <p className="type-body mt-4 text-[var(--muted)]">
            A curated selection of branding, UI/UX, and web design projects built
            to elevate user engagement and measurable business growth.
          </p>
        </div>

        <FeaturedProjectsStack projects={featuredProjects} />

        <div className="mt-14 flex justify-center">
          <PillButton href="/projects">BROWSE ALL PROJECTS</PillButton>
        </div>
      </section>

      {/* Section 5: FAQ */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_600px]">
          <div>
            <h2 className="type-h2 text-[var(--fg)]">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="type-body mt-4 max-w-[420px] text-[var(--muted)]">
              Answers to common questions about my design process, timelines,
              and how we can kick off your next project.
            </p>
          </div>

          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Section 7: Blog / Insights */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 lg:py-28">
        <div className="max-w-[580px]">
          <h2 className="type-h2 text-[var(--fg)]">DESIGN INSIGHTS &amp; IDEAS</h2>
          <p className="type-body mt-4 text-[var(--muted)]">
            Essays, tutorials, and practical perspectives on crafting better
            digital products and brands.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {latestBlogs.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <PillButton href="/blogs">BROWSE ALL INSIGHTS</PillButton>
        </div>
      </section>

      {/* Section 8: Contact */}
      <ContactSection />
    </div>
  );
}
