import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection, InternalLinksSection, SectionHeader } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { publishedBlogPosts } from "@/data/blog";
import { futureBlogIdeas } from "@/data/future-pages";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Goa Taxi Guides & Airport Transfer Tips",
  description:
    "SEO-ready Goa taxi guides for airport pickup, Calangute transfers, North Goa, South Goa, family travel and booking tips.",
  path: "/blog"
});

export default function BlogIndexPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }])} />
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />
      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Guides" title="Goa Taxi Guides" description="Helpful articles for tourists planning airport transfers, local taxis and family travel in Goa." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {publishedBlogPosts.map((post) => (
              <article className="rounded-lg border border-emerald-100 bg-white p-5 shadow-soft" key={post.slug}>
                <p className="text-xs font-bold uppercase tracking-wide text-nizamiGold">{post.readTime}</p>
                <h2 className="mt-2 text-xl font-black text-nizamiInk">{post.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-700">{post.excerpt}</p>
                <Link className="focus-ring mt-5 inline-flex rounded-sm text-sm font-bold text-nizamiGreen" href={`/blog/${post.slug}`}>
                  Read guide
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-dashed border-emerald-200 bg-emerald-50 p-5">
            <h2 className="text-2xl font-black text-nizamiInk">Future Blog Framework</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">These topics are intentionally not published yet. Add 2-3 strong guides weekly after writing useful local details.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {futureBlogIdeas.map((idea) => (
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-nizamiGreen" key={idea}>{idea}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
