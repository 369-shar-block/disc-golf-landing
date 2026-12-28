import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { PITCH } from "@/lib/pitch";
import { StoreButtons } from "@/components/site/StoreButtons";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { APP_ID, AUTHOR, JsonLd, ORGANIZATION_ID, SITE_URL, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { mdxComponents } from "@/components/site/mdx";
import { FaqList } from "@/components/site/FaqList";
import { PostCard } from "@/components/site/LatestGuides";
import { Breadcrumbs, FinalCta } from "@/components/site/blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const pitch = PITCH[post.slug];
  const faqs = [...(pitch ? [{ question: pitch.q, answer: pitch.a }] : []), ...(post.faqs ?? [])];

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Person", name: post.author, jobTitle: post.author === AUTHOR.name ? AUTHOR.role : undefined, worksFor: { "@id": ORGANIZATION_ID } },
    publisher: { "@id": ORGANIZATION_ID },
    about: { "@id": APP_ID },
    image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
  };

  return (
    <>
      <JsonLd data={[article, breadcrumbSchema(crumbs), ...(faqs.length ? [faqSchema(faqs)] : [])]} />
      <article>
        <header className="mx-auto max-w-3xl px-6 pb-6 pt-14 sm:px-8 sm:pt-20">
          <Breadcrumbs items={crumbs.slice(0, 2)} />
          <h1 className="display mt-6 text-[38px] sm:text-[56px]">{post.title}</h1>
          <p className="lede mt-6">{post.description}</p>
          <p className="mt-8 border-t border-line pt-5 text-[14px] text-mute">
            {post.author}. {post.updated ? "Updated " : ""}
            <time dateTime={post.updated ?? post.date}>{formatDate(post.updated ?? post.date)}</time>. {post.readingMinutes} min read.
          </p>
        </header>
        {post.draft && (
          <p className="mx-auto mt-8 max-w-3xl px-6 text-[14px] text-signal sm:px-8">
            Draft: only visible on your computer, not on the live site
          </p>
        )}
        <div className="article mx-auto max-w-3xl px-6 pb-12 pt-4 sm:px-8">
          <MDXRemote source={post.body} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>
        {pitch && (
          <aside className="mx-auto mb-16 max-w-3xl px-6 sm:px-8">
            <div className="rounded-[28px] bg-night px-7 py-12 text-center text-white sm:px-12 sm:py-16">
              <h2 className="display !text-white text-[34px] sm:text-[44px]">{pitch.t}</h2>
              <p className="mx-auto mt-5 max-w-xl text-[18px] leading-[1.55] text-white/75">{pitch.a}</p>
              <StoreButtons invert where={`blog-pitch-${post.slug}`} className="mt-8 justify-center" />
              <p className="mt-5 text-[14px] text-white/60">Free for 3 days. We make Disc Golf Form Analyzer.</p>
            </div>
          </aside>
        )}
        <div className="mx-auto max-w-3xl px-6 pb-12 sm:px-8">
          <div className="border-t border-line pt-6">
            <p className="text-[16px] font-medium text-ink">{post.author}</p>
            {post.author === AUTHOR.name && <p className="mt-1 text-[16px] leading-[1.6] text-mute">{AUTHOR.bio}</p>}
          </div>
        </div>
        {faqs.length ? (
          <section className="mx-auto max-w-3xl px-6 pb-16 sm:px-8">
            <h2 className="display mb-6 text-[30px] sm:text-[34px]">Questions</h2>
            <FaqList faqs={faqs} />
          </section>
        ) : null}
      </article>
      {related.length > 0 && (
        <section>
          <div className="wrap pb-28 pt-8">
            <h2 className="display text-[30px] sm:text-[34px]">Keep reading</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} {...p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <FinalCta where={`blog-${post.slug}`} />
    </>
  );
}
