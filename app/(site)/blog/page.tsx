"use client";

import { BLOG_POSTS } from "@/data/blog-posts";
import { BlogCard } from "@/components/blog/BlogCard";
import { Section, SectionHeader } from "@/components/ui/Section";

export default function BlogPage() {
  return (
    <Section className="min-h-[80vh] pt-28 sm:pt-32">
      <SectionHeader
        eyebrow="Insights"
        title="Practical hiring advice for growing businesses"
        description="How to hire without an HR team — plus the health & safety and construction market knowledge we use every week."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {BLOG_POSTS.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
}
