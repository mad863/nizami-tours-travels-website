import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { ContactSection, InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getBlogPost, publishedBlogPosts } from "@/data/blog";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return publishedBlogPosts.map((post) => ({ slug: post.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${post.slug}`
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }])} />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
      <article className="px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-nizamiGold">{post.readTime}</p>
          <h1 className="mt-2 text-4xl font-black text-nizamiInk md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">{post.excerpt}</p>
          <div className="mt-6 grid gap-3 sm:flex">
            <WhatsAppButton />
            <CallNowButton />
          </div>
          <div className="content-prose mt-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
      <InternalLinksSection title="Related Taxi Booking Pages" />
      <ContactSection />
    </>
  );
}
