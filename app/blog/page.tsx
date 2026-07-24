import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Section, SectionHeader } from "@/components/ui/Section";
import { getAllPosts } from "@/lib/mdx";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Articles on yoga, Ayurveda, nutrition, recipes, meditation, and lifestyle from Transform with Yoga.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Section>
      <SectionHeader
        eyebrow="Blog"
        title="Insights for mindful living"
        description="Practical guidance on healing, movement, nourishment, and calm."
        align="center"
      />
      <BlogExplorer posts={posts} />
    </Section>
  );
}
