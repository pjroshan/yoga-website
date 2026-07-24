import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getAllPosts, getPostBySlug, getPostSlugs } from "@/lib/mdx";
import { articleJsonLd, createMetadata, JsonLd } from "@/lib/seo";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.cover.startsWith("http")
      ? post.cover
      : `${process.env.NEXT_PUBLIC_SITE_URL || "https://transformwithyoga.com"}${post.cover}`,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  return (
    <Section>
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          {post.category}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-muted">{post.description}</p>
        <p className="mt-3 text-sm text-muted">
          {new Date(post.date).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {post.readingTime}
        </p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-border">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 768px"
            priority
          />
        </div>

        <div className="prose-blog mt-10">
          <MDXRemote source={post.content} />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/book">Book a session</Button>
          <Button href="/blog" variant="outline">
            Back to blog
          </Button>
        </div>
      </article>

      {related.length > 0 ? (
        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="mb-4 text-xl font-semibold text-foreground">Related articles</h2>
          <ul className="space-y-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="text-primary hover:underline">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          datePublished: post.date,
          image: post.cover,
        })}
      />
    </Section>
  );
}
