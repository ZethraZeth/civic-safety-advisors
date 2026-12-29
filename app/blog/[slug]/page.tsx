import { recentPosts, categoryLabels, getPostBySlug } from "@/lib/blog";
import { BOOKING_URL, pageTitle } from "@/lib/site";
import { BlogCard } from "@/components/blog/BlogCard";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Byline } from "@/components/blog/Byline";
import { JsonLd, articleLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";

// Only the pages built at deploy time exist. Any other address gets the static 404 page, never a per-request render.
export const dynamicParams = false;

export async function generateStaticParams() {
  return recentPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) return {};

  return {
    title: pageTitle(post.metaTitle ?? post.title),
    description: post.metaDescription ?? post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.publishedAt, modifiedTime: post.updatedAt ?? post.publishedAt, authors: ["Seth Hershman"], images: [{ url: post.featuredImage }] },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.publishedAt + "T12:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Get related posts from the same category
  const relatedPosts = recentPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  return (
    <main>
      <JsonLd data={[articleLd(post), breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]), ...(post.faqs?.length ? [faqLd(post.faqs)] : [])]} />
      {/* Post Header */}
      <article className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-4">
            <span className="inline-flex rounded-full bg-brass-500/10 px-3 py-1 text-sm font-medium text-brass-700">
              {categoryLabels[post.category]}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
            {post.title}
          </h1>

          {post.summary && (
            <p className="mt-6 text-lg leading-8 text-slate-700 border-l-4 border-brass-500 pl-4">{post.summary}</p>
          )}

          <Byline publishedAt={post.publishedAt} updatedAt={post.updatedAt} readTime={post.readTime} />
        </div>
      </article>

      {/* Featured Image */}
      <div className="relative aspect-[21/9] overflow-hidden">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Post Content */}
      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div
          className="prose prose-slate prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-14 border-t border-slate-200 pt-10" aria-labelledby="post-faq">
            <h2 id="post-faq" className="text-2xl font-bold text-ink-900">Questions people ask</h2>
            <dl className="mt-6 space-y-6">
              {post.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-bold text-ink-900">{f.question}</dt>
                  <dd className="mt-1.5 text-base leading-7 text-slate-600">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-ink-900">
              Related Articles
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-2xl bg-ink-900 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Questions About Your Own Building?
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            Tell us what you are dealing with and we will tell you where we would start.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <Button
              href={BOOKING_URL}
              variant="primary"
              className="bg-brass-500 hover:bg-brass-600 focus:ring-brass-500"
            >
              Schedule a Consultation
            </Button>
            <Button
              href="/blog"
              variant="secondary"
              className="border-white text-white hover:bg-white hover:text-ink-900"
            >
              View All Articles
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
