import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { JsonLd, SITE_URL, breadcrumbSchema } from "@/lib/seo";
import { PostCard } from "@/components/site/LatestGuides";
import { FinalCta, SectionHead } from "@/components/site/blocks";

const HAS_POSTS = getAllPosts().length > 0;

export const metadata: Metadata = {
  robots: HAS_POSTS ? undefined : { index: false, follow: true },
  title: "Disc Golf Form Guides: Technique, Distance & Drills",
  description:
    "Practical disc golf guides on form, distance, backhand and forehand technique, filming your throw and drills, from the team behind Disc Golf Form Analyzer.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { title: "Disc golf form guides", url: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/blog" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Disc Golf Form Analyzer Guides",
            url: `${SITE_URL}/blog`,
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
          },
        ]}
      />
      <section className="wrap pb-16 pt-16 sm:pb-24 sm:pt-24">
        <SectionHead
          as="h1"
          align="center"
          label="Guides"
          title="Understand your throw."
          intro="What each fault looks like, why it costs you distance, how to fix it, and how the technology that spots it works."
        />
      </section>
      <section className="wrap pb-28">
        {posts.length ? (
          <div className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.slug} {...p} />
            ))}
          </div>
        ) : (
          <div className="panel p-10 text-center text-mute">The first guides are on their way.</div>
        )}
      </section>
      <FinalCta where="blog-index" />
    </>
  );
}
